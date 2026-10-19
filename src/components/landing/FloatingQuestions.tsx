"use client";

import React from "react";
import Image from "next/image";

export function FloatingQuestions() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Glow behind the photo */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 rounded-3xl blur-2xl -z-10" />

      {/* Main Container with rounded image */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 aspect-[4/3] bg-gray-100">
        <Image
          src="/images/landing/founder-thinking.jpg"
          alt="Entrepreneur planning startup idea"
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover object-center"
          priority
        />
        {/* Subtle gradient vignette at edges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

        {/* ── 5 Floating Thought / Question Bubbles ── */}

        {/* 1. "I have an idea" (Top Left) */}
        <div className="absolute top-6 left-6 z-20 animate-fade-in-up">
          <div className="bg-[#FAF7EE] text-gray-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-amber-200/60 flex items-center gap-2 transform -rotate-2 hover:scale-105 transition-transform duration-200">
            <span>💡</span>
            <span>I have an idea</span>
          </div>
        </div>

        {/* 2. "Is there a market?" (Top Right) */}
        <div className="absolute top-8 right-6 z-20 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
          <div className="bg-[#FAF7EE] text-gray-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-amber-200/60 flex items-center gap-2 transform rotate-1 hover:scale-105 transition-transform duration-200">
            <span>Is there a market?</span>
          </div>
        </div>

        {/* 3. "How much will it cost?" (Middle Right) */}
        <div className="absolute top-[38%] right-4 z-20 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <div className="bg-[#FAF7EE] text-gray-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-amber-200/60 flex items-center gap-2 transform -rotate-1 hover:scale-105 transition-transform duration-200">
            <span>How much will it cost?</span>
          </div>
        </div>

        {/* 4. "Who are my competitors?" (Lower Right) */}
        <div className="absolute top-[60%] right-8 z-20 animate-fade-in-up" style={{ animationDelay: "450ms" }}>
          <div className="bg-[#FAF7EE] text-gray-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-amber-200/60 flex items-center gap-2 transform rotate-2 hover:scale-105 transition-transform duration-200">
            <span>Who are my competitors?</span>
          </div>
        </div>

        {/* 5. "What are the risks?" (Bottom Right) */}
        <div className="absolute bottom-6 right-12 z-20 animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <div className="bg-[#FAF7EE] text-gray-900 px-4 py-2 rounded-full font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-amber-200/60 flex items-center gap-2 transform -rotate-2 hover:scale-105 transition-transform duration-200">
            <span>What are the risks?</span>
          </div>
        </div>
      </div>
    </div>
  );
}
