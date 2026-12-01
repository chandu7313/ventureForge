import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { env } from "@/lib/server/env";
import { aiConfigured } from "@/lib/ai/providers";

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
    database = {
      ok: false,
      latencyMs: Date.now() - started,
      error:
        err?.errorCode ||
        err?.code ||
        (/max client/i.test(msg) ? "MAX_CLIENTS_REACHED" : /authentication|password/i.test(msg) ? "AUTH_FAILED" : /timed out|timeout/i.test(msg) ? "TIMEOUT" : err?.name || "UNKNOWN"),
    };
    console.error("[health] database check failed:", err);
  }

  const ok = database.ok && !!database.schema && config.databaseUrl && config.jwtSecret && config.ai;
  return NextResponse.json({ ok, database, config, time: new Date().toISOString() }, { status: ok ? 200 : 503 });
}
