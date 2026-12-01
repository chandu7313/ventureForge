"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Github, Linkedin, Plus, Twitter, Youtube } from "lucide-react";
import { clsx } from "clsx";
import { EASE, Magnetic, Reveal, SectionHeading, SpotlightCard } from "./primitives";
import { Logo } from "./Navbar";

/* ── Pricing ──────────────────────────────────────────────────────── */
const PLANS = [
  {
    name: "Starter",
    price: "₹499",
    credits: "500 credits",
    desc: "Try it on your first few ideas.",
    features: ["5 complete startup reports", "All 16 analysis modules", "PDF export included", "Credits never expire"],
  },
  {
    name: "Pro",
    price: "₹1,499",
    credits: "2,000 credits",
    desc: "For founders iterating seriously.",
    features: ["20 complete startup reports", "25% cheaper per report", "Priority processing queue", "AI Co-Founder chat", "Pitch deck + financial model export"],
    popular: true,
  },
  {
    name: "Agency",
    price: "₹2,999",
    credits: "5,000 credits",
    desc: "Incubators, consultants & classrooms.",
    features: ["50 complete startup reports", "Best value — 40% off", "Side-by-side idea comparison", "Early access to new features"],
  },
];

export function Pricing({ ctaHref }: { ctaHref: string }) {
  return (
    <section id="pricing" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="Pricing"
        title="Pay per report."
        accent="No subscriptions."
        sub="Buy credits once, use them whenever. One full report costs 100 credits — and every new account starts with 1,000 free credits (10 reports)."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1} className={clsx(p.popular && "lg:-my-4")}>
            <div className={clsx("h-full rounded-[28px]", p.popular && "lp-conic-border")}>
              <SpotlightCard
                className={clsx(
                  "h-full p-8",
                  p.popular && "bg-gradient-to-b from-[#2EE59D]/[0.09] to-white/[0.02] ring-0"
                )}
              >
                <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <h3 className="font-lp-display text-xl font-bold text-white">{p.name}</h3>
                  {p.popular && (
                    <span className="rounded-[999px] bg-[#2EE59D] px-3 py-1 font-lp-mono text-[10px] font-bold uppercase tracking-wider text-black">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-white/45">{p.desc}</p>
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-lp-display text-5xl font-extrabold tracking-[-0.04em] text-white">{p.price}</span>
                  <span className="text-sm text-white/40">one-time</span>
                </div>
                <p className="mt-1 font-lp-mono text-xs text-[#2EE59D]">{p.credits}</p>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[999px] bg-[#2EE59D]/15 text-[#2EE59D]">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={ctaHref}
                  className={clsx(
                    "group mt-10 inline-flex w-full items-center justify-center gap-2 rounded-[999px] py-3.5 text-sm font-semibold transition-all",
                    p.popular
                      ? "lp-shimmer-btn text-black shadow-[0_0_40px_-10px_#2EE59D]"
                      : "border border-white/15 text-white hover:border-white/30 hover:bg-white/[0.06]"
                  )}
                >
                  Get {p.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                </div>
              </SpotlightCard>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */
const FAQS = [
  {
    q: "How accurate is the market data?",
    a: "VentureForge combines public industry data, government statistics and AI reasoning, and shows its assumptions next to every number so you can verify or override them. Treat it as a rigorous first draft that an analyst would build — not a guarantee.",
  },
  {
    q: "Is it built for the Indian market?",
    a: "Yes. Market sizing is in ₹ with tier-1/2/3 city breakdowns, and the compliance module covers Indian registrations and licences such as GST, FSSAI, Udyam and Shops & Establishments.",
  },
  {
    q: "How long does a full report take?",
    a: "Usually around five minutes. Specialised AI agents work on each module in parallel and stream results to your dashboard as they finish.",
  },
  {
    q: "Can I edit the report after it's generated?",
    a: "Absolutely. Change assumptions like pricing or launch city, ask the AI Co-Founder follow-up questions, and the affected sections update to match.",
  },
  {
    q: "What can I export?",
    a: "A full business plan PDF, an investor pitch deck and a 5-year financial model — plus a shareable link to the interactive report.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050807] py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions,"
            accent="answered."
            sub="Can't find what you're looking for? Start a free report — the AI Co-Founder answers questions too."
          />
        </div>
        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className={clsx("font-lp-display text-lg font-semibold transition-colors sm:text-xl", on ? "text-white" : "text-white/75")}>
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: on ? 45 : 0, backgroundColor: on ? "#2EE59D" : "rgba(255,255,255,0.06)" }}
                    transition={{ duration: 0.3 }}
                    className={clsx("grid h-8 w-8 shrink-0 place-items-center rounded-[999px]", on ? "text-black" : "text-white")}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-white/55">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ────────────────────────────────────────────────────── */
export function FinalCTA({ ctaHref, onDemo }: { ctaHref: string; onDemo: () => void }) {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-[#07100d] px-6 py-20 text-center sm:px-16 sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="lp-aurora left-[-10%] top-[-30%] h-[420px] w-[420px] bg-[#2EE59D]/40" />
          <div className="lp-aurora bottom-[-40%] right-[-10%] h-[460px] w-[460px] bg-violet-600/40 [animation-delay:-8s]" />
          <div className="lp-grid absolute inset-0" />
          {/* orbiting ring */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[700px] w-[700px] rounded-[999px] border border-white/[0.06]"
            style={{ x: "-50%", y: "-50%" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-[999px] bg-[#2EE59D] shadow-[0_0_20px_#2EE59D]" />
          </motion.div>
        </div>

        <div className="relative">
          <Reveal>
            <h2 className="mx-auto max-w-4xl font-lp-display text-5xl font-extrabold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl">
              Your idea deserves <span className="lp-gradient-text">a real plan.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/55 sm:text-lg">
              Stop guessing. Get a validated, investor-ready blueprint before your chai gets cold.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic>
              <Link
                href={ctaHref}
                className="lp-shimmer-btn group inline-flex items-center gap-2 rounded-[999px] px-8 py-4 text-base font-bold text-black shadow-[0_0_60px_-10px_#2EE59D]"
              >
                Start free — no card needed
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <button
              onClick={onDemo}
              className="rounded-[999px] border border-white/15 px-8 py-4 text-base font-medium text-white transition-colors hover:bg-white/[0.06]"
            >
              Watch the demo
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Footer with oversized parallax wordmark ──────────────────────── */
export function Footer() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const cols = [
    { h: "Product", l: [["Features", "#product"], ["How it works", "#how"], ["Sample report", "#report"], ["Pricing", "#pricing"]] },
    { h: "Resources", l: [["FAQ", "#faq"], ["Contact support", "/contact"], ["Refund policy", "/refund-policy"]] },
    { h: "Legal", l: [["Privacy policy", "/privacy"], ["Terms of service", "/terms"], ["Refunds & cancellation", "/refund-policy"], ["Contact", "/contact"]] },
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.06] bg-[#030504] pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
            The AI analyst team for the next generation of Indian founders.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { I: Linkedin, h: "https://linkedin.com", l: "LinkedIn" },
              { I: Twitter, h: "https://x.com", l: "X" },
              { I: Github, h: "https://github.com", l: "GitHub" },
              { I: Youtube, h: "https://youtube.com", l: "YouTube" },
            ].map(({ I, h, l }) => (
              <a
                key={l}
                href={h}
                target="_blank"
                rel="noreferrer"
                aria-label={l}
                className="grid h-10 w-10 place-items-center rounded-[999px] border border-white/10 text-white/60 transition-all hover:-translate-y-0.5 hover:border-[#2EE59D]/50 hover:text-[#2EE59D]"
              >
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-white/35">{c.h}</p>
              <ul className="mt-4 space-y-3">
                {c.l.map(([t, h]) => (
                  <li key={t}>
                    <a href={h} className="text-sm text-white/60 transition-colors hover:text-white">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-3 border-t border-white/[0.06] px-5 py-6 text-xs text-white/35 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} VentureForge AI. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-[999px] bg-[#2EE59D]" /> All systems operational
        </p>
      </div>

      <motion.p
        aria-hidden
        style={{ y, opacity }}
        className="pointer-events-none select-none whitespace-nowrap bg-gradient-to-b from-white/[0.12] to-transparent bg-clip-text text-center font-lp-display text-[14.5vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
      >
        VentureForge
      </motion.p>
    </footer>
  );
}
