import { SignJWT, jwtVerify } from "jose";
import { NextResponse } from "next/server";
import { db } from "./db";
import { env } from "./server/env";

export const AUTH_COOKIE = "token";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const secret = () => new TextEncoder().encode(env.jwtSecret);

export async function signToken(userId: string): Promise<string> {
  return new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_SECONDS}s`)
    .sign(secret());
}

export async function verifyToken(token: string): Promise<{ userId: string; iat: number } | null> {
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.userId === "string" ? { userId: payload.userId, iat: payload.iat ?? 0 } : null;
  } catch {
    return null;
  }
}

function readToken(request: Request): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) return authHeader.slice(7).trim() || null;
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export async function getUser(request: Request) {
  const token = readToken(request);
  if (!token) return null;
  const payload = await verifyToken(token);
  if (!payload) return null;
  const user = await db.user.findUnique({ where: { id: payload.userId } });
  // Sessions issued before the last password change/reset are no longer valid.
  if (user?.passwordChangedAt && payload.iat * 1000 < user.passwordChangedAt.getTime() - 1000) return null;
  return user;
}

/** Issue the session as an httpOnly cookie (never readable from JS). */
export function withSession(res: NextResponse, token: string) {
  res.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
  return res;
}

export function clearSession(res: NextResponse) {
  res.cookies.set(AUTH_COOKIE, "", { httpOnly: true, secure: env.isProd, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
