import nodemailer, { type Transporter } from "nodemailer";
import { env } from "./env";

/**
 * Transactional email over SMTP (Brevo by default).
 * Configure EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS and a verified
 * sender in EMAIL_FROM. When unconfigured, emails are logged and skipped.
 */

let transporter: Transporter | null = null;

export function emailEnabled() {
  return !!(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS && sender());
}

function sender() {
  const from = (process.env.EMAIL_FROM || "").trim();
  if (from) return from;
  const admin = (process.env.ADMIN_EMAIL || "").trim();
  return admin ? `VentureForge AI <${admin}>` : "";
}

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.EMAIL_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transporter;
}

/** Check SMTP credentials without sending anything. */
export async function verifyEmailTransport() {
  if (!emailEnabled()) return { ok: false, reason: "not configured" };
  try {
    await getTransporter().verify();
    return { ok: true };
  } catch (err: any) {
    return { ok: false, reason: err?.code || err?.responseCode || "SMTP error" };
  }
}

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  if (!emailEnabled()) {
    console.warn(`[email] not configured — skipped "${msg.subject}"`);
    return false;
  }
  try {
    await getTransporter().sendMail({ from: sender(), ...msg });
    return true;
  } catch (err) {
    console.error(`[email] failed to send "${msg.subject}":`, err instanceof Error ? err.message : err);
    return false;
  }
}

/* ── Templates ────────────────────────────────────────────────────── */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, body: string, cta?: { label: string; href: string }) {
  return `<!doctype html><html><body style="margin:0;background:#050807;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#e7ecea">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#050807;padding:32px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#0b1110;border:1px solid #1d2826;border-radius:18px;padding:32px">
<tr><td style="font-size:19px;font-weight:800;letter-spacing:-0.03em;color:#fff;padding-bottom:24px"><span style="font-weight:600;color:#ffffff">Venture</span><span style="font-weight:800;color:#FF9E01">Forge</span></td></tr>
<tr><td style="font-size:22px;font-weight:800;color:#fff;padding-bottom:12px">${esc(title)}</td></tr>
<tr><td style="font-size:15px;line-height:1.6;color:#b6c2bf">${body}</td></tr>
${cta ? `<tr><td style="padding:28px 0 8px"><a href="${cta.href}" style="display:inline-block;background:#2EE59D;color:#03120c;font-weight:700;font-size:15px;text-decoration:none;padding:12px 22px;border-radius:12px">${esc(cta.label)}</a></td></tr>` : ""}
<tr><td style="font-size:12px;color:#5d6b68;padding-top:28px;border-top:1px solid #1d2826">You're receiving this because of activity on your VentureForge AI account. If this wasn't you, you can ignore this email.</td></tr>
</table></td></tr></table></body></html>`;
}

export function passwordResetEmail(name: string | null, link: string) {
  const hi = name ? `Hi ${esc(name.split(" ")[0])},` : "Hi,";
  return {
    subject: "Reset your VentureForge AI password",
    html: layout(
      "Reset your password",
      `${hi}<br/><br/>We received a request to reset your password. This link works once and expires in <b>30 minutes</b>.`,
      { label: "Choose a new password", href: link }
    ),
    text: `${hi}\n\nReset your VentureForge AI password (link expires in 30 minutes, single use):\n${link}\n\nIf you didn't request this, ignore this email.`,
  };
}

export function welcomeEmail(name: string | null) {
  const hi = name ? `Welcome, ${esc(name.split(" ")[0])}!` : "Welcome!";
  const link = `${env.appUrl}/validate/new`;
  return {
    subject: "Welcome to VentureForge AI — your 1,000 free credits are ready",
    html: layout(
      hi,
      `Your account is ready with <b>1,000 free credits</b> — enough for 10 full reports.<br/><br/>Describe an idea and our AI analysts will build a 14-section, web-researched report: market sizing, competitors, financials, compliance and a launch roadmap.`,
      { label: "Validate your first idea", href: link }
    ),
    text: `${hi}\n\nYou have 1,000 free credits (10 reports). Start here: ${link}`,
  };
}

export function contactNotificationEmail(m: { name: string; email: string; subject?: string | null; message: string }) {
  return {
    subject: `[VentureForge contact] ${m.subject || "New message"} — ${m.name}`,
    html: layout(
      "New contact message",
      `<b>From:</b> ${esc(m.name)} &lt;${esc(m.email)}&gt;<br/><b>Subject:</b> ${esc(m.subject || "—")}<br/><br/>${esc(m.message).replace(/\n/g, "<br/>")}`
    ),
    text: `From: ${m.name} <${m.email}>\nSubject: ${m.subject || "—"}\n\n${m.message}`,
  };
}
