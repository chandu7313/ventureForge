import { NextResponse } from "next/server";
import { createHash } from "crypto";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { signToken, withSession } from "@/lib/auth";
import { HttpError, clientIp, rateLimit, readJson, route, v } from "@/lib/server/http";

export const POST = route(async (req) => {
  await rateLimit(`reset:${clientIp(req)}`, 10, 15 * 60_000);
  const body = await readJson(req);
  const token = v.str(body.token, "Reset link", { min: 20, max: 200 })!;
  const password = v.str(body.password, "Password", { min: 8, max: 200 })!;
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) throw new HttpError(400, "Password must contain a letter and a number");

  const record = await db.passwordResetToken.findUnique({
    where: { tokenHash: createHash("sha256").update(token).digest("hex") },
  });
  if (!record || record.usedAt || record.expiresAt < new Date()) {
    throw new HttpError(400, "This reset link is invalid or has expired. Please request a new one.");
  }

  const hash = await bcrypt.hash(password, 12);
  const used = await db.$transaction(async (tx) => {
    const claimed = await tx.passwordResetToken.updateMany({ where: { id: record.id, usedAt: null }, data: { usedAt: new Date() } });
    if (claimed.count !== 1) return false;
    await tx.user.update({ where: { id: record.userId }, data: { password: hash, passwordChangedAt: new Date() } });
    await tx.passwordResetToken.deleteMany({ where: { userId: record.userId, usedAt: null } });
    await tx.usageLog.create({ data: { userId: record.userId, action: "auth.password_reset" } });
    return true;
  });
  if (!used) throw new HttpError(400, "This reset link has already been used.");

  // Every older session is now invalid; sign this browser in with a fresh one.
  return withSession(NextResponse.json({ ok: true }), await signToken(record.userId));
});
