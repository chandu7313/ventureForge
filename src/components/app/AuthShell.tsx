"use client";

import React from "react";
import Link from "next/link";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { motion } from "framer-motion";
import { Check, Sparkles, TrendingUp } from "lucide-react";

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden border-r border-white/[0.06] bg-[#060a09] p-12 lg:flex lg:w-[46%] lg:flex-col lg:justify-between">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="lp-aurora -left-20 -top-20 h-[420px] w-[420px] bg-[#2EE59D]/30" />
        <div className="lp-aurora bottom-[-10%] right-[-10%] h-[380px] w-[420px] bg-violet-600/30 [animation-delay:-8s]" />
        <div className="lp-grid absolute inset-0" />
      </div>

      <Link href="/" className="relative flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-[#2EE59D] via-teal-400 to-violet-500">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#04130d]" fill="currentColor"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></svg>
        </span>
        <span className="font-lp-display text-lg font-extrabold tracking-tight text-white">VentureForge<span className="text-[#2EE59D]">.ai</span></span>
      </Link>

      <div className="relative">
        <h2 className="font-lp-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
          Your AI analyst team,<br />
          <span className="lp-gradient-text">on call 24/7.</span>
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/55">
          Turn a raw idea into a validated, investor-ready plan — market sizing, competitors, financials, compliance and a launch roadmap.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-md rounded-[22px] border border-white/10 bg-[#0b1110]/80 p-5 shadow-[0_30px_80px_-30px_rgba(46,229,157,0.35)] backdrop-blur-xl"
        >
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16">
              <svg viewBox="0 0 64 64" className="-rotate-90">
                <circle cx="32" cy="32" r="27" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                <motion.circle cx="32" cy="32" r="27" stroke="#2EE59D" strokeWidth="6" strokeLinecap="round" fill="none" strokeDasharray={170} initial={{ strokeDashoffset: 170 }} animate={{ strokeDashoffset: 170 * 0.16 }} transition={{ duration: 1.6, delay: 0.6 }} />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-lp-display text-lg font-extrabold text-white">84</span>
            </div>
            <div>
              <p className="font-lp-display text-base font-bold text-white">KrishiLens</p>
              <p className="text-xs text-white/45">Agritech · Tier-2 India</p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-[999px] bg-[#2EE59D]/10 px-2 py-0.5 text-[10px] font-semibold text-[#2EE59D]">
                <Sparkles className="h-3 w-3" /> FUND
              </span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {["Market sized at ₹6,400 Cr", "9 competitors mapped", "Break-even in month 14"].map((t, i) => (
              <motion.p key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.25 }} className="flex items-center gap-2 text-[13px] text-white/70">
                <Check className="h-3.5 w-3.5 text-[#2EE59D]" /> {t}
              </motion.p>
            ))}
          </div>
          <div className="mt-4 flex h-12 items-end gap-1.5">
            {[24, 32, 41, 52, 66, 80, 96].map((h, i) => (
              <motion.span key={i} className="flex-1 rounded-t-[4px] bg-gradient-to-t from-[#2EE59D]/30 to-[#2EE59D]" initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1.2 + i * 0.07, duration: 0.6 }} />
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1 font-lp-mono text-[10px] uppercase tracking-wider text-white/35">
            <TrendingUp className="h-3 w-3" /> 5-year revenue projection
          </p>
        </motion.div>
      </div>

      <p className="relative text-xs text-white/35">© {new Date().getFullYear()} VentureForge AI · Built for Indian founders</p>
    </div>
  );
}

export function AuthShell({ children }: { children: React.ReactNode }) {
  const content = (
    <div className="dark flex min-h-screen bg-[#050807] font-body text-white antialiased selection:bg-[#2EE59D] selection:text-black">
      <BrandPanel />
      <div className="relative flex flex-1 items-center justify-center px-5 py-12 sm:px-10">
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-[999px] bg-[#2EE59D]/[0.05] blur-[100px] lg:hidden" />
        <div className="relative w-full max-w-[420px]">{children}</div>
      </div>
    </div>
  );
  return clientId ? <GoogleOAuthProvider clientId={clientId}>{content}</GoogleOAuthProvider> : content;
}

export const googleEnabled = !!clientId;
