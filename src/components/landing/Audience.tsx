"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { EASE, Marquee, Reveal, SectionHeading } from "./primitives";

/* ── Personas: hover-to-expand accordion gallery ──────────────────── */
const PERSONAS = [
  { title: "Students", sub: "Final-year projects & research that read like real business plans.", img: "/images/landing/persona-students.jpg", tag: "01" },
  { title: "Founders", sub: "Validate before you quit your job. Pitch with numbers investors trust.", img: "/images/landing/persona-founders.jpg", tag: "02" },
  { title: "Small businesses", sub: "Test a new city, product line or pricing model before spending.", img: "/images/landing/persona-smallbiz.jpg", tag: "03" },
  { title: "Researchers", sub: "Structured industry analysis with frameworks you can cite.", img: "/images/landing/persona-researchers.jpg", tag: "04" },
  { title: "Professionals", sub: "Explore a side venture with a clear, de-risked plan.", img: "/images/landing/persona-professionals.jpg", tag: "05" },
];

export function Personas() {
  const [active, setActive] = useState(1);
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="Built for"
        title="Every kind of"
        accent="builder."
        sub="Whether it's a capstone, a side project or your life's work — VentureForge meets you where you are."
      />

      {/* desktop accordion */}
      <Reveal delay={0.1} className="mt-16 hidden h-[480px] gap-3 lg:flex">
        {PERSONAS.map((p, i) => {
          const on = i === active;
          return (
            <motion.button
              key={p.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              animate={{ flex: on ? 3.2 : 1 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="group relative overflow-hidden rounded-[28px] text-left outline-none ring-[#2EE59D] focus-visible:ring-2"
            >
              <motion.div className="absolute inset-0" animate={{ scale: on ? 1.05 : 1.15 }} transition={{ duration: 1.2, ease: EASE }}>
                <Image src={p.img} alt={p.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
              <motion.div
                className="absolute inset-0 bg-[#050807]"
                animate={{ opacity: on ? 0 : 0.45 }}
                transition={{ duration: 0.6 }}
              />

              <span className="absolute left-6 top-6 font-lp-mono text-xs text-white/60">{p.tag}</span>
              <motion.span
                animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.6 }}
                className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-[999px] bg-white text-black"
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.span>

              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3
                  className={`font-lp-display font-bold tracking-tight text-white transition-all duration-500 ${
                    on ? "text-3xl" : "rotate-180 whitespace-nowrap text-xl [writing-mode:vertical-rl]"
                  }`}
                >
                  {p.title}
                </h3>
                <motion.p
                  hidden={!on}
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : 12 }}
                  transition={{ duration: 0.5, delay: on ? 0.25 : 0 }}
                  className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/70"
                >
                  {on && p.sub}
                </motion.p>
              </div>
            </motion.button>
          );
        })}
      </Reveal>

      {/* mobile: horizontal snap cards */}
      <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:hidden">
        {PERSONAS.map((p) => (
          <div key={p.title} className="relative h-[380px] w-[78vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[28px]">
            <Image src={p.img} alt={p.title} fill sizes="80vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-lp-display text-2xl font-bold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-white/70">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Testimonials: dual-direction marquee wall ────────────────────── */
const TESTIMONIALS = [
  {
    quote: "Validated my food startup idea and had a detailed business plan in a few hours. My professors thought a consultancy made it.",
    name: "Priya Sharma",
    role: "Final-year student",
    avatar: "/images/landing/avatar-priya.jpg",
  },
  {
    quote: "The market analysis and financial projections are incredibly detailed. It saved me weeks of research before my first investor meeting.",
    name: "Rahul Mehta",
    role: "Startup founder",
    avatar: "/images/landing/avatar-rahul.jpg",
  },
  {
    quote: "The compliance guidance alone is worth it. GST, FSSAI, shop licence — all laid out with timelines.",
    name: "Sneha Reddy",
    role: "Business professional",
    avatar: "/images/landing/avatar-sneha.jpg",
  },
  {
    quote: "Competitor radar showed me a pricing gap nobody was serving. We pivoted our launch plan the same day.",
    name: "Arjun K.",
    role: "D2C founder",
  },
  {
    quote: "I asked the AI co-founder to stress-test my CAC assumptions and it rebuilt the whole model. Wild.",
    name: "Meera N.",
    role: "Product manager",
  },
  {
    quote: "Used it for my MBA venture course. The SWOT and PESTLE sections were better structured than our textbook examples.",
    name: "Kabir S.",
    role: "MBA student",
  },
];

function TCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="w-[340px] shrink-0 rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 sm:w-[380px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-amber-300">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <Quote className="h-5 w-5 text-white/10" />
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-white/75">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {t.avatar ? (
          <span className="relative h-10 w-10 overflow-hidden rounded-[999px] ring-1 ring-white/20">
            <Image src={t.avatar} alt={t.name} fill sizes="40px" className="object-cover" />
          </span>
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-[999px] bg-gradient-to-br from-[#2EE59D]/40 to-violet-500/40 font-lp-display text-sm font-bold text-white ring-1 ring-white/20">
            {t.name[0]}
          </span>
        )}
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-white/45">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#050807] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Wall of love" title="Loved by" accent="builders." />
      </div>
      <div className="mt-16 space-y-5">
        <Marquee duration={60}>
          {TESTIMONIALS.slice(0, 3).concat(TESTIMONIALS.slice(3, 4)).map((t) => (
            <TCard key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee duration={60} reverse>
          {TESTIMONIALS.slice(3).concat(TESTIMONIALS.slice(0, 1)).map((t) => (
            <TCard key={t.name} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
