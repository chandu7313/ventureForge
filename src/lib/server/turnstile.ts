import { HttpError, clientIp } from "./http";

/**
 * Cloudflare Turnstile — bot protection for auth forms.
 * Enabled when TURNSTILE_SECRET_KEY is set; otherwise checks are skipped so
 * local development works without a Cloudflare account.
 */
export const turnstileEnabled = () => !!(process.env.TURNSTILE_SECRET_KEY || "").trim();

export async function verifyTurnstile(req: Request, token: unknown, action?: string) {
  if (!turnstileEnabled()) return;
  if (typeof token !== "string" || !token || token.length > 2048) {
    throw new HttpError(400, "Please complete the security check and try again.");
  }
  const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!.trim(), response: token });
  const ip = clientIp(req);
  if (ip !== "local") body.set("remoteip", ip);

  let result: any = null;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8_000),
    });
    result = await res.json();
  } catch (err) {
    // Cloudflare unreachable: fail closed for auth — better a retry than an open door.
    console.error("[turnstile] verification request failed:", err);
    throw new HttpError(503, "Security check is temporarily unavailable. Please try again.");
  }
  if (!result?.success) {
    console.warn("[turnstile] rejected:", result?.["error-codes"]);
    throw new HttpError(400, "Security check failed. Please refresh the page and try again.");
  }
  if (action && result.action && result.action !== action) {
    throw new HttpError(400, "Security check failed. Please try again.");
  }
}
