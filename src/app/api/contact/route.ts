import { NextResponse } from "next/server";
import { LEGAL } from "@/lib/legal";
import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { clientIp, rateLimit, readJson, route, v } from "@/lib/server/http";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { contactNotificationEmail, sendEmail } from "@/lib/server/email";
import { runInBackground } from "@/lib/server/background";

export const POST = route(async (req) => {
  await rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60_000);
  const body = await readJson(req);
  await verifyTurnstile(req, body.turnstileToken, "contact");
  const msg = {
    name: v.str(body.name, "Name", { min: 2, max: 80 })!,
    email: v.email(body.email),
    subject: v.str(body.subject, "Subject", { max: 120, optional: true }) ?? null,
    message: v.str(body.message, "Message", { min: 10, max: 5000 })!,
  };
  const user = await getUser(req).catch(() => null);
  await db.contactMessage.create({ data: { ...msg, userId: user?.id } });

  const to = (process.env.ADMIN_EMAIL || LEGAL.email).trim();
  if (to) runInBackground(() => sendEmail({ to, replyTo: msg.email, ...contactNotificationEmail(msg) }));
  return NextResponse.json({ ok: true });
});
