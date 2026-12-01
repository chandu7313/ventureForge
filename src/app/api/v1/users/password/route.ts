import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { signToken, withSession } from "@/lib/auth";
import { HttpError, rateLimit, readJson, requireUser, route, v } from "@/lib/server/http";

export const POST = route(async (req) => {
  const user = await requireUser(req);
  await rateLimit(`pwd:${user.id}`, 5, 15 * 60_000);
  const body = await readJson(req);
  const next = v.str(body.newPassword, "New password", { min: 8, max: 200 })!;
  if (!/[A-Za-z]/.test(next) || !/\d/.test(next)) throw new HttpError(400, "Password must contain a letter and a number");

  if (user.password) {
    const current = v.str(body.currentPassword, "Current password", { max: 200 })!;
    if (!(await bcrypt.compare(current, user.password))) throw new HttpError(400, "Current password is incorrect");
  }
  await db.user.update({ where: { id: user.id }, data: { password: await bcrypt.hash(next, 12), passwordChangedAt: new Date() } });
  // Other devices are signed out; this one gets a fresh session.
  return withSession(NextResponse.json({ ok: true }), await signToken(user.id));
});
