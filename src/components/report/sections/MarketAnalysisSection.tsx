"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";

interface MarketAnalysisProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function MarketAnalysisSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: MarketAnalysisProps) {
  const [timeHorizon, setTimeHorizon] = useState<"5yr" | "10yr" | "long">("5yr");
  const [scenario, setScenario] = useState<"base" | "bull" | "bear">("base");
  const [segmentTab, setSegmentTab] = useState<"region" | "application" | "distribution">("region");

  // Format real or fallback values matching the report and screenshot
  const tamDisplay = data?.tam?.usdM ? `$${(data.tam.usdM / 1000).toFixed(1)}B` : "$12.4B";
  const tamCagr = data?.tam?.cagr ? `${data.tam.cagr}% CAGR` : "8.2% CAGR";
  const samDisplay = data?.sam?.usdM ? `$${(data.sam.usdM / 1000).toFixed(1)}B` : "$3.6B";
  const somDisplay = data?.som?.inrCr ? `₹${data.som.inrCr}Cr` : "₹1.2Cr";

  return (
    <div className="space-y-5">
      {/* ── 1. Top 6 KPI Cards Row ────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <KpiCard
          label="Total Market Size"
          value={tamDisplay}
          trend={tamCagr}
          icon="public"
          iconBgColor="bg-blue-50 text-blue-500"
        />

        <KpiCard
          label="Available Market"
          value={samDisplay}
          subtext="32% of total"
          icon="adjust"
          iconBgColor="bg-rose-50 text-rose-500"
        />

        <KpiCard
          label="Target Market"
          value={somDisplay}
          subtext="India (Year 1)"
          icon="groups"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />

        <KpiCard
          label="Growth Rate"
          value="8.2%"
          subtext="CAGR (2024-2028)"
          icon="trending_up"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />

        <KpiCard
          label="Competition Level"
          value="Medium"
          score="Score: 58/100"
          icon="diversity_3"
          iconBgColor="bg-amber-50 text-amber-600"
        />

        <KpiCard
          label="Market Attractiveness"
          value="High"
          score="Score: 82/100"
          icon="star"
          iconBgColor="bg-amber-50 text-amber-500"
        />
      </div>

      {/* ── 2. Market Size Chart, Product Donut & AI Summary ──── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Market Size & Growth Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-bold text-slate-900 text-sm font-headline">Market Size & Growth</h3>
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10px] font-semibold text-slate-600">
                <button
                  onClick={() => setTimeHorizon("5yr")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeHorizon === "5yr" ? "bg-[#064E3B] text-white font-bold" : "hover:text-slate-900"
                  }`}
                >
                  2024-2028
                </button>
                <button
                  onClick={() => setTimeHorizon("10yr")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeHorizon === "10yr" ? "bg-[#064E3B] text-white font-bold" : "hover:text-slate-900"
                  }`}
                >
                  2029-2033
                </button>
                <button
                  onClick={() => setTimeHorizon("long")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeHorizon === "long" ? "bg-[#064E3B] text-white font-bold" : "hover:text-slate-900"
                  }`}
                >
                  10 Years
                </button>
              </div>
            </div>

            {/* Callout badge on top-right */}
            <div className="flex items-center justify-end mb-1">
              <div className="bg-white border border-slate-200/80 px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-900 shadow-sm flex items-center gap-1.5">
                <span>$18.6B</span>
                <span className="text-[10px] text-emerald-600 font-bold">+8.2% CAGR</span>
              </div>
            </div>

            {/* Chart Container with Y-Axis and Guidelines */}
            <div className="h-44 flex items-end gap-2 pt-2 pb-2 relative">
              {/* Rotated Y-Axis Label */}
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] font-medium text-slate-400 select-none whitespace-nowrap">
                Market Size (Billion USD)
              </div>

              {/* Y-axis tick values & dashed guidelines */}
              <div className="w-6 flex flex-col justify-between h-full text-[9px] font-mono text-slate-400 pb-5 text-right pr-1 select-none">
                <span>180</span>
                <span>150</span>
                <span>120</span>
                <span>90</span>
                <span>60</span>
                <span>30</span>
                <span>0</span>
              </div>

              {/* Chart Grid Lines */}
              <div className="flex-1 h-full flex flex-col justify-between absolute left-7 right-0 pointer-events-none pb-5">
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-slate-200 w-full" />
              </div>

              {/* Connecting Growth Curve with Circular Points */}
              <svg className="absolute left-7 right-0 inset-y-0 w-[calc(100%-1.75rem)] h-full pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 65 L 30 57 L 50 48 L 70 38 L 90 28" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="10" cy="65" r="2.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="30" cy="57" r="2.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="50" cy="48" r="2.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="70" cy="38" r="2.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="90" cy="28" r="2.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1" />
              </svg>

              {/* Stacked Bars */}
              <div className="flex-1 flex items-end justify-between gap-3 h-full pl-2 z-10">
                {[
                  { year: "2024", bottom: 28, middle: 24, top: 18 },
                  { year: "2025", bottom: 33, middle: 27, top: 22 },
                  { year: "2026", bottom: 38, middle: 32, top: 25 },
                  { year: "2027", bottom: 45, middle: 36, top: 28 },
                  { year: "2028", bottom: 52, middle: 42, top: 32 },
                ].map((col) => (
                  <div key={col.year} className="flex-1 flex flex-col items-center h-full justify-end group/col">
                    <div className="w-full max-w-[28px] flex flex-col items-center justify-end h-full pb-1">
                      <div className="w-full bg-[#BAE6FD] rounded-t-xs transition-all duration-300 group-hover/col:opacity-90" style={{ height: `${col.top}%` }} title={`Other Sauces: ${col.top}%`} />
                      <div className="w-full bg-[#86EFAC] transition-all duration-300 group-hover/col:opacity-90" style={{ height: `${col.middle}%` }} title={`Conventional: ${col.middle}%`} />
                      <div className="w-full bg-[#059669] transition-all duration-300 group-hover/col:opacity-90" style={{ height: `${col.bottom}%` }} title={`Organic: ${col.bottom}%`} />
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold mt-1 font-mono">{col.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between text-[10px] text-slate-600 pt-3 border-t border-slate-100">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#059669]" /> Organic Sauces</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#86EFAC]" /> Conventional Sauces</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#BAE6FD]" /> Other Sauces</span>
            <span className="flex items-center gap-1 text-blue-600 font-semibold">--- Total Growth</span>
          </div>
        </div>

        {/* Center: Market Share by Product Type (Donut on left, Legend on right) (3.5 cols) */}
        <div className="lg:col-span-3 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <h3 className="font-bold text-slate-900 text-sm font-headline mb-2">Market Share by Product Type</h3>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 my-auto">
            {/* Donut Chart SVG with Center Text */}
            <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 140 140" className="w-full h-full transform -rotate-90">
                {/* Tomato Sauce 38% */}
                <circle cx="70" cy="70" r="48" fill="transparent" stroke="#059669" strokeWidth="22" strokeDasharray="114 200" strokeDashoffset="0" />
                {/* Pasta Sauce 24% */}
                <circle cx="70" cy="70" r="48" fill="transparent" stroke="#93C5FD" strokeWidth="22" strokeDasharray="72 200" strokeDashoffset="-114" />
                {/* Pizza Sauce 18% */}
                <circle cx="70" cy="70" r="48" fill="transparent" stroke="#34D399" strokeWidth="22" strokeDasharray="54 200" strokeDashoffset="-186" />
                {/* Cooking Sauce 12% */}
                <circle cx="70" cy="70" r="48" fill="transparent" stroke="#FDBA74" strokeWidth="22" strokeDasharray="36 200" strokeDashoffset="-240" />
                {/* Other Sauces 8% */}
                <circle cx="70" cy="70" r="48" fill="transparent" stroke="#C084FC" strokeWidth="22" strokeDasharray="24 200" strokeDashoffset="-276" />
              </svg>

              {/* Inner Center Value matching screenshot */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-extrabold text-sm text-slate-900 font-headline leading-tight">$12.4B</span>
                <span className="text-[9px] text-slate-400 font-medium">Total Market</span>
              </div>
            </div>

            {/* Vertical Legend on Right */}
            <div className="flex-1 w-full space-y-1.5 text-xs pl-1">
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#059669] flex-shrink-0" /> Tomato Sauce</span>
                <span className="font-bold text-slate-900 font-mono text-[11px]">38%</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#93C5FD] flex-shrink-0" /> Pasta Sauce</span>
                <span className="font-bold text-slate-900 font-mono text-[11px]">24%</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#34D399] flex-shrink-0" /> Pizza Sauce</span>
                <span className="font-bold text-slate-900 font-mono text-[11px]">18%</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#FDBA74] flex-shrink-0" /> Cooking Sauce</span>
                <span className="font-bold text-slate-900 font-mono text-[11px]">12%</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#C084FC] flex-shrink-0" /> Other Sauces</span>
                <span className="font-bold text-slate-900 font-mono text-[11px]">8%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Market Summary Card (3.5 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 text-sm font-headline flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold text-base">✦</span>
                AI Market Summary
              </h3>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200/60">
                AI Generated
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-body mb-3">
              {data?.analysis || "The global organic tomato sauce market is expected to reach $12.4B by 2028, growing at 8.2% CAGR, driven by:"}
            </p>

            <ul className="space-y-1.5 text-xs text-slate-700 font-body mb-4">
              {(data?.tailwinds || [
                "Rising health consciousness",
                "Increasing demand for clean label products",
                "Growth in urban population",
                "Strong export opportunities from India",
                "Expanding retail and e-commerce channels",
              ]).map((t: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-slate-400 mt-0.5 leading-none font-bold">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Opportunity Callout Container */}
          <div className="bg-[#FEFCE8] border border-amber-200/80 rounded-xl p-3 flex items-start gap-2.5">
            <span className="text-amber-500 text-base flex-shrink-0 mt-0.5">💡</span>
            <div>
              <h5 className="font-bold text-amber-950 text-xs font-headline">Key Opportunity</h5>
              <p className="text-[11px] text-amber-900/90 leading-relaxed font-body mt-0.5">
                Premium organic segment with 25-30% higher margins and growing 12% annually.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Revenue Forecast, Segmentation & Key Insights ──── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Revenue Forecast Chart (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-900 text-sm font-headline">Revenue Forecast</h3>
              <select
                value={scenario}
                onChange={(e) => setScenario(e.target.value as any)}
                aria-label="Revenue Forecast Scenario"
                className="bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-semibold rounded-md px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="base">Base Case</option>
                <option value="bull">Bull Case</option>
                <option value="bear">Conservative</option>
              </select>
            </div>

            {/* Floating badge for 2028 */}
            <div className="flex items-center justify-end mb-1">
              <div className="bg-white border border-slate-200/80 px-2 py-0.5 rounded text-[11px] font-bold text-slate-900 shadow-sm flex items-center gap-1.5">
                <span>₹180 Cr</span>
                <span className="text-[9px] text-emerald-600 font-bold">+8.2% CAGR</span>
              </div>
            </div>

            {/* Stacked Bar Chart with Axis */}
            <div className="h-44 flex items-end gap-2 pt-2 pb-2 relative">
              <div className="w-5 flex flex-col justify-between h-full text-[9px] font-mono text-slate-400 pb-5 text-right select-none">
                <span>200</span>
                <span>150</span>
                <span>100</span>
                <span>50</span>
                <span>0</span>
              </div>

              {/* Rotated Y-Axis Label */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] font-medium text-slate-400 select-none whitespace-nowrap">
                ₹ Cr
              </div>

              {/* Chart Grid Lines */}
              <div className="flex-1 h-full flex flex-col justify-between absolute left-7 right-0 pointer-events-none pb-5">
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-dashed border-slate-100 w-full" />
                <div className="border-b border-slate-200 w-full" />
              </div>

              {/* Stacked Bars */}
              <div className="flex-1 flex items-end justify-between gap-3 h-full pl-2 z-10">
                {[
                  { year: "2024", domestic: 30, export: 20 },
                  { year: "2025", domestic: 50, export: 30 },
                  { year: "2026", domestic: 75, export: 40 },
                  { year: "2027", domestic: 105, export: 50 },
                  { year: "2028", domestic: 135, export: 65 },
                ].map((item) => (
                  <div key={item.year} className="flex-1 flex flex-col items-center h-full justify-end group/col">
                    <div className="w-full max-w-[26px] flex flex-col items-center justify-end h-full pb-1">
                      <div className="w-full bg-[#6EE7B7] rounded-t-xs" style={{ height: `${(item.export / 200) * 100}%` }} title={`Export: ₹${item.export}Cr`} />
                      <div className="w-full bg-[#047857]" style={{ height: `${(item.domestic / 200) * 100}%` }} title={`Domestic: ₹${item.domestic}Cr`} />
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold mt-1 font-mono">{item.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-[11px] text-slate-600 pt-3 border-t border-slate-100">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#047857]" /> Domestic</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#6EE7B7]" /> Export</span>
          </div>
        </div>

        {/* Center: Market Segmentation (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm font-headline mb-3">Market Segmentation</h3>

            {/* Segment Tabs matching screenshot */}
            <div className="grid grid-cols-3 bg-slate-100 p-1 rounded-lg text-[11px] font-semibold text-slate-600 mb-4 text-center">
              <button
                onClick={() => setSegmentTab("region")}
                className={`py-1 rounded-md transition-colors ${
                  segmentTab === "region" ? "bg-emerald-100/70 text-emerald-900 font-bold shadow-xs" : "hover:text-slate-900"
                }`}
              >
                By Region
              </button>
              <button
                onClick={() => setSegmentTab("application")}
                className={`py-1 rounded-md transition-colors ${
                  segmentTab === "application" ? "bg-emerald-100/70 text-emerald-900 font-bold shadow-xs" : "hover:text-slate-900"
                }`}
              >
                By Application
              </button>
              <button
                onClick={() => setSegmentTab("distribution")}
                className={`py-1 rounded-md transition-colors ${
                  segmentTab === "distribution" ? "bg-emerald-100/70 text-emerald-900 font-bold shadow-xs" : "hover:text-slate-900"
                }`}
              >
                By Distribution
              </button>
            </div>

            {/* Horizontal Progress Bars */}
            <div className="space-y-3 pt-1">
              {[
                { name: "North America", pct: 32 },
                { name: "Europe", pct: 28 },
                { name: "Asia Pacific", pct: 24 },
                { name: "Latin America", pct: 10 },
                { name: "Middle East & Africa", pct: 6 },
              ].map((reg) => (
                <div key={reg.name} className="flex items-center justify-between text-xs gap-3">
                  <span className="w-32 text-slate-700 font-medium truncate">{reg.name}</span>
                  <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-[#059669] h-full rounded-full transition-all duration-500" style={{ width: `${reg.pct}%` }} />
                  </div>
                  <span className="w-8 text-right font-bold text-slate-900 font-mono text-[11px]">{reg.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Key Market Insights List (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <h3 className="font-bold text-slate-900 text-sm font-headline mb-3">Key Market Insights</h3>

          <div className="space-y-2">
            {[
              { icon: "eco", color: "bg-emerald-50 text-emerald-600", text: "Rising demand for organic and clean label products" },
              { icon: "apartment", color: "bg-orange-50 text-orange-600", text: "Strong growth in urban and semi-urban markets" },
              { icon: "store", color: "bg-blue-50 text-blue-600", text: "Increasing adoption in foodservice industry" },
              { icon: "public", color: "bg-teal-50 text-teal-600", text: "Export opportunities to Middle East and Europe" },
              { icon: "favorite", color: "bg-rose-50 text-rose-500", text: "Health-conscious consumer segment growing" },
              { icon: "military_tech", color: "bg-rose-50 text-rose-600", text: "Government support for organic farming" },
            ].map((insight, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200/60 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 text-xs ${insight.color}`}>
                    <span className="material-symbols-outlined text-sm">{insight.icon}</span>
                  </div>
                  <span className="text-xs text-slate-700 group-hover:text-slate-900 font-medium truncate">
                    {insight.text}
                  </span>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-slate-700 text-sm flex-shrink-0">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 4. Market Trends (4 Cards) & Source & References ──── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Market Trends (4 cards) (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <h3 className="font-bold text-slate-900 text-sm font-headline mb-4">Market Trends</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-50/70 rounded-xl p-3.5 border border-slate-150/80 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-100/80 text-emerald-700 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">eco</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs font-headline">Health & Wellness</h4>
                <p className="text-[11px] text-slate-600 font-body leading-relaxed mt-1">
                  Growing consumer preference for organic and natural products
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  High Impact
                </span>
              </div>
            </div>

            <div className="bg-slate-50/70 rounded-xl p-3.5 border border-slate-150/80 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-blue-100/80 text-blue-700 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">shopping_cart</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs font-headline">E-commerce Growth</h4>
                <p className="text-[11px] text-slate-600 font-body leading-relaxed mt-1">
                  Increasing online sales of speciality food products
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  High Impact
                </span>
              </div>
            </div>

            <div className="bg-slate-50/70 rounded-xl p-3.5 border border-slate-150/80 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-amber-100/80 text-amber-700 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">verified_user</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs font-headline">Clean Label Movement</h4>
                <p className="text-[11px] text-slate-600 font-body leading-relaxed mt-1">
                  Demand for transparent and simple ingredients
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-amber-100 text-amber-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  Medium Impact
                </span>
              </div>
            </div>

            <div className="bg-slate-50/70 rounded-xl p-3.5 border border-slate-150/80 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-100/80 text-emerald-700 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">recycling</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs font-headline">Sustainable Packaging</h4>
                <p className="text-[11px] text-slate-600 font-body leading-relaxed mt-1">
                  Eco-friendly packaging gaining traction
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-amber-100 text-amber-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  Medium Impact
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Source & References (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900 text-sm font-headline">Source & References</h3>
              <button
                onClick={() => {}}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
              >
                View All Sources
              </button>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                { title: "Grand View Research - Organic Sauces Market (2024)", url: "https://www.grandviewresearch.com" },
                { title: "Statista - Food & Beverage Industry Report (2024)", url: "https://www.statista.com" },
                { title: "IBISWorld - Sauce Manufacturing Industry (2024)", url: "https://www.ibisworld.com" },
                { title: "FSSAI - Indian Food Processing Market (2024)", url: "https://fssai.gov.in" },
              ].map((src, idx) => (
                <a
                  key={idx}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs text-slate-700 hover:text-emerald-700 transition-colors group py-1"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-emerald-600 text-sm flex-shrink-0">
                      description
                    </span>
                    <span className="truncate font-medium">{src.title}</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-emerald-600 text-xs flex-shrink-0">
                    open_in_new
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
