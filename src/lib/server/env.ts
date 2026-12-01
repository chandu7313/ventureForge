/**
 * Centralised, validated access to server-side environment variables.
 * Throws early in production when a critical secret is missing so the app
 * never silently runs with an insecure fallback.
 */

const isProd = process.env.NODE_ENV === "production";

function required(name: string, devFallback?: string): string {
  const v = process.env[name];
  if (v && v.trim()) return v.trim();
  if (!isProd && devFallback !== undefined) return devFallback;
  throw new Error(`Missing required environment variable: ${name}`);
}

function optional(name: string, ...aliases: string[]): string | undefined {
  for (const key of [name, ...aliases]) {
    const v = process.env[key];
    if (v && v.trim()) return v.trim();
  }
  return undefined;
}

export const env = {
  isProd,
  get jwtSecret() {
    const s = required("JWT_SECRET", "dev-only-insecure-secret-change-me-please-32+");
    if (isProd && s.length < 32) throw new Error("JWT_SECRET must be at least 32 characters");
    return s;
  },
  get appUrl() {
    return (optional("NEXT_PUBLIC_APP_URL", "APP_URL") || "http://localhost:3000").replace(/\/$/, "");
  },
  googleClientId: () => optional("NEXT_PUBLIC_GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_ID"),

  // AI providers (any subset may be configured)
  openRouterKey: () => optional("OPENROUTER_API_KEY", "OPEN_ROUTER_API"),
  groqKey: () => optional("GROQ_API_KEY"),
  geminiKey: () => optional("GEMINI_API_KEY"),
  ollamaUrl: () => optional("OLLAMA_URL"),

  // Payments
  razorpayKeyId: () => optional("RAZORPAY_KEY_ID"),
  razorpayKeySecret: () => optional("RAZORPAY_KEY_SECRET"),
  razorpayWebhookSecret: () => optional("RAZORPAY_WEBHOOK_SECRET"),
};

export const REPORT_CREDIT_COST = 100;
