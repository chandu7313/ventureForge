"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Building2,
  Compass,
  FileText,
  Gauge,
  Globe2,
  Landmark,
  Layers,
  LineChart,
  Map,
  Radar,
  Rocket,
  Scale,
  ShieldAlert,
  Users,
} from "lucide-react";
import { EASE, Marquee, Reveal, SectionHeading, SpotlightCard } from "./primitives";

/* ── 16 report modules marquee ────────────────────────────────────── */
const MODULES = [
  { icon: FileText, label: "Executive Summary" },
  { icon: Globe2, label: "Market Analysis" },
  { icon: Radar, label: "Competitor Intel" },
  { icon: Users, label: "Customer Personas" },
  { icon: Layers, label: "Business Model" },
  { icon: LineChart, label: "Financial Model" },
  { icon: Compass, label: "SWOT & PESTLE" },
  { icon: ShieldAlert, label: "Risk Matrix" },
  { icon: Scale, label: "Legal & Compliance" },
  { icon: Rocket, label: "Go-to-Market" },
  { icon: Map, label: "Roadmap" },
  { icon: Landmark, label: "Funding Strategy" },
  { icon: Building2, label: "Infrastructure" },
  { icon: Users, label: "Team Plan" },
  { icon: Bot, label: "AI Co-Founder" },
  { icon: Gauge, label: "Blueprint Studio" },
];

function Pill({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 rounded-[999px] border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-sm text-white/70">
      <Icon className="h-4 w-4 text-[#2EE59D]" />
      {label}
    </span>
  );
}

export function ModulesMarquee() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#050807] py-10">
      <p className="mb-6 text-center font-lp-mono text-[11px] uppercase tracking-[0.25em] text-white/35">
        16 analyst-grade modules in every report
      </p>
      <div className="space-y-4">
        <Marquee duration={45}>
          {MODULES.slice(0, 8).map((m) => (
            <Pill key={m.label} {...m} />
          ))}
        </Marquee>
        <Marquee duration={45} reverse>
          {MODULES.slice(8).map((m) => (
            <Pill key={m.label} {...m} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ── Bento mini-visuals ───────────────────────────────────────────── */
function MarketRings() {
  const rings = [
    { label: "TAM", value: "₹9,600 Cr", note: "All K-12 test prep", r: 150, c: "rgba(46,229,157,0.08)" },
    { label: "SAM", value: "₹2,150 Cr", note: "Regional-language, online", r: 104, c: "rgba(46,229,157,0.18)" },
    { label: "SOM", value: "₹180 Cr", note: "Reachable in 3 years", r: 58, c: "rgba(46,229,157,0.85)" },
  ];
  return (
    <div className="mt-8 flex flex-col items-center">
      <div className="relative h-[300px] w-[300px] max-sm:-my-4 max-sm:scale-[0.86]">
        {rings.map((ring, i) => (
          <motion.div
            key={ring.label}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.18, duration: 0.9, ease: EASE }}
            className="absolute left-1/2 top-1/2 rounded-[999px] border border-[#2EE59D]/30"
            style={{ x: "-50%", y: "-50%", width: ring.r * 2, height: ring.r * 2, background: ring.c }}
          />
        ))}
        <motion.div
          className="absolute left-1/2 top-1/2 rounded-[999px] border border-[#2EE59D]/60"
          style={{ x: "-50%", y: "-50%", width: 116, height: 116 }}
          animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-lp-mono text-[10px] font-bold text-black/60">SOM</p>
          <p className="font-lp-display text-base font-extrabold text-black">₹180 Cr</p>
        </div>
        <span className="absolute left-1/2 top-4 -translate-x-1/2 font-lp-mono text-[10px] tracking-wider text-white/45">TAM</span>
        <span className="absolute left-1/2 top-[62px] -translate-x-1/2 font-lp-mono text-[10px] tracking-wider text-white/60">SAM</span>
      </div>
      <div className="mt-8 grid w-full grid-cols-3 gap-2.5">
        {rings.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 + i * 0.1, ease: EASE, duration: 0.6 }}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5"
          >
            <p className="font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">{r.label}</p>
            <p className="mt-1 whitespace-nowrap font-lp-display text-[15px] font-extrabold text-white sm:text-lg">{r.value}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/40">{r.note}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CompetitorRadar() {
  const dots = [
    { x: 22, y: 30, s: 14, you: false },
    { x: 70, y: 22, s: 18, you: false },
    { x: 35, y: 70, s: 10, you: false },
    { x: 80, y: 66, s: 12, you: false },
    { x: 58, y: 48, s: 20, you: true },
  ];
  return (
    <div className="relative mt-6 h-[180px] overflow-hidden rounded-2xl border border-white/[0.06] bg-black/30">
      <div className="absolute inset-0 lp-grid opacity-60 [mask-image:none]" />
      <span className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
      <span className="absolute left-0 top-1/2 h-px w-full bg-white/10" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] rounded-[999px]"
        style={{ x: "-50%", y: "-50%", background: "conic-gradient(from 0deg, rgba(46,229,157,0.35), transparent 25%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      {dots.map((d, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 260, damping: 14 }}
          className={`absolute rounded-[999px] ${
            d.you ? "bg-[#2EE59D] shadow-[0_0_24px_#2EE59D]" : "bg-white/25 ring-1 ring-white/30"
          }`}
          style={{ x: "-50%", y: "-50%", left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s }}
        />
      ))}
      <span className="absolute left-[58%] top-[48%] ml-4 -translate-y-1/2 rounded-[6px] bg-[#2EE59D] px-1.5 py-0.5 font-lp-mono text-[10px] font-bold text-black">
        YOU
      </span>
      <span className="absolute bottom-1.5 right-2 font-lp-mono text-[9px] text-white/35">PRICE →</span>
      <span className="absolute left-2 top-1.5 font-lp-mono text-[9px] text-white/35">↑ QUALITY</span>
    </div>
  );
}

function FinancialChart() {
  const path = "M0,110 C40,105 60,95 90,80 C120,65 140,70 170,50 C200,30 230,28 260,14 L300,6";
  return (
    <div className="mt-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">Year-5 revenue</p>
          <p className="font-lp-display text-3xl font-extrabold text-white">₹38.4 Cr</p>
        </div>
        <span className="rounded-[999px] bg-[#2EE59D]/10 px-2 py-1 font-lp-mono text-[11px] font-semibold text-[#2EE59D]">↑ 212% CAGR</span>
      </div>
      <svg viewBox="0 0 300 120" className="mt-4 h-[120px] w-full overflow-visible">
        <defs>
          <linearGradient id="finFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2EE59D" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2EE59D" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
        ))}
        <motion.path
          d={`${path} L300,120 L0,120 Z`}
          fill="url(#finFill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
        />
        <motion.path
          d={path}
          fill="none"
          stroke="#2EE59D"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        <motion.circle
          cx="300"
          cy="6"
          r="5"
          fill="#2EE59D"
          initial={{ scale: 0 }}
          whileInView={{ scale: [0, 1.4, 1] }}
          viewport={{ once: true }}
          transition={{ delay: 1.7, duration: 0.5 }}
        />
      </svg>
    </div>
  );
}

const CHAT = [
  { me: true, text: "Should I raise a pre-seed now or bootstrap?" },
  {
    me: false,
    text: "Bootstrap for 6 months. Your break-even is 11 months and CAC payback is fast — hit ₹8L MRR first and you'll raise at a 2–3× better valuation.",
  },
];

function CoFounderChat() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v + 1) % 4), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mt-6 space-y-3">
      <AnimatePresence>
        {CHAT.slice(0, Math.min(n, 2)).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
              m.me ? "ml-auto rounded-br-md bg-white text-black" : "rounded-bl-md border border-white/10 bg-white/[0.05] text-white/80"
            }`}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>
      {n === 1 && (
        <div className="flex w-16 gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-3">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-[999px] bg-white/60"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function RiskHeat() {
  const cells = [1, 2, 3, 2, 3, 4, 2, 4, 5, 1, 3, 4, 2, 3, 5, 1, 2, 3, 1, 1, 2, 2, 3, 4, 1];
  const color = (v: number) =>
    ["bg-emerald-400/20", "bg-emerald-400/40", "bg-amber-300/50", "bg-orange-400/60", "bg-rose-500/80"][v - 1];
  return (
    <div className="mt-6 grid grid-cols-5 gap-1.5">
      {cells.map((v, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 5) * 0.05 + Math.floor(i / 5) * 0.05, duration: 0.4 }}
          className={`aspect-square rounded-[6px] ${color(v)} ${v === 5 ? "animate-pulse" : ""}`}
        />
      ))}
    </div>
  );
}

function ExportStack() {
  const docs = [
    { t: "Business Plan.pdf", c: "from-rose-500/30 to-rose-500/5", r: -8 },
    { t: "Pitch Deck.pdf", c: "from-violet-500/30 to-violet-500/5", r: 0 },
    { t: "Financial Model", c: "from-emerald-500/30 to-emerald-500/5", r: 8 },
  ];
  return (
    <div className="relative mt-8 flex h-[130px] items-center justify-center">
      {docs.map((d, i) => (
        <motion.div
          key={d.t}
          initial={{ rotate: 0, x: 0, opacity: 0 }}
          whileInView={{ rotate: d.r, x: (i - 1) * 70, opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -12, rotate: 0, zIndex: 10 }}
          transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 160, damping: 16 }}
          className={`absolute h-[120px] w-[92px] rounded-xl border border-white/10 bg-gradient-to-b ${d.c} p-2.5 backdrop-blur`}
        >
          <div className="space-y-1.5">
            <span className="block h-1.5 w-10 rounded-[999px] bg-white/40" />
            <span className="block h-1 w-14 rounded-[999px] bg-white/15" />
            <span className="block h-1 w-12 rounded-[999px] bg-white/15" />
            <span className="block h-1 w-14 rounded-[999px] bg-white/15" />
          </div>
          <p className="absolute bottom-2 left-2.5 right-2 font-lp-mono text-[9px] leading-tight text-white/70">{d.t}</p>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Bento grid ───────────────────────────────────────────────────── */
const CARDS = [
  {
    span: "lg:col-span-2 lg:row-span-2",
    icon: Globe2,
    title: "Market sizing that holds up in a pitch",
    body: "Top-down and bottom-up TAM / SAM / SOM with growth drivers, sourced and explained — not hand-waved.",
    visual: <MarketRings />,
  },
  {
    span: "lg:col-span-2",
    icon: Radar,
    title: "Competitor radar",
    body: "Every direct and indirect rival positioned on price vs quality, with gaps you can own.",
    visual: <CompetitorRadar />,
  },
  {
    span: "lg:col-span-2",
    icon: BarChart3,
    title: "5-year financial model",
    body: "Revenue, burn, unit economics and break-even across best, base and worst cases.",
    visual: <FinancialChart />,
  },
  {
    span: "lg:col-span-2",
    icon: Bot,
    title: "AI Co-Founder on call",
    body: "Ask follow-ups about your own report and get answers grounded in its numbers.",
    visual: <CoFounderChat />,
  },
  {
    span: "",
    icon: ShieldAlert,
    title: "Risk heatmap",
    body: "Likelihood × impact, with mitigations.",
    visual: <RiskHeat />,
  },
  {
    span: "",
    icon: FileText,
    title: "One-click exports",
    body: "Plan, deck and model — ready to send.",
    visual: <ExportStack />,
  },
];

export function BentoFeatures() {
  return (
    <section id="product" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="The platform"
        title="Everything an analyst team does."
        accent="In minutes."
        sub="One idea in, a complete investor-grade blueprint out. Each module is generated, cross-checked and wired into the next."
      />

      <div className="mt-16 grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.08} className={c.span}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] text-[#2EE59D] ring-1 ring-white/10">
                  <c.icon className="h-4 w-4" />
                </span>
                <h3 className="font-lp-display text-lg font-bold tracking-tight text-white">{c.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{c.body}</p>
              {c.visual}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
