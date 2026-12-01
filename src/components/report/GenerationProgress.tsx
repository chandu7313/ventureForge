"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { SECTIONS, type SectionKey } from "@/lib/report/schema";
import { Card } from "@/components/app/ui";

const AGENT: Partial<Record<SectionKey, string>> = {
  market: "Market analyst", competitors: "Competitor scout", personas: "Customer researcher", financial: "Financial modeller",
  swot: "Strategy consultant", business_model: "Business architect", gtm: "Growth marketer", risks: "Risk officer",
  compliance: "Legal advisor", team: "Talent partner", operations: "Operations lead", funding: "VC associate",
  roadmap: "Program manager", summary: "Investment committee",
};

const TIPS = [
  "Specialised AI agents are researching your idea in parallel.",
  "Market, competitor, legal and funding sections are grounded in live web research — with every source cited.",
  "Market sizing uses both top-down and bottom-up estimates.",
  "Your investment-committee verdict is written last, after every other section.",
  "You can leave this page — we'll keep working and save everything.",
  "Once it's ready, ask the AI Co-Founder to stress-test any assumption.",
];

export function GenerationProgress({ ideaName, done, failed, startedAt }: { ideaName: string; done: string[]; failed: string[]; startedAt?: string }) {
  const [tip, setTip] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTip((x) => (x + 1) % TIPS.length), 4500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const start = startedAt ? new Date(startedAt).getTime() : Date.now();
    const t = setInterval(() => setElapsed(Math.max(0, Math.round((Date.now() - start) / 1000))), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  const total = SECTIONS.length;
  const pct = Math.round(((done.length + failed.length) / total) * 100);
  const working = SECTIONS.filter((s) => !done.includes(s.key) && !failed.includes(s.key)).slice(0, 4).map((s) => s.key);

  return (
    <Card glow className="overflow-hidden p-6 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="lp-aurora left-[10%] top-[-30%] h-[300px] w-[300px] bg-[#2EE59D]/20" />
        <div className="lp-aurora right-[5%] top-[20%] h-[260px] w-[260px] bg-violet-600/20 [animation-delay:-7s]" />
      </div>

      <div className="relative grid gap-10 lg:grid-cols-[300px_1fr] lg:items-center">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-48 w-48">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute inset-0 rounded-[999px] border border-[#2EE59D]/40"
                animate={{ scale: [0.6, 1.25], opacity: [0.7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.85, ease: "easeOut" }}
              />
            ))}
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
              <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
              <motion.circle
                cx="60" cy="60" r="52" stroke="url(#gp)" strokeWidth="6" strokeLinecap="round" fill="none"
                strokeDasharray={2 * Math.PI * 52}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - Math.max(0.04, pct / 100)) }}
                transition={{ duration: 0.8 }}
              />
              <defs>
                <linearGradient id="gp" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2EE59D" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <p className="font-lp-display text-5xl font-extrabold text-white">{pct}%</p>
                <p className="font-lp-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} elapsed</p>
              </div>
            </div>
          </div>
          <p className="mt-6 flex items-center gap-2 font-lp-display text-xl font-bold text-white">
            <Sparkles className="h-5 w-5 text-[#2EE59D]" /> Forging {ideaName}
          </p>
          <motion.p key={tip} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 min-h-[40px] max-w-xs text-sm text-white/50">
            {TIPS[tip]}
          </motion.p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {SECTIONS.map((s, i) => {
            const isDone = done.includes(s.key);
            const isFailed = failed.includes(s.key);
            const isWorking = working.includes(s.key);
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`flex items-center gap-3 rounded-[12px] border px-3.5 py-2.5 transition-colors ${
                  isDone ? "border-[#2EE59D]/25 bg-[#2EE59D]/[0.06]" : isFailed ? "border-rose-500/25 bg-rose-500/[0.06]" : isWorking ? "border-white/15 bg-white/[0.04]" : "border-white/[0.06]"
                }`}
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-[999px] ${isDone ? "bg-[#2EE59D] text-black" : isFailed ? "bg-rose-500/80 text-white" : "bg-white/[0.06] text-white/50"}`}>
                  {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : isFailed ? "!" : isWorking ? <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2EE59D]" /> : <span className="h-1.5 w-1.5 rounded-[999px] bg-white/30" />}
                </span>
                <div className="min-w-0">
                  <p className={`truncate text-[13px] font-medium ${isDone ? "text-white" : isWorking ? "text-white/85" : "text-white/40"}`}>{s.title}</p>
                  <p className="truncate text-[11px] text-white/35">{isFailed ? "Will retry later" : isDone ? "Complete" : isWorking ? `${AGENT[s.key]} working…` : AGENT[s.key]}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
