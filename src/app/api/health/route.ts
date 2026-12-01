import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { env } from "@/lib/server/env";
import { aiConfigured } from "@/lib/ai/providers";
import { emailEnabled } from "@/lib/server/email";
import { turnstileEnabled } from "@/lib/server/turnstile";

export const dynamic = "force-dynamic";

/**
 * Health check for uptime monitors and deploy debugging.
 * Reports only booleans and error codes — never secrets, hosts or messages.
 */
export async function GET() {
  const started = Date.now();
  const config = {
    databaseUrl: !!process.env.DATABASE_URL,
    jwtSecret: (process.env.JWT_SECRET || "").length >= 32,
    ai: aiConfigured(),
    webResearch: !!(process.env.TAVILY_API_KEY || "").trim(),
    email: emailEnabled(),
    botProtection: turnstileEnabled() && !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    googleAuth: !!env.googleClientId(),
    payments: !!(env.razorpayKeyId() && env.razorpayKeySecret()),
    appUrl: !!(process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL),
  };

  let database: { ok: boolean; latencyMs?: number; schema?: boolean; error?: string } = { ok: false };
  try {
    await db.$queryRaw`SELECT 1`;
    const cols = await db.$queryRaw<{ n: bigint }[]>`
      SELECT count(*)::bigint AS n FROM information_schema.columns
      WHERE table_name = 'Report' AND column_name IN ('personaData', 'swotData', 'businessModelData')`;
    database = { ok: true, latencyMs: Date.now() - started, schema: Number(cols[0]?.n ?? 0) === 3 };
  } catch (err: any) {
    const msg = String(err?.message || "");
    const cause =
      /max client/i.test(msg) ? "MAX_CLIENTS_REACHED"
      : /tenant or user not found/i.test(msg) ? "POOLER_USER_NOT_FOUND"
      : /password authentication|authentication failed/i.test(msg) ? "AUTH_FAILED"
      : /can't reach|cannot reach|ENOTFOUND|ECONNREFUSED|EHOSTUNREACH|ENETUNREACH/i.test(msg) ? "UNREACHABLE"
      : /timed out|timeout/i.test(msg) ? "TIMEOUT"
      : /invalid port|database string is invalid|invalid.*url|must start with the protocol/i.test(msg) ? "INVALID_URL"
      : /query engine|could not locate|libquery_engine/i.test(msg) ? "ENGINE_MISSING"
      : /ssl|certificate|tls/i.test(msg) ? "SSL_ERROR"
      : /prepared statement/i.test(msg) ? "PGBOUNCER_PREPARED_STATEMENT"
      : "UNKNOWN";
    // Redact anything that could identify the database before exposing a hint.
    const hint = msg
      .replace(/postgres(ql)?:\/\/\S+/gi, "<url>")
      .replace(/\b(postgres|prisma)\.[a-z0-9]{8,}\b/gi, "<user>")
      .replace(/\b[a-z]{20}\b/g, "<ref>")
      .replace(/[A-Za-z0-9._-]+\.(com|co|net|io|app|in|org|cloud)(:\d+)?/gi, "<host>")
      .replace(/`[^`]*`|"[^"]*"|'[^']*'/g, "<redacted>")
      .replace(/\s+/g, " ")
      .trim()
      .slice(-220);
    const url = process.env.DATABASE_URL || "";
    database = {
      ok: false,
      latencyMs: Date.now() - started,
      error: err?.errorCode || err?.code || cause,
      cause,
      hint,
      // Shape of the configured URL (no secrets): helps spot pooler / port mistakes.
      url: {
        scheme: url.split(":")[0] || null,
        port: (url.match(/@[^/:]+:(\d+)/) || [])[1] || null,
        pooler: /pooler\.supabase\.com/.test(url),
        directSupabaseHost: /@db\.[a-z0-9]+\.supabase\.co/.test(url),
        pgbouncerParam: /pgbouncer=true/.test(url),
        quoted: /^["']|["']$/.test(url),
        whitespace: /\s/.test(url),
      },
    } as any;
    console.error("[health] database check failed:", err);
  }

  const ok = database.ok && !!database.schema && config.databaseUrl && config.jwtSecret && config.ai;
  return NextResponse.json({ ok, database, config, time: new Date().toISOString() }, { status: ok ? 200 : 503 });
}
