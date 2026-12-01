"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Globe2, Radar, ShieldAlert } from "lucide-react";
import { CountUp, EASE, Reveal, SectionHeading } from "./primitives";

const TABS = [
  { id: "market", label: "Market", icon: Globe2 },
  { id: "finance", label: "Financials", icon: BarChart3 },
  { id: "rivals", label: "Competitors", icon: Radar },
  { id: "risk", label: "Risk", icon: ShieldAlert },
] as const;

type TabId = (typeof TABS)[number]["id"];

function MarketPanel() {
  const segs = [
    { k: "Tier-1 metros", v: 46, c: "#2EE59D" },
    { k: "Tier-2 cities", v: 31, c: "#5EEAD4" },
    { k: "Tier-3 & rural", v: 23, c: "#A78BFA" },
  ];
  let acc = 0;
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
      <div className="relative mx-auto h-56 w-56">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          {segs.map((s, i) => {
            const len = s.v * 2.51;
            const el = (
              <motion.circle
                key={s.k}
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={s.c}
                strokeWidth="14"
                strokeDashoffset={-acc}
                initial={{ strokeDasharray: "0 251", opacity: 0 }}
                animate={{ strokeDasharray: `${len} 251`, opacity: 1 }}
                transition={{ delay: i * 0.2, duration: 0.9, ease: EASE }}
              />
            );
            acc += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">TAM</p>
            <p className="font-lp-display text-2xl font-extrabold text-white">
              ₹<CountUp to={9600} duration={1.4} /> Cr
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4">
        {segs.map((s, i) => (
          <motion.div
            key={s.k}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1, ease: EASE }}
          >
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2 text-white/70">
                <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: s.c }} />
                {s.k}
              </span>
              <span className="font-lp-mono text-white">{s.v}%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-[999px] bg-white/[0.06]">
              <motion.div
                className="h-full rounded-[999px]"
                style={{ background: s.c }}
                initial={{ width: 0 }}
                animate={{ width: `${s.v * 2}%` }}
                transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: EASE }}
              />
            </div>
          </motion.div>
        ))}
        <p className="mt-2 rounded-xl border border-[#2EE59D]/20 bg-[#2EE59D]/[0.06] p-3 text-[13px] leading-relaxed text-white/70">
          <span className="font-semibold text-[#2EE59D]">Insight · </span>
          Tier-2 demand is growing 1.8× faster than metros — launch in Pune or Jaipur first.
        </p>
      </div>
    </div>
  );
}

function FinancePanel() {
  const years = [
    { y: "Y1", rev: 18, cost: 34 },
    { y: "Y2", rev: 38, cost: 41 },
    { y: "Y3", rev: 61, cost: 47 },
    { y: "Y4", rev: 79, cost: 52 },
    { y: "Y5", rev: 96, cost: 58 },
  ];
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { k: "Year-5 revenue", v: 38.4, p: "₹", s: " Cr", d: 1 },
          { k: "Gross margin", v: 64, p: "", s: "%", d: 0 },
          { k: "LTV : CAC", v: 4.2, p: "", s: "×", d: 1 },
        ].map((m) => (
          <div key={m.k} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
            <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">{m.k}</p>
            <p className="mt-1 font-lp-display text-xl font-extrabold text-white sm:text-2xl">
              <CountUp to={m.v} prefix={m.p} suffix={m.s} decimals={m.d} duration={1.2} />
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex h-44 items-end gap-4 border-b border-white/10 px-2">
        {years.map((y, i) => (
          <div key={y.y} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-36 w-full items-end justify-center gap-1.5">
              <motion.div
                className="w-1/3 rounded-t-[6px] bg-white/15"
                initial={{ height: 0 }}
                animate={{ height: `${y.cost}%` }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: EASE }}
              />
              <motion.div
                className="w-1/3 rounded-t-[6px] bg-gradient-to-t from-[#2EE59D]/40 to-[#2EE59D]"
                initial={{ height: 0 }}
                animate={{ height: `${y.rev}%` }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.8, ease: EASE }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-4 px-2">
        {years.map((y) => (
          <span key={y.y} className="flex-1 text-center font-lp-mono text-[11px] text-white/40">
            {y.y}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-5 text-xs text-white/50">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-[2px] bg-[#2EE59D]" />Revenue</span>
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-[2px] bg-white/30" />Operating cost</span>
        <span className="ml-auto text-[#2EE59D]">Break-even · Month 26</span>
      </div>
    </div>
  );
}

function RivalsPanel() {
  const rows = [
    { n: "Your startup", share: 0, price: "₹799", score: 86, you: true },
    { n: "Incumbent A", share: 34, price: "₹1,200", score: 71 },
    { n: "Challenger B", share: 21, price: "₹650", score: 64 },
    { n: "Local players", share: 45, price: "₹400–900", score: 48 },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1.4fr] gap-3 bg-white/[0.03] px-4 py-3 font-lp-mono text-[10px] uppercase tracking-wider text-white/40">
        <span>Player</span>
        <span>Share</span>
        <span>Price</span>
        <span>Differentiation</span>
      </div>
      {rows.map((r, i) => (
        <motion.div
          key={r.n}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, ease: EASE }}
          className={`grid grid-cols-[1.4fr_1fr_1fr_1.4fr] items-center gap-3 border-t border-white/[0.06] px-4 py-4 text-sm ${
            r.you ? "bg-[#2EE59D]/[0.06]" : ""
          }`}
        >
          <span className={r.you ? "font-semibold text-[#2EE59D]" : "text-white/80"}>{r.n}</span>
          <span className="font-lp-mono text-white/60">{r.you ? "—" : `${r.share}%`}</span>
          <span className="font-lp-mono text-white/60">{r.price}</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 flex-1 rounded-[999px] bg-white/[0.06]">
              <motion.span
                className={`block h-full rounded-[999px] ${r.you ? "bg-[#2EE59D]" : "bg-white/30"}`}
                initial={{ width: 0 }}
                animate={{ width: `${r.score}%` }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: EASE }}
              />
            </span>
            <span className="w-7 text-right font-lp-mono text-xs text-white/60">{r.score}</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function RiskPanel() {
  const risks = [
    { r: "Customer acquisition cost spikes", l: "Medium", i: "High", m: "Referral loop + society partnerships", c: "bg-orange-400" },
    { r: "FSSAI / local licensing delays", l: "Low", i: "High", m: "File 8 weeks pre-launch; use licensed kitchen", c: "bg-amber-300" },
    { r: "Well-funded competitor enters city", l: "Medium", i: "Medium", m: "Lock B2B contracts with 6-month terms", c: "bg-amber-300" },
    { r: "Key-person dependency", l: "High", i: "Medium", m: "Hire ops lead by month 4", c: "bg-rose-500" },
  ];
  return (
    <div className="space-y-3">
      {risks.map((r, i) => (
        <motion.div
          key={r.r}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, ease: EASE }}
          className="flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:gap-4"
        >
          <span className={`h-2.5 w-2.5 shrink-0 rounded-[999px] ${r.c} shadow-[0_0_12px_currentColor]`} />
          <span className="flex-1 text-sm font-medium text-white/85">{r.r}</span>
          <span className="font-lp-mono text-[11px] text-white/40">
            L: {r.l} · I: {r.i}
          </span>
          <span className="rounded-[999px] bg-white/[0.05] px-3 py-1 text-xs text-white/60 sm:max-w-[240px]">↳ {r.m}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function ReportPreview() {
  const [tab, setTab] = useState<TabId>("market");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      setTab((cur) => TABS[(TABS.findIndex((x) => x.id === cur) + 1) % TABS.length].id);
    }, 5000);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section id="report" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="lp-aurora left-[15%] top-1/3 h-[500px] w-[70%] bg-[#2EE59D]/15" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inside a report"
          title="Real numbers."
          accent="Not vibes."
          sub="Every chart, table and recommendation is generated for your idea — and every one is explorable, editable and exportable."
        />

        <Reveal delay={0.1} className="mt-14">
          {/* tabs */}
          <div className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-[999px] border border-white/10 bg-white/[0.03] p-1 backdrop-blur">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  setAuto(false);
                }}
                className={`relative flex items-center gap-2 rounded-[999px] px-4 py-2 text-sm font-medium transition-colors ${
                  tab === t.id ? "text-black" : "text-white/60 hover:text-white"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="report-tab"
                    className="absolute inset-0 rounded-[999px] bg-[#2EE59D]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <t.icon className="relative h-4 w-4" />
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>

          {/* browser frame */}
          <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-[#090d0c]/90 shadow-[0_50px_120px_-40px_rgba(46,229,157,0.3)]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#2EE59D]/15 font-lp-mono text-[11px] font-bold text-[#2EE59D]">
                  86
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Healthy Tiffins · Bengaluru</p>
                  <p className="font-lp-mono text-[10px] text-white/35">Report · generated in 3m 42s</p>
                </div>
              </div>
              {auto && (
                <div className="hidden h-1 w-24 overflow-hidden rounded-[999px] bg-white/10 sm:block">
                  <motion.div
                    key={tab}
                    className="h-full bg-[#2EE59D]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                  />
                </div>
              )}
            </div>
            <div className="relative min-h-[380px] p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  {tab === "market" && <MarketPanel />}
                  {tab === "finance" && <FinancePanel />}
                  {tab === "rivals" && <RivalsPanel />}
                  {tab === "risk" && <RiskPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Big stats strip ──────────────────────────────────────────────── */
export function Stats() {
  const stats = [
    { v: 16, s: "", label: "Analysis modules per report" },
    { v: 5, s: " min", label: "Average idea → full report" },
    { v: 40, s: "+", label: "Charts, tables & frameworks" },
    { v: 3, s: "", label: "Export formats: plan, deck, model" },
  ];
  return (
    <section className="border-y border-white/[0.06] bg-[#050807]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`px-6 py-12 sm:px-10 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${
              i > 1 ? "border-t lg:border-t-0" : ""
            } border-white/[0.06]`}
          >
            <p className="font-lp-display text-5xl font-extrabold tracking-[-0.04em] text-white sm:text-6xl">
              <CountUp to={s.v} suffix={s.s} />
            </p>
            <p className="mt-2 text-sm text-white/45">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
