import { env } from "@/lib/server/env";

/**
 * Multi-provider LLM router.
 * - Tries providers in order (configurable via AI_PROVIDER_ORDER)
 * - Skips providers that recently failed hard (auth / quota / outage)
 * - Extracts and parses JSON robustly, retrying once on malformed output
 */

type ProviderId = "openrouter" | "groq" | "gemini" | "ollama";
export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const TIMEOUT_MS = 90_000;
const cooldownUntil = new Map<ProviderId, number>();

function order(): ProviderId[] {
  const configured = (process.env.AI_PROVIDER_ORDER || "openrouter,groq,gemini,ollama")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean) as ProviderId[];
  return configured.filter((p) => isConfigured(p));
}

function isConfigured(p: ProviderId) {
  if (p === "openrouter") return !!env.openRouterKey();
  if (p === "groq") return !!env.groqKey();
  if (p === "gemini") return !!env.geminiKey();
  if (p === "ollama") return !!env.ollamaUrl() && process.env.AI_PROVIDER === "ollama";
  return false;
}

export function aiConfigured() {
  return order().length > 0;
}

class ProviderError extends Error {
  constructor(public provider: ProviderId, public status: number, message: string) {
    super(message);
  }
}

async function callOpenAICompatible(
  provider: ProviderId,
  url: string,
  key: string,
  model: string,
  messages: ChatMessage[],
  json: boolean,
  extraHeaders: Record<string, string> = {}
) {
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...extraHeaders },
    body: JSON.stringify({
      model,
      messages,
      temperature: json ? 0.35 : 0.6,
      max_tokens: 4096,
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new ProviderError(provider, res.status, (await res.text()).slice(0, 300));
  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) throw new ProviderError(provider, 502, "Empty response");
  return { content, tokens: data?.usage?.total_tokens ?? 0 };
}

async function callProvider(p: ProviderId, messages: ChatMessage[], json: boolean) {
  switch (p) {
    case "openrouter":
      return callOpenAICompatible(
        p,
        "https://openrouter.ai/api/v1/chat/completions",
        env.openRouterKey()!,
        process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
        messages,
        json,
        { "HTTP-Referer": env.appUrl, "X-Title": "VentureForge AI" }
      );
    case "groq":
      return callOpenAICompatible(
        p,
        "https://api.groq.com/openai/v1/chat/completions",
        env.groqKey()!,
        process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        messages,
        json
      );
    case "gemini": {
      const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
      const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
      const contents = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.geminiKey()! },
        body: JSON.stringify({
          ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
          contents,
          generationConfig: { temperature: json ? 0.35 : 0.6, ...(json ? { responseMimeType: "application/json" } : {}) },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new ProviderError(p, res.status, (await res.text()).slice(0, 300));
      const data = await res.json();
      const content = data?.candidates?.[0]?.content?.parts?.map((x: any) => x.text).join("") || "";
      if (!content.trim()) throw new ProviderError(p, 502, "Empty response");
      return { content, tokens: data?.usageMetadata?.totalTokenCount ?? 0 };
    }
    case "ollama": {
      const res = await fetch(`${env.ollamaUrl()}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL || "qwen3:4b",
          messages,
          stream: false,
          ...(json ? { format: "json" } : {}),
          options: { temperature: 0.3 },
        }),
        signal: AbortSignal.timeout(600_000),
      });
      if (!res.ok) throw new ProviderError(p, res.status, res.statusText);
      const data = await res.json();
      return { content: String(data?.message?.content || ""), tokens: 0 };
    }
  }
}

function markFailure(err: unknown, p: ProviderId) {
  const status = err instanceof ProviderError ? err.status : 0;
  // auth / missing model / quota / outage → skip this provider for a while
  if ([401, 403, 404, 429, 500, 502, 503].includes(status)) {
    cooldownUntil.set(p, Date.now() + (status === 401 || status === 403 || status === 404 ? 10 * 60_000 : 45_000));
  }
}

async function runWithFallback(messages: ChatMessage[], json: boolean) {
  const providers = order();
  if (!providers.length) throw new Error("No AI provider is configured. Add OPENROUTER_API_KEY, GROQ_API_KEY or GEMINI_API_KEY.");
  const now = Date.now();
  const healthy = providers.filter((p) => (cooldownUntil.get(p) ?? 0) < now);
  const queue = healthy.length ? healthy : providers;

  let lastErr: unknown;
  for (const p of queue) {
    try {
      const out = await callProvider(p, messages, json);
      return { ...out, provider: p };
    } catch (err) {
      lastErr = err;
      markFailure(err, p);
      console.warn(`[ai] ${p} failed:`, err instanceof Error ? err.message.slice(0, 160) : err);
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("All AI providers failed");
}

export function extractJson(text: string): any {
  const cleaned = text
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/```(?:json)?/gi, "")
    .trim();
  const start = cleaned.search(/[\[{]/);
  if (start === -1) throw new Error("No JSON found in model output");
  const open = cleaned[start];
  const close = open === "{" ? "}" : "]";
  const end = cleaned.lastIndexOf(close);
  if (end <= start) throw new Error("Unterminated JSON in model output");
  return JSON.parse(cleaned.slice(start, end + 1));
}

/** Ask the model for a JSON object. Retries once (with a different provider if possible) on bad JSON. */
export async function generateJSON(system: string, user: string): Promise<{ data: any; tokens: number; provider: string }> {
  const messages: ChatMessage[] = [
    { role: "system", content: `${system}\n\nRespond with a single valid JSON object only — no markdown, no commentary.` },
    { role: "user", content: user },
  ];
  let tokens = 0;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const out = await runWithFallback(messages, true);
    tokens += out.tokens;
    try {
      return { data: extractJson(out.content), tokens, provider: out.provider };
    } catch (err) {
      console.warn(`[ai] invalid JSON from ${out.provider} (attempt ${attempt})`);
      if (attempt === 2) throw err;
    }
  }
  throw new Error("unreachable");
}

export async function generateText(messages: ChatMessage[]) {
  const out = await runWithFallback(messages, false);
  return { text: out.content.replace(/<think>[\s\S]*?<\/think>/gi, "").trim(), tokens: out.tokens, provider: out.provider };
}
