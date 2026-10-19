"use client";

import React from "react";
import Link from "next/link";

export function FeaturesShowcase() {
  return (
    <section id="features" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* ── Top Header Row ────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
        {/* Left: Heading */}
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-gray-900 leading-[1.15] font-headline tracking-tight">
            Everything You Need<br />
            to Build a <span className="text-[#006E2F]">Successful Business</span>
          </h2>
        </div>

        {/* Right: Subtitle & Explore Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-6 lg:max-w-2xl">
          <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed font-body max-w-md">
            From idea validation to fundraising, VentureForge AI provides comprehensive tools and insights at every stage of your journey.
          </p>

          <Link
            href="/validate/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 hover:border-gray-900 text-gray-900 font-semibold text-xs sm:text-sm transition-all whitespace-nowrap active:scale-95 flex-shrink-0 bg-white hover:bg-gray-50 shadow-sm"
          >
            <span>Explore All Features</span>
            <span className="text-base leading-none">→</span>
          </Link>
        </div>
      </div>

      {/* ── 6 Feature Cards Row ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        
        {/* ── Card 1: AI Business Plan Generator ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#FFF8E7] rounded-2xl p-3 sm:p-3.5 border border-amber-200/50 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* Mini UI Card inside */}
            <div className="w-full h-full bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gray-150/80 p-2.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-gray-100">
                  <span className="font-bold text-[9px] text-gray-700 tracking-tight font-headline">Executive Summary</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
                {/* Skeleton text lines */}
                <div className="space-y-1 my-1">
                  <div className="h-1 bg-gray-200 rounded w-full" />
                  <div className="h-1 bg-gray-200 rounded w-5/6" />
                  <div className="h-1 bg-gray-150 rounded w-4/6" />
                </div>
              </div>

              {/* Action row at bottom */}
              <div className="flex items-center justify-between pt-1">
                <div className="w-8 h-1 bg-emerald-200 rounded" />
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#0D1412] text-[#2EE59D] flex items-center justify-center text-[8px] font-bold shadow-sm">
                    ✦
                  </div>
                  <div className="bg-[#D1FAE5] text-[#065F46] text-[8px] font-bold px-1.5 py-0.5 rounded">
                    Generate
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            AI Business Plan Generator
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Complete business plans in minutes
          </p>
        </div>

        {/* ── Card 2: Market & Industry Analysis ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#EFF9F2] rounded-2xl p-2.5 sm:p-3 border border-emerald-200/50 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* World Map Silhouette with Pins */}
            <div className="w-full h-full relative flex items-center justify-center">
              <svg viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-80">
                {/* Americas */}
                <path d="M20 20 Q35 15 45 28 Q50 42 42 55 Q35 60 28 50 Q20 38 20 20 Z" fill="#C8E6C9" />
                <path d="M40 58 Q48 62 44 78 Q38 90 32 82 Q30 68 40 58 Z" fill="#C8E6C9" />
                {/* Europe */}
                <path d="M72 18 Q86 16 90 28 Q84 38 74 34 Q68 28 72 18 Z" fill="#A5D6A7" />
                {/* Africa */}
                <path d="M74 38 Q90 36 92 56 Q86 76 78 72 Q68 58 74 38 Z" fill="#C8E6C9" />
                {/* Asia */}
                <path d="M96 16 Q130 12 140 32 Q132 52 108 44 Q94 32 96 16 Z" fill="#A5D6A7" />
                {/* Australia */}
                <path d="M125 64 Q140 60 142 74 Q134 82 122 76 Q120 68 125 64 Z" fill="#C8E6C9" />
              </svg>

              {/* Pin 1: North America (Red) */}
              <div className="absolute top-[28%] left-[24%] -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-rose-500 shadow-md flex items-center justify-center text-white text-[7px] font-bold ring-2 ring-white">
                    📍
                  </div>
                </div>
              </div>

              {/* Pin 2: Europe (Green) */}
              <div className="absolute top-[22%] left-[54%] -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-emerald-600 shadow-md flex items-center justify-center text-white text-[7px] font-bold ring-2 ring-white">
                    📍
                  </div>
                </div>
              </div>

              {/* Pin 3: Asia (Orange) */}
              <div className="absolute top-[55%] left-[76%] -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-amber-500 shadow-md flex items-center justify-center text-white text-[7px] font-bold ring-2 ring-white">
                    📍
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            Market & Industry Analysis
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Real data from global sources
          </p>
        </div>

        {/* ── Card 3: Competitor Intelligence ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#EFF6FF] rounded-2xl p-2.5 sm:p-3 border border-blue-200/50 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* Dual Comparison Cards */}
            <div className="w-full h-full flex gap-1.5 items-center justify-center">
              {/* Left Competitor Card */}
              <div className="flex-1 h-full bg-white rounded-lg shadow-sm border border-blue-100 p-2 flex flex-col justify-between">
                <div>
                  <span className="font-bold text-[8px] text-gray-700 block">Competitor Intelligence</span>
                  <div className="mt-1 space-y-0.5">
                    <div className="h-0.5 bg-emerald-400 rounded w-full" />
                    <div className="h-0.5 bg-blue-400 rounded w-3/4" />
                    <div className="h-0.5 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-[7px] text-gray-500 pt-1">
                  <span className="text-emerald-600 font-bold">● High Edge</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-[6px]">★</span>
                </div>
              </div>

              {/* Right Competitor Overview Card */}
              <div className="w-2/5 h-[90%] bg-white/90 rounded-lg shadow-sm border border-blue-100/80 p-1.5 flex flex-col justify-between">
                <span className="text-[7px] font-bold text-gray-600">Overview</span>
                <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 mx-auto flex items-center justify-center text-[8px] text-blue-600 font-bold">
                  📊
                </div>
                <div className="h-0.5 bg-gray-200 rounded w-full" />
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            Competitor Intelligence
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Identify opportunities and threats
          </p>
        </div>

        {/* ── Card 4: Financial Projections ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#FFF1F2] rounded-2xl p-2.5 sm:p-3 border border-rose-200/50 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* Calculator + Bar Chart */}
            <div className="w-full h-full flex gap-2 items-center justify-center">
              {/* Mini Calculator */}
              <div className="w-[45%] h-full bg-white rounded-lg shadow-sm border border-rose-100 p-1.5 flex flex-col justify-between">
                <div className="bg-[#A7F3D0] rounded p-0.5 text-right font-mono text-[7px] font-bold text-[#065F46] px-1">
                  ₹ 1.2 Cr
                </div>
                <div className="grid grid-cols-3 gap-0.5 pt-0.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <div key={n} className="bg-gray-100 rounded-[2px] h-2 flex items-center justify-center text-[6px] text-gray-600 font-bold">
                      {n}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini Vertical Bar Chart */}
              <div className="flex-1 h-full bg-white rounded-lg shadow-sm border border-rose-100 p-1.5 flex items-end justify-between gap-1">
                <div className="w-full bg-[#6EE7B7] rounded-t-sm h-[35%]" />
                <div className="w-full bg-[#34D399] rounded-t-sm h-[55%]" />
                <div className="w-full bg-[#10B981] rounded-t-sm h-[80%]" />
                <div className="w-full bg-[#059669] rounded-t-sm h-[100%]" />
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            Financial Projections
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Revenue, costs, and profitability
          </p>
        </div>

        {/* ── Card 5: Compliance & Registration ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#F4F6F9] rounded-2xl p-2.5 sm:p-3 border border-gray-200/60 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* Checklist + Official Seal Card */}
            <div className="w-full h-full flex gap-1.5 items-center justify-center">
              {/* Left: Checklist */}
              <div className="flex-1 h-full bg-white rounded-lg shadow-sm border border-gray-200 p-1.5 flex flex-col justify-between">
                {[
                  "Incorporation (MCA)",
                  "GST Registered",
                  "FSSAI License",
                  "Trademark Filed",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[6px] font-extrabold flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-[7px] text-gray-700 font-medium truncate">{item}</span>
                  </div>
                ))}
              </div>

              {/* Right: Verified Badge */}
              <div className="w-2/5 h-[90%] bg-white rounded-lg shadow-sm border border-gray-200 p-1 flex flex-col items-center justify-center text-center">
                <div className="w-6 h-6 rounded-full bg-blue-50 border-2 border-blue-500 flex items-center justify-center text-blue-600 text-[9px] font-bold">
                  ✓
                </div>
                <span className="text-[6px] font-bold text-gray-700 mt-1">Verified</span>
                <span className="text-[5px] text-emerald-600 font-semibold">100% Legal</span>
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            Compliance & Registration
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Step-by-step legal guidance
          </p>
        </div>

        {/* ── Card 6: Visual Business Models ── */}
        <div className="flex flex-col group cursor-pointer">
          <div className="aspect-[16/11] bg-[#FFF7ED] rounded-2xl p-2 sm:p-2.5 border border-amber-200/50 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex items-center justify-center">
            {/* Flowchart Diagram with Connected Nodes */}
            <div className="w-full h-full relative flex items-center justify-center">
              {/* Connector lines SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 140 90">
                <path d="M70 24 L70 45 M70 45 L35 45 M70 45 L105 45 M35 45 L35 60 M105 45 L105 60 M70 45 L70 60" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
              </svg>

              {/* Top Node (Yellow) */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded-full shadow-sm border border-amber-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="text-[6px] font-bold text-gray-700">Core Value</span>
              </div>

              {/* Left Node (Green) */}
              <div className="absolute bottom-2.5 left-2 bg-white px-1.5 py-0.5 rounded-full shadow-sm border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[6px] font-bold text-gray-700">Partners</span>
              </div>

              {/* Center Node (Blue) */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-white px-1.5 py-0.5 rounded-full shadow-sm border border-blue-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="text-[6px] font-bold text-gray-700">Channels</span>
              </div>

              {/* Right Node (Purple) */}
              <div className="absolute bottom-2.5 right-2 bg-white px-1.5 py-0.5 rounded-full shadow-sm border border-purple-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="text-[6px] font-bold text-gray-700">Revenue</span>
              </div>
            </div>
          </div>
          <h3 className="font-bold text-gray-900 text-sm mt-3 font-headline group-hover:text-[#006E2F] transition-colors">
            Visual Business Models
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-body leading-relaxed">
            Canvas, flowcharts and diagrams
          </p>
        </div>

      </div>
    </section>
  );
}
