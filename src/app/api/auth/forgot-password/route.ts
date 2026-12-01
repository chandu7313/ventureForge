import { NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import { db } from "@/lib/db";
import { env } from "@/lib/server/env";
import { HttpError, clientIp, rateLimit, readJson, route, v } from "@/lib/server/http";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { emailEnabled, passwordResetEmail, sendEmail } from "@/lib/server/email";

const TOKEN_TTL_MS = 30 * 60_000;

/** Always answers the same way so it can't be used to discover which emails have accounts. */
export const POST = route(async (req) => {
  await rateLimit(`forgot:${clientIp(req)}`, 5, 15 * 60_000);
  const body = await readJson(req);
  await verifyTurnstile(req, body.turnstileToken, "forgot");
  const email = v.email(body.email);
  if (!emailEnabled()) throw new HttpError(503, "Password reset by email isn't available yet. Please contact support.");
  await rateLimit(`forgot:${email}`, 3, 60 * 60_000);

  const user = await db.user.findUnique({ where: { email } });
  if (user) {
    const token = randomBytes(32).toString("base64url");
    await db.$transaction([
      db.passwordResetToken.deleteMany({ where: { userId: user.id, usedAt: null } }),
      db.passwordResetToken.create({
        data: { userId: user.id, tokenHash: createHash("sha256").update(token).digest("hex"), expiresAt: new Date(Date.now() + TOKEN_TTL_MS) },
      }),
    ]);
    const origin = env.isProd ? env.appUrl : new URL(req.url).origin;
    const mail = passwordResetEmail(user.name, `${origin}/reset-password?token=${token}`);
    await sendEmail({ to: user.email, ...mail });
    await db.usageLog.create({ data: { userId: user.id, action: "auth.password_reset_requested" } });
  }
  return NextResponse.json({ ok: true, message: "If an account exists for that email, a reset link is on its way." });
});
