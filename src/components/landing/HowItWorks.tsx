"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Check, Download, FileText, Lightbulb, Sparkles, Wand2 } from "lucide-react";
import { EASE, Eyebrow, SplitWords } from "./primitives";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Describe your idea",
    body: "A sentence is enough. Add your city, budget and target customer if you have them — VentureForge asks smart follow-ups for the rest.",
    color: "#2EE59D",
  },
  {
    icon: Wand2,
    title: "AI agents research it",
    body: "Specialised agents size the market, map competitors, model financials and audit regulatory risk — in parallel, cross-checking each other.",
    color: "#5EEAD4",
  },
  {
    icon: Sparkles,
    title: "Refine with your co-founder",
    body: "Challenge assumptions, tweak pricing, rerun scenarios. Every change ripples through the whole report instantly.",
    color: "#A78BFA",
  },
  {
    icon: Download,
    title: "Export & take action",
    body: "Download an investor-ready plan, pitch deck and financial model — plus a week-by-week launch roadmap.",
    color: "#F9A8D4",
  },
];

/* Visual on the right that morphs per step */
function StepVisual({ i }: { i: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
        transition={{ duration: 0.55, ease: EASE }}
        className="absolute inset-0 flex items-center justify-center p-8"
      >
        {i === 0 && (
          <div className="w-full max-w-sm space-y-3">
            {["What problem are you solving?", "Who pays for it?", "Where will you launch first?"].map((q, k) => (
              <motion.div
                key={q}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + k * 0.12, ease: EASE }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/80"
              >
                <span className="mr-2 text-[#2EE59D]">→</span>
                {q}
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="ml-auto w-fit rounded-2xl rounded-br-md bg-[#2EE59D] px-4 py-3 text-sm font-medium text-black"
            >
              Hyperlocal pet grooming vans in Pune 🐾
            </motion.div>
          </div>
        )}

        {i === 1 && (
          <div className="relative h-72 w-72">
            <motion.div
              style={{ x: "-50%", y: "-50%" }}
              className="absolute left-1/2 top-1/2 grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-[#2EE59D] to-teal-500 text-black shadow-[0_0_60px_-5px_#2EE59D]"
              animate={{ rotate: [0, 6, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Sparkles className="h-8 w-8" />
            </motion.div>
            {["Market", "Rivals", "Finance", "Legal", "Risk", "GTM"].map((a, k) => {
              const ang = (k / 6) * Math.PI * 2 - Math.PI / 2;
              const x = Math.cos(ang) * 120;
              const y = Math.sin(ang) * 120;
              return (
                <React.Fragment key={a}>
                  <svg className="pointer-events-none absolute left-1/2 top-1/2 overflow-visible" width="1" height="1">
                    <motion.line
                      x1="0"
                      y1="0"
                      x2={x}
                      y2={y}
                      stroke="rgba(94,234,212,0.35)"
                      strokeDasharray="4 4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1, strokeDashoffset: [0, -16] }}
                      transition={{ pathLength: { delay: k * 0.08, duration: 0.5 }, strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" } }}
                    />
                  </svg>
                  <span
                    className="absolute left-1/2 top-1/2"
                    style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
                  >
                    <motion.span
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + k * 0.08, type: "spring", stiffness: 260, damping: 16 }}
                      className="block rounded-[999px] border border-white/10 bg-[#0b1110] px-3 py-1.5 font-lp-mono text-[11px] text-white/80"
                    >
                      {a}
                    </motion.span>
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        )}

        {i === 2 && (
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            {[
              ["Price per visit", "₹799", 62],
              ["Vans in year 1", "4", 40],
              ["Repeat rate", "58%", 58],
            ].map(([k, v, w], idx) => (
              <div key={k as string} className="mb-5 last:mb-0">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">{k}</span>
                  <span className="font-lp-mono font-semibold text-white">{v}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-[999px] bg-white/10">
                  <motion.div
                    className="relative h-full rounded-[999px] bg-violet-400"
                    initial={{ width: "10%" }}
                    animate={{ width: `${w}%` }}
                    transition={{ delay: 0.2 + idx * 0.1, duration: 1, ease: EASE }}
                  >
                    <span className="absolute -right-2 -top-[5px] h-4 w-4 rounded-[999px] border-2 border-violet-400 bg-[#0b1110]" />
                  </motion.div>
                </div>
              </div>
            ))}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-violet-500/10 px-4 py-3">
              <span className="text-sm text-white/70">Break-even</span>
              <motion.span
                key="be"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="font-lp-display text-lg font-extrabold text-violet-300"
              >
                Month 9
              </motion.span>
            </div>
          </div>
        )}

        {i === 3 && (
          <div className="w-full max-w-sm space-y-3">
            {["Business Plan — 42 pages", "Pitch Deck — 12 slides", "Financial Model — 5 years", "Launch Roadmap — 24 weeks"].map((f, k) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + k * 0.1, ease: EASE }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <FileText className="h-4 w-4 text-pink-300" />
                <span className="text-sm text-white/80">{f}</span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + k * 0.12, type: "spring" }}
                  className="ml-auto grid h-5 w-5 place-items-center rounded-[999px] bg-pink-300 text-black"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  return (
    <section id="how" className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050807] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-5 font-lp-display text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            <SplitWords text="From napkin to" /> <SplitWords text="blueprint." wordClassName="lp-gradient-text" delay={0.15} />
          </h2>
        </div>

        <div ref={ref} className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* steps with progress rail */}
          <div className="relative">
            <div className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10" />
            <motion.div
              style={{ scaleY: line }}
              className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-[#2EE59D] via-violet-400 to-pink-300"
            />
            {STEPS.map((s, i) => {
              const on = i <= active;
              return (
                <div key={s.title} className="relative flex min-h-[38vh] gap-6 pb-10 last:min-h-0 lg:min-h-[52vh]">
                  <motion.span
                    animate={{
                      backgroundColor: on ? s.color : "#0b1110",
                      color: on ? "#000" : "rgba(255,255,255,0.4)",
                      scale: i === active ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-[999px] border border-white/10"
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.span>
                  <motion.div animate={{ opacity: i === active ? 1 : 0.35 }} transition={{ duration: 0.4 }} className="pt-1">
                    <p className="font-lp-mono text-xs text-white/40">STEP 0{i + 1}</p>
                    <h3 className="mt-2 font-lp-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-white/55">{s.body}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* sticky morphing visual */}
          <div className="hidden lg:block">
            <div className="sticky top-[18vh] h-[460px] overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
              <motion.div
                className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-[999px] blur-[80px]"
                animate={{ backgroundColor: STEPS[active].color }}
                style={{ opacity: 0.35 }}
                transition={{ duration: 0.6 }}
              />
              <div className="lp-grid absolute inset-0 opacity-50" />
              <StepVisual i={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
