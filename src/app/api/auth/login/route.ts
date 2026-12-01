import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/lib/db";
import { signToken, withSession } from "@/lib/auth";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { clientIp, publicUser, rateLimit, readJson, route, unauthorized, v } from "@/lib/server/http";

export const POST = route(async (req) => {
  await rateLimit(`login:${clientIp(req)}`, 10, 60_000);
  const body = await readJson(req);
  await verifyTurnstile(req, body.turnstileToken, "login");
  const email = v.email(body.email);
  const password = v.str(body.password, "Password", { max: 200 })!;
  await rateLimit(`login:${email}`, 8, 15 * 60_000);

  const user = await db.user.findUnique({ where: { email } });
  // Constant-ish time: always run a bcrypt compare
  const hash = user?.password || "$2b$10$np7MEpo68sG6KKc61clrXOsEGn.HkVK2FwIsIkucxxdlhM4Z.iE0W";
  const valid = await bcrypt.compare(password, hash);
  if (!user || !user.password || !valid) throw unauthorized("Incorrect email or password");

  const token = await signToken(user.id);
  return withSession(NextResponse.json({ user: publicUser(user) }), token);
});
