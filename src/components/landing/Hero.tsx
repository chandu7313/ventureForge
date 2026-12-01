"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check, Loader2, Play, Sparkles, Star } from "lucide-react";
import { EASE, Magnetic } from "./primitives";

const WORDS = ["fundable", "validated", "profitable", "launch-ready"];

const IDEAS = [
  {
    idea: "Cloud kitchen for healthy tiffins near Bengaluru tech parks",
    score: 82,
    tam: "₹4,200 Cr",
    cagr: "18.4%",
    breakeven: "14 mo",
    bars: [32, 44, 51, 63, 72, 88],
    verdict: "Strong demand, crowded mid-market",
  },
  {
    idea: "AI tutor for Class 10 board exams in regional languages",
    score: 88,
    tam: "₹9,600 Cr",
    cagr: "24.1%",
    breakeven: "11 mo",
    bars: [20, 34, 48, 61, 79, 95],
    verdict: "Under-served segment, high retention",
  },
  {
    idea: "EV battery-swapping kiosks for last-mile delivery riders",
    score: 76,
    tam: "₹6,800 Cr",
    cagr: "31.7%",
    breakeven: "22 mo",
    bars: [14, 22, 37, 52, 70, 84],
    verdict: "Capex heavy, policy tailwinds",
  },
];

const STEPS = ["Sizing the market", "Scanning competitors", "Building financial model", "Auditing risk & compliance"];

/* ── Rotating headline word ───────────────────────────────────────── */
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.span layout transition={{ duration: 0.5, ease: EASE }} className="relative inline-flex">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          layout
          initial={{ y: "70%", opacity: 0, filter: "blur(12px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lp-gradient-text inline-block whitespace-nowrap pb-[0.08em]"
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

/* ── Live AI console that types an idea and "analyzes" it ─────────── */
type Phase = "typing" | "analyzing" | "result";

function HeroConsole() {
  const reduce = useReducedMotion();
  const [ideaIdx, setIdeaIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [step, setStep] = useState(0);
  const data = IDEAS[ideaIdx];

  useEffect(() => {
    if (reduce) {
      setChars(data.idea.length);
      setStep(STEPS.length);
      setPhase("result");
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (chars < data.idea.length) t = setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 40);
      else t = setTimeout(() => setPhase("analyzing"), 450);
    } else if (phase === "analyzing") {
      if (step < STEPS.length) t = setTimeout(() => setStep((s) => s + 1), 650);
      else t = setTimeout(() => setPhase("result"), 250);
    } else {
      t = setTimeout(() => {
        setIdeaIdx((n) => (n + 1) % IDEAS.length);
        setChars(0);
        setStep(0);
        setPhase("typing");
      }, 5200);
    }
    return () => clearTimeout(t);
  }, [phase, chars, step, data.idea.length, reduce]);

  const C = 2 * Math.PI * 52;

  return (
    <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0f0e]/90 shadow-[0_40px_120px_-30px_rgba(46,229,157,0.35)] backdrop-blur-xl">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-[999px] bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-[999px] bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-[999px] bg-[#28c840]" />
        <div className="mx-auto flex items-center gap-2 rounded-[8px] bg-white/[0.04] px-3 py-1 font-lp-mono text-[11px] text-white/40">
          <span className="h-1.5 w-1.5 rounded-[999px] bg-[#2EE59D]" />
          app.ventureforge.ai/validate
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
        {/* left: prompt + pipeline */}
        <div className="border-b border-white/[0.06] p-5 sm:p-7 md:border-b-0 md:border-r">
          <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Your idea</p>
          <div className="mt-3 min-h-[84px] rounded-2xl border border-white/10 bg-black/40 p-4 text-[15px] leading-relaxed text-white/90 sm:text-base">
            {data.idea.slice(0, chars)}
            {phase === "typing" && <span className="lp-caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-[#2EE59D]" />}
          </div>

          <div className="mt-5 space-y-2.5">
            {STEPS.map((s, i) => {
              const done = step > i;
              const active = phase === "analyzing" && step === i;
              return (
                <div key={s} className="flex items-center gap-3 text-sm">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-[999px] border transition-all duration-300 ${
                      done ? "border-[#2EE59D] bg-[#2EE59D] text-black" : active ? "border-[#2EE59D]/60 text-[#2EE59D]" : "border-white/15 text-transparent"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" strokeWidth={3} /> : active ? <Loader2 className="h-3 w-3 animate-spin" /> : null}
                  </span>
                  <span className={`transition-colors ${done ? "text-white/80" : active ? "text-white" : "text-white/30"}`}>{s}</span>
                  {active && (
                    <motion.span
                      className="ml-auto h-1 w-16 overflow-hidden rounded-[999px] bg-white/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <motion.span
                        className="block h-full bg-[#2EE59D]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.6, ease: "linear" }}
                      />
                    </motion.span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* right: result */}
        <div className="relative p-5 sm:p-7">
          <AnimatePresence mode="wait">
            {phase === "result" ? (
              <motion.div
                key={`r-${ideaIdx}`}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="flex items-center gap-5">
                  <div className="relative h-[124px] w-[124px] shrink-0">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.08)" strokeWidth="9" fill="none" />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="52"
                        stroke="url(#heroScore)"
                        strokeWidth="9"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={C}
                        initial={{ strokeDashoffset: C }}
                        animate={{ strokeDashoffset: C * (1 - data.score / 100) }}
                        transition={{ duration: 1.4, ease: EASE }}
                      />
                      <defs>
                        <linearGradient id="heroScore" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2EE59D" />
                          <stop offset="100%" stopColor="#A78BFA" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 grid place-items-center text-center">
                      <div>
                        <p className="font-lp-display text-4xl font-extrabold text-white">{data.score}</p>
                        <p className="font-lp-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Viability</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-[999px] bg-[#2EE59D]/10 px-2.5 py-1 text-[11px] font-semibold text-[#2EE59D]">
                      <Sparkles className="h-3 w-3" /> {data.score >= 80 ? "Strong signal" : "Promising"}
                    </span>
                    <p className="mt-2 text-sm leading-snug text-white/60">{data.verdict}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  {[
                    ["TAM", data.tam],
                    ["CAGR", data.cagr],
                    ["Break-even", data.breakeven],
                  ].map(([k, v], i) => (
                    <motion.div
                      key={k}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.08, ease: EASE, duration: 0.5 }}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
                    >
                      <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/35">{k}</p>
                      <p className="mt-1 font-lp-display text-sm font-bold text-white sm:text-base">{v}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 flex h-20 items-end gap-2">
                  {data.bars.map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-[6px] bg-gradient-to-t from-[#2EE59D]/30 to-[#2EE59D]"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.4 + i * 0.07, duration: 0.8, ease: EASE }}
                    />
                  ))}
                </div>
                <p className="mt-2 font-lp-mono text-[10px] uppercase tracking-wider text-white/30">Projected revenue · Y1 → Y6</p>
              </motion.div>
            ) : (
              <motion.div
                key="wait"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[300px] flex-col justify-center gap-3"
              >
                {[80, 60, 92, 45, 70].map((w, i) => (
                  <div key={i} className="relative h-3 overflow-hidden rounded-[999px] bg-white/[0.05]" style={{ width: `${w}%` }}>
                    <motion.div
                      className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      animate={{ x: ["-100%", "250%"] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.12, ease: "linear" }}
                    />
                  </div>
                ))}
                <p className="mt-3 font-lp-mono text-[11px] uppercase tracking-[0.2em] text-white/30">
                  {phase === "typing" ? "Waiting for idea…" : "Forging your report…"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ── Hero section ─────────────────────────────────────────────────── */
export function Hero({ ctaHref, onDemo }: { ctaHref: string; onDemo: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(46,229,157,0.12), transparent 60%)`;

  // 3D "container scroll": console tilts back and straightens as you scroll
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.35], [22, 0]), { stiffness: 90, damping: 20 });
  const scale = useTransform(scrollYProgress, [0, 0.35], [0.92, 1]);
  const copyY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="lp-noise relative overflow-hidden pb-24 pt-36 sm:pt-44"
    >
      {/* backgrounds */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="lp-aurora left-[-10%] top-[-20%] h-[520px] w-[520px] bg-[#2EE59D]/40" />
        <div className="lp-aurora right-[-10%] top-[0%] h-[460px] w-[560px] bg-violet-600/40 [animation-delay:-6s]" />
        <div className="lp-aurora left-[30%] top-[35%] h-[380px] w-[420px] bg-cyan-500/25 [animation-delay:-12s]" />
        <div className="lp-grid absolute inset-0" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#050807]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="mx-auto max-w-5xl text-center">
          {/* announcement pill */}
          <motion.a
            href="#product"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lp-conic-border group mx-auto inline-flex items-center gap-2 rounded-[999px] bg-[#0b1110] py-1 pl-1 pr-3.5 text-[12px] text-white/70"
          >
            <span className="rounded-[999px] bg-[#2EE59D] px-2 py-0.5 font-semibold text-black">New</span>
            AI Co-Founder chat is live in every report
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <h1 className="mt-8 font-lp-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-7xl lg:text-[80px]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
            >
              Turn any idea into a
            </motion.span>
            <motion.span
              className="flex flex-wrap items-baseline justify-center gap-x-[0.25em]"
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.25, ease: EASE }}
            >
              <RotatingWord />
              <motion.span layout transition={{ duration: 0.5, ease: EASE }} className="text-white/90">
                startup.
              </motion.span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg"
          >
            Market sizing, competitor intelligence, financial models, compliance and a go-to-market roadmap — generated in
            minutes by an AI analyst built for Indian founders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Magnetic>
              <Link
                href={ctaHref}
                className="lp-shimmer-btn group inline-flex items-center gap-2 rounded-[999px] px-7 py-4 text-[15px] font-bold text-[#03120c] shadow-[0_0_50px_-10px_#2EE59D] transition-transform active:scale-[0.97]"
              >
                Validate my idea — free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <button
              onClick={onDemo}
              className="group inline-flex items-center gap-3 rounded-[999px] border border-white/10 bg-white/[0.03] py-2 pl-2 pr-6 text-[15px] font-medium text-white backdrop-blur transition-colors hover:bg-white/[0.08]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-[999px] bg-white text-black transition-transform group-hover:scale-110">
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              </span>
              Watch 90-sec demo
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <div className="flex -space-x-2.5">
              {["priya", "rahul", "sneha"].map((n) => (
                <span key={n} className="relative h-9 w-9 overflow-hidden rounded-[999px] ring-2 ring-[#050807]">
                  <Image src={`/images/landing/avatar-${n}.jpg`} alt="" fill sizes="36px" className="object-cover" />
                </span>
              ))}
              <span className="grid h-9 w-9 place-items-center rounded-[999px] bg-white/10 text-[10px] font-bold text-white ring-2 ring-[#050807] backdrop-blur">
                +2k
              </span>
            </div>
            <div className="text-left">
              <div className="flex gap-0.5 text-amber-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-white/50">Loved by students, founders & researchers</p>
            </div>
          </motion.div>
        </motion.div>

        {/* 3D console */}
        <div className="relative mx-auto mt-20 max-w-5xl [perspective:1400px]">
          <div aria-hidden className="absolute -inset-x-10 -top-10 bottom-0 rounded-[40px] bg-gradient-to-b from-[#2EE59D]/20 via-violet-500/10 to-transparent blur-3xl" />
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
            style={{ rotateX, scale, transformOrigin: "50% 0%" }}
            className="relative"
          >
            <HeroConsole />
          </motion.div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{ opacity: { delay: 1.4 }, x: { delay: 1.4, duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -left-24 top-[62%] hidden rounded-2xl border border-white/10 bg-[#0b1110]/80 px-4 py-3 shadow-2xl backdrop-blur-xl xl:block"
          >
            <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">Competitors found</p>
            <p className="font-lp-display text-xl font-extrabold text-white">
              27 <span className="text-xs font-semibold text-[#2EE59D]">mapped</span>
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: [0, 12, 0] }}
            transition={{ opacity: { delay: 1.6 }, x: { delay: 1.6, duration: 0.8 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -right-24 top-[14%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1110]/80 px-4 py-3 shadow-2xl backdrop-blur-xl xl:flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/20 text-violet-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-white">Pitch deck ready</p>
              <p className="text-[11px] text-white/45">12 slides · exported as PDF</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
