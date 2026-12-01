import { NextResponse } from "next/server";
import type { User } from "@prisma/client";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

/** Error type that maps directly to an HTTP response. */
export class HttpError extends Error {
  constructor(public status: number, message: string, public details?: unknown) {
    super(message);
  }
}

export const badRequest = (msg: string, details?: unknown) => new HttpError(400, msg, details);
export const unauthorized = (msg = "Please sign in to continue") => new HttpError(401, msg);
export const forbidden = (msg = "You don't have access to this resource") => new HttpError(403, msg);
export const notFound = (msg = "Not found") => new HttpError(404, msg);
export const tooMany = (msg = "Too many requests — please slow down") => new HttpError(429, msg);

type Handler<C> = (req: Request, ctx: C) => Promise<Response> | Response;

/**
 * Wraps a route handler with consistent JSON error handling so that internal
 * errors never leak stack traces or provider messages to the client.
 */
export function route<C = { params: Record<string, string> }>(handler: Handler<C>): Handler<C> {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof HttpError) {
        return NextResponse.json({ message: err.message, details: err.details }, { status: err.status });
      }
      if (err instanceof SyntaxError) {
        return NextResponse.json({ message: "Malformed JSON body" }, { status: 400 });
      }
      const ref = Math.random().toString(36).slice(2, 10);
      const e = err as any;
      const dbDown =
        e?.name === "PrismaClientInitializationError" ||
        ["P1001", "P1002", "P1008", "P1017", "P2024"].includes(e?.code || e?.errorCode) ||
        /max client|connection pool|can't reach database/i.test(String(e?.message || ""));
      console.error(`[api] ref=${ref} ${req.method} ${new URL(req.url).pathname} failed${dbDown ? " (database unavailable)" : ""}:`, err);
      if (dbDown) {
        return NextResponse.json({ message: "Our database is temporarily unavailable. Please try again in a moment.", code: "DB_UNAVAILABLE", ref }, { status: 503 });
      }
      return NextResponse.json({ message: "Something went wrong on our side. Please try again.", ref }, { status: 500 });
    }
  };
}

export async function requireUser(req: Request): Promise<User> {
  const user = await getUser(req);
  if (!user) throw unauthorized();
  return user;
}

export async function readJson<T = any>(req: Request): Promise<T> {
  const text = await req.text();
  if (!text) return {} as T;
  if (text.length > 100_000) throw badRequest("Request body too large");
  return JSON.parse(text) as T;
}

/* ── Rate limiting ────────────────────────────────────────────────────
 * Fixed-window counters stored in Postgres so limits hold across every
 * serverless instance (an in-memory Map only counts per instance).
 * One atomic upsert per check. If the database is unreachable we fail
 * open — rate limiting must never take the whole app down.           */
export async function rateLimit(key: string, limit: number, windowMs: number) {
  const k = key.slice(0, 200);
  const windowSec = Math.max(1, Math.round(windowMs / 1000));
  let row: { count: number; resetAt: Date } | undefined;
  try {
    const rows = await db.$queryRaw<{ count: number; resetAt: Date }[]>`
      INSERT INTO "RateLimit" ("key", "count", "resetAt")
      VALUES (${k}, 1, now() + make_interval(secs => ${windowSec}))
      ON CONFLICT ("key") DO UPDATE SET
        "count"   = CASE WHEN "RateLimit"."resetAt" < now() THEN 1 ELSE "RateLimit"."count" + 1 END,
        "resetAt" = CASE WHEN "RateLimit"."resetAt" < now() THEN EXCLUDED."resetAt" ELSE "RateLimit"."resetAt" END
      RETURNING "count", "resetAt"`;
    row = rows[0];
    // Opportunistic cleanup of expired windows (~1% of calls).
    if (Math.random() < 0.01) await db.$executeRaw`DELETE FROM "RateLimit" WHERE "resetAt" < now() - interval '1 hour'`;
  } catch (err) {
    console.warn("[rate-limit] store unavailable, allowing request:", err instanceof Error ? err.message.slice(0, 120) : err);
    return;
  }
  if (row && row.count > limit) {
    const secs = Math.max(1, Math.ceil((new Date(row.resetAt).getTime() - Date.now()) / 1000));
    const wait = secs >= 120 ? `${Math.ceil(secs / 60)} minutes` : `${secs} seconds`;
    throw tooMany(`Too many attempts — please try again in ${wait}.`);
  }
}

/** Client IP as set by the platform edge (Vercel overwrites these headers, so they can't be spoofed there). */
export function clientIp(req: Request) {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

/* ── Tiny input validation helpers ────────────────────────────────── */
export const v = {
  str(value: unknown, field: string, opts: { min?: number; max?: number; optional?: boolean } = {}) {
    if (value === undefined || value === null || value === "") {
      if (opts.optional) return undefined;
      throw badRequest(`${field} is required`);
    }
    if (typeof value !== "string") throw badRequest(`${field} must be text`);
    const s = value.trim();
    if (opts.min && s.length < opts.min) throw badRequest(`${field} must be at least ${opts.min} characters`);
    if (opts.max && s.length > opts.max) throw badRequest(`${field} must be at most ${opts.max} characters`);
    return s;
  },
  email(value: unknown) {
    const s = v.str(value, "Email", { max: 254 })!.toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) throw badRequest("Please enter a valid email address");
    return s;
  },
  int(value: unknown, field: string, opts: { min?: number; max?: number; fallback?: number } = {}) {
    const n = typeof value === "number" ? value : parseInt(String(value ?? ""), 10);
    if (!Number.isFinite(n)) {
      if (opts.fallback !== undefined) return opts.fallback;
      throw badRequest(`${field} must be a number`);
    }
    return Math.min(opts.max ?? Infinity, Math.max(opts.min ?? -Infinity, Math.round(n)));
  },
  oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    const s = String(value ?? "").toUpperCase().replace(/[\s&-]+/g, "_");
    return (allowed as readonly string[]).includes(s) ? (s as T) : fallback;
  },
};

/** Strip secrets before sending a user to the client. */
export function publicUser(u: User) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    avatarUrl: u.avatarUrl,
    credits: u.credits,
    plan: u.plan,
    hasPassword: !!u.password,
    createdAt: u.createdAt,
  };
}
