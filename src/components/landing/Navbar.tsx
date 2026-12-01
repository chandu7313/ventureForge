"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { EASE } from "./primitives";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "Report", href: "#report" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={clsx("group flex items-center gap-2.5", className)}>
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-[10px] bg-gradient-to-br from-[#2EE59D] via-teal-400 to-violet-500 shadow-[0_0_24px_-4px_#2EE59D]">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#04130d] transition-transform duration-500 group-hover:rotate-[180deg]" fill="currentColor">
          <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
        </svg>
      </span>
      <span className="font-lp-display text-[17px] font-extrabold tracking-tight text-white">
        VentureForge<span className="text-[#2EE59D]">.ai</span>
      </span>
    </Link>
  );
}

export function Navbar({ ctaHref, authHref, isLoggedIn }: { ctaHref: string; authHref: string; isLoggedIn: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 600 && y > prev && !open);
  });

  return (
    <>
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#2EE59D] via-teal-300 to-violet-400"
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-3"
      >
        <motion.nav
          layout
          className={clsx(
            "flex w-full items-center justify-between gap-6 rounded-[999px] border px-3 py-2 pl-5 transition-[background-color,border-color,max-width,box-shadow] duration-500",
            scrolled
              ? "max-w-4xl border-white/10 bg-[#070b0a]/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "max-w-6xl border-transparent bg-transparent"
          )}
        >
          <Logo />

          <ul className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
            {LINKS.map((l) => (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  onMouseEnter={() => setHovered(l.href)}
                  className="relative z-10 block px-3.5 py-2 text-[13px] font-medium text-white/60 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
                {hovered === l.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-[999px] bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <Link href={authHref} className="px-3 py-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white">
              {isLoggedIn ? "Dashboard" : "Sign in"}
            </Link>
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-1.5 rounded-[999px] bg-white px-4 py-2 text-[13px] font-semibold text-black transition-all hover:bg-[#2EE59D] hover:shadow-[0_0_30px_-4px_#2EE59D]"
            >
              Get started
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-[999px] text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050807]/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-2">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, ease: EASE, duration: 0.5 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-lp-display text-4xl font-bold tracking-tight text-white/90"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-3">
              <Link href={authHref} className="rounded-[999px] border border-white/15 py-3.5 text-center font-medium text-white">
                {isLoggedIn ? "Dashboard" : "Sign in"}
              </Link>
              <Link href={ctaHref} className="rounded-[999px] bg-[#2EE59D] py-3.5 text-center font-semibold text-black">
                Get started free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
