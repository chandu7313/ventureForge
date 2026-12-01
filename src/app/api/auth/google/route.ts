import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { signToken, withSession } from "@/lib/auth";
import { env } from "@/lib/server/env";
import { HttpError, clientIp, publicUser, rateLimit, readJson, route, unauthorized, v } from "@/lib/server/http";
import { sendEmail, welcomeEmail } from "@/lib/server/email";
import { runInBackground } from "@/lib/server/background";

/**
 * Accepts a Google OAuth access token (implicit flow) or ID token, verifies it
 * was issued for OUR client id and that the email is verified, then signs in.
 */
export const POST = route(async (req) => {
  await rateLimit(`google:${clientIp(req)}`, 20, 60_000);
  const { credential } = await readJson(req);
  const token = v.str(credential, "Credential", { max: 4096 })!;
  const clientId = env.googleClientId();
  if (!clientId) throw new HttpError(503, "Google sign-in is not configured");

  const isIdToken = token.split(".").length === 3;
  const info = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?${isIdToken ? "id_token" : "access_token"}=${encodeURIComponent(token)}`,
    { cache: "no-store" }
  ).then((r) => (r.ok ? r.json() : null));

  if (!info) throw unauthorized("Google sign-in failed. Please try again.");
  const audience = info.aud || info.azp || info.issued_to;
  if (audience !== clientId) throw unauthorized("Google token was not issued for this app");
  const verified = info.email_verified === true || info.email_verified === "true" || info.verified_email === true;
  if (!info.email || !verified) throw unauthorized("Your Google email address is not verified");

  let name: string | undefined = info.name;
  let picture: string | undefined = info.picture;
  if (!isIdToken) {
    const profile = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }).then((r) => (r.ok ? r.json() : null));
    name = profile?.name || name;
    picture = profile?.picture || picture;
  }

  const email = String(info.email).toLowerCase();
  let user = await db.user.findUnique({ where: { email } });
  if (!user) {
    user = await db.user.create({
      data: { email, name: name || email.split("@")[0], avatarUrl: picture, password: "", plan: "FREE" },
    });
    await db.usageLog.create({ data: { userId: user.id, action: "user.signup", metadata: { method: "google" } } });
    const created = user;
    runInBackground(() => sendEmail({ to: created.email, ...welcomeEmail(created.name) }));
  } else if (!user.avatarUrl && picture) {
    user = await db.user.update({ where: { id: user.id }, data: { avatarUrl: picture } });
  }

  return withSession(NextResponse.json({ user: publicUser(user) }), await signToken(user.id));
});
