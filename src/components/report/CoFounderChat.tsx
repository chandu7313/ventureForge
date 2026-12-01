"use client";

import React, { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowUp, Bot, Eraser, Sparkles } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { Card, EASE } from "@/components/app/ui";
import { SectionTitle } from "./kit";

type Msg = { id: string; role: "user" | "assistant"; content: string; createdAt?: string };

const SUGGESTIONS = [
  "What should I do in my first 30 days?",
  "How can I reduce my customer acquisition cost?",
  "Should I bootstrap or raise a pre-seed round?",
  "What's the biggest risk and how do I test it cheaply?",
  "Write a 30-second elevator pitch for this idea",
];

/** Minimal, safe markdown: paragraphs, bullet lists, **bold**. No HTML injection. */
function RichText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  const inline = (s: string) =>
    s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
  return (
    <div className="space-y-2.5">
      {blocks.map((b, i) => {
        const lines = b.split("\n").filter(Boolean);
        if (lines.length && lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l))) {
          return (
            <ul key={i} className="space-y-1.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-[8px] h-1 w-1 shrink-0 rounded-[999px] bg-[#2EE59D]" />
                  <span>{inline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{lines.map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{inline(l.replace(/^#+\s*/, ""))}</React.Fragment>)}</p>;
      })}
    </div>
  );
}

export function CoFounderChat({ reportId, ideaName }: { reportId: string; ideaName: string }) {
  const qc = useQueryClient();
  const key = ["chat", reportId];
  const { data } = useQuery<{ messages: Msg[] }>({ queryKey: key, queryFn: () => apiClient(`/api/v1/reports/${reportId}/chat`) });
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const messages = data?.messages ?? [];

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, pending]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || pending) return;
    setInput("");
    setPending(content);
    try {
      await apiClient(`/api/v1/reports/${reportId}/chat`, { method: "POST", data: { message: content } });
      await qc.invalidateQueries({ queryKey: key });
    } catch (e: any) {
      toast.error(e.message || "Your co-founder is unavailable right now");
      setInput(content);
    } finally {
      setPending(null);
    }
  };

  const clear = async () => {
    if (!confirm("Clear this conversation?")) return;
    await apiClient(`/api/v1/reports/${reportId}/chat`, { method: "DELETE" });
    qc.invalidateQueries({ queryKey: key });
  };

  return (
    <div>
      <SectionTitle icon={Bot} title="AI Co-Founder" subtitle={`Ask anything about ${ideaName} — answers are grounded in this report`} />
      <Card className="flex h-[620px] flex-col overflow-hidden">
        <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {messages.length === 0 && !pending && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="grid h-16 w-16 place-items-center rounded-[20px] bg-gradient-to-br from-[#2EE59D] to-violet-500 text-black shadow-[0_0_50px_-10px_#2EE59D]"
              >
                <Sparkles className="h-7 w-7" />
              </motion.span>
              <p className="mt-5 font-lp-display text-xl font-bold text-white">Your co-founder has read the whole report</p>
              <p className="mt-1.5 max-w-md text-sm text-white/50">Stress-test assumptions, plan your next move, or ask for a pitch. Try one of these:</p>
              <div className="mt-6 flex max-w-xl flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-[999px] border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white/70 transition-colors hover:border-[#2EE59D]/40 hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {[...messages, ...(pending ? [{ id: "pending", role: "user" as const, content: pending }] : [])].map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}
              >
                {m.role === "assistant" && (
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#2EE59D]/30 to-violet-500/30 text-[#2EE59D]">
                    <Bot className="h-4 w-4" />
                  </span>
                )}
                <div
                  className={`max-w-[85%] rounded-[18px] px-4 py-3 text-[14px] leading-relaxed ${
                    m.role === "user" ? "rounded-br-[6px] bg-white text-black" : "rounded-bl-[6px] border border-white/[0.08] bg-white/[0.04] text-white/80"
                  }`}
                >
                  {m.role === "assistant" ? <RichText text={m.content} /> : m.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {pending && (
            <div className="flex gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-[#2EE59D]/30 to-violet-500/30 text-[#2EE59D]">
                <Bot className="h-4 w-4" />
              </span>
              <div className="flex items-center gap-1.5 rounded-[18px] rounded-bl-[6px] border border-white/[0.08] bg-white/[0.04] px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <motion.span key={i} className="h-1.5 w-1.5 rounded-[999px] bg-white/60" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />
                ))}
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2 border-t border-white/[0.06] p-3 sm:p-4"
        >
          {messages.length > 0 && (
            <button type="button" onClick={clear} className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] text-white/40 hover:bg-white/[0.06] hover:text-white" title="Clear conversation">
              <Eraser className="h-4 w-4" />
            </button>
          )}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            maxLength={2000}
            placeholder="Ask your co-founder…"
            className="max-h-32 min-h-[44px] flex-1 resize-none rounded-[12px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#2EE59D]/50"
          />
          <button
            type="submit"
            disabled={!input.trim() || !!pending}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#2EE59D] text-black transition-opacity disabled:opacity-30"
            aria-label="Send"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>
      </Card>
    </div>
  );
}
