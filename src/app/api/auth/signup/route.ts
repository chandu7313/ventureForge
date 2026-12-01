import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { signToken, withSession } from "@/lib/auth";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { sendEmail, welcomeEmail } from "@/lib/server/email";
import { runInBackground } from "@/lib/server/background";
import { HttpError, clientIp, publicUser, rateLimit, readJson, route, v } from "@/lib/server/http";

export const POST = route(async (req) => {
  await rateLimit(`signup:${clientIp(req)}`, 5, 60 * 60_000);
  const body = await readJson(req);
  await verifyTurnstile(req, body.turnstileToken, "signup");
  const name = v.str(body.name, "Name", { min: 2, max: 80 })!;
  const email = v.email(body.email);
  const password = v.str(body.password, "Password", { min: 8, max: 200 })!;
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    throw new HttpError(400, "Password must contain at least one letter and one number");
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) throw new HttpError(409, "An account with this email already exists. Try signing in.");

  const user = await db.user.create({
    data: { email, name, password: await bcrypt.hash(password, 12), plan: "FREE" },
  });
  await db.usageLog.create({ data: { userId: user.id, action: "user.signup", metadata: { method: "password" } } });

  runInBackground(() => sendEmail({ to: user.email, ...welcomeEmail(user.name) }));
  const token = await signToken(user.id);
  return withSession(NextResponse.json({ user: publicUser(user) }, { status: 201 }), token);
});
