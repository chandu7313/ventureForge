"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SourceReferenceList } from "../shared/SourceReferenceList";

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

  // Derive dynamic or fallback values based on the report idea
  const isFoodBusiness = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");
  const currencySymbol = idea?.country === "India" || idea?.geography?.includes("INDIA") ? "₹" : "$";
  
  const tamDisplay = data?.tam?.usdM ? `$${(data.tam.usdM / 1000).toFixed(1)}B` : "$12.4B";
  const tamCagr = data?.tam?.cagr ? `${data.tam.cagr}% CAGR` : "+8.2% CAGR";
  const samDisplay = data?.sam?.usdM ? `$${(data.sam.usdM / 1000).toFixed(1)}B` : "$3.6B";
  const somDisplay = data?.som?.inrCr ? `₹${data.som.inrCr}Cr` : "₹1.2Cr";

  return (
    <div className="space-y-6">
      {/* ── 1. Top 6 KPI Cards Row ────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <KpiCard
          label="Total Market Size"
          value={tamDisplay}
          badge={tamCagr}
          badgeColor="green"
          icon="public"
          iconBgColor="bg-blue-50 text-blue-600"
        />

        <KpiCard
          label="Available Market"
          value={samDisplay}
          subtext="32% of total"
          icon="track_changes"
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
          iconBgColor="bg-teal-50 text-teal-600"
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
          iconBgColor="bg-amber-100 text-amber-700"
        />
      </div>

      {/* ── 2. Market Size Chart, Product Donut & AI Summary ──── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Market Size & Growth Chart */}
        <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-bold text-gray-900 text-sm font-headline">Market Size & Growth</h3>
              <div className="flex bg-gray-100 p-0.5 rounded-lg text-[10px] font-semibold text-gray-600">
                <button
                  onClick={() => setTimeHorizon("5yr")}
                  className={`px-2 py-0.5 rounded-md transition-colors ${timeHorizon === "5yr" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
                >
                  2024-2028
                </button>
                <button
                  onClick={() => setTimeHorizon("10yr")}
                  className={`px-2 py-0.5 rounded-md transition-colors ${timeHorizon === "10yr" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
                >
                  2029-2033
                </button>
                <button
                  onClick={() => setTimeHorizon("long")}
                  className={`px-2 py-0.5 rounded-md transition-colors ${timeHorizon === "long" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
                >
                  10 Years
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end mb-2">
              <div className="bg-white border border-gray-200 px-2 py-0.5 rounded text-[11px] font-bold text-gray-800 shadow-sm flex items-center gap-1">
                <span>$18.6B</span>
                <span className="text-[9px] text-emerald-600 font-bold">+8.2% CAGR</span>
              </div>
            </div>

            {/* Stacked Bar Chart with SVG Growth Line */}
            <div className="h-44 flex items-end justify-between gap-3 pt-4 pb-2 border-b border-gray-100 relative">
              {/* Y-axis guidelines */}
              <div className="absolute inset-x-0 top-2 border-b border-dashed border-gray-100 flex justify-end">
                <span className="text-[8px] text-gray-400 -mt-2 font-mono">180</span>
              </div>
              <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-gray-100 flex justify-end">
                <span className="text-[8px] text-gray-400 -mt-2 font-mono">100</span>
              </div>
              <div className="absolute inset-x-0 bottom-4 border-b border-dashed border-gray-100 flex justify-end">
                <span className="text-[8px] text-gray-400 -mt-2 font-mono">20</span>
              </div>

              {/* Connecting Growth Curve */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 12 70 Q 32 55 52 45 T 90 22" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>

              {[
                { year: "2024", total: "$12.4B", bottom: 28, middle: 24, top: 18 },
                { year: "2025", total: "$13.6B", bottom: 33, middle: 27, top: 22 },
                { year: "2026", total: "$15.1B", bottom: 38, middle: 32, top: 25 },
                { year: "2027", total: "$16.8B", bottom: 45, middle: 36, top: 28 },
                { year: "2028", total: "$18.6B", bottom: 52, middle: 42, top: 32 },
              ].map((col) => (
                <div key={col.year} className="flex-1 flex flex-col items-center h-full justify-end z-10 group/col">
                  <div className="w-full max-w-[28px] flex flex-col items-center justify-end h-full">
                    <div className="w-full bg-[#BFDBFE] rounded-t-sm" style={{ height: `${col.top}%` }} title={`Other Sauces: ${col.top}%`} />
                    <div className="w-full bg-[#86EFAC]" style={{ height: `${col.middle}%` }} title={`Conventional: ${col.middle}%`} />
                    <div className="w-full bg-[#059669]" style={{ height: `${col.bottom}%` }} title={`Organic: ${col.bottom}%`} />
                  </div>
                  <span className="text-[9px] text-gray-500 font-bold mt-1.5 font-mono">{col.year}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between text-[10px] text-gray-600 pt-3">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#059669]" /> Organic Sauces</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#86EFAC]" /> Conventional Sauces</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#BFDBFE]" /> Other Sauces</span>
            <span className="flex items-center gap-1 text-blue-600 font-semibold">--- Total Growth</span>
          </div>
        </div>

        {/* Center: Market Share by Product Type (Donut) */}
        <div className="lg:col-span-3 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-gray-900 text-sm font-headline mb-3">Market Share by Product Type</h3>

          <div className="flex items-center justify-center my-2 relative">
            {/* Donut Chart SVG */}
            <svg viewBox="0 0 140 140" className="w-36 h-36 transform -rotate-90">
              {/* Tomato Sauce 38% */}
              <circle cx="70" cy="70" r="50" fill="transparent" stroke="#059669" strokeWidth="22" strokeDasharray="120 200" strokeDashoffset="0" />
              {/* Pasta Sauce 24% */}
              <circle cx="70" cy="70" r="50" fill="transparent" stroke="#93C5FD" strokeWidth="22" strokeDasharray="75 200" strokeDashoffset="-120" />
              {/* Pizza Sauce 18% */}
              <circle cx="70" cy="70" r="50" fill="transparent" stroke="#34D399" strokeWidth="22" strokeDasharray="56 200" strokeDashoffset="-195" />
              {/* Cooking Sauce 12% */}
              <circle cx="70" cy="70" r="50" fill="transparent" stroke="#FDBA74" strokeWidth="22" strokeDasharray="38 200" strokeDashoffset="-251" />
              {/* Other 8% */}
              <circle cx="70" cy="70" r="50" fill="transparent" stroke="#C084FC" strokeWidth="22" strokeDasharray="25 200" strokeDashoffset="-289" />
            </svg>

            {/* Inner Center Value */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="font-extrabold text-sm text-gray-900 font-headline leading-none">$12.4B</span>
              <span className="text-[9px] text-gray-400 mt-0.5">Total Market</span>
            </div>
          </div>

          {/* Donut Legend */}
          <div className="space-y-1.5 text-[11px] pt-2 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-gray-700"><span className="w-2 h-2 rounded-full bg-[#059669]" /> Tomato Sauce</span>
              <span className="font-bold text-gray-900 font-mono">38%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-gray-700"><span className="w-2 h-2 rounded-full bg-[#93C5FD]" /> Pasta Sauce</span>
              <span className="font-bold text-gray-900 font-mono">24%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-gray-700"><span className="w-2 h-2 rounded-full bg-[#34D399]" /> Pizza Sauce</span>
              <span className="font-bold text-gray-900 font-mono">18%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-gray-700"><span className="w-2 h-2 rounded-full bg-[#FDBA74]" /> Cooking Sauce</span>
              <span className="font-bold text-gray-900 font-mono">12%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-gray-700"><span className="w-2 h-2 rounded-full bg-[#C084FC]" /> Other Sauces</span>
              <span className="font-bold text-gray-900 font-mono">8%</span>
            </div>
          </div>
        </div>

        {/* Right: AI Market Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
                <span className="text-emerald-600 font-bold text-base">✦</span>
                AI Market Summary
              </h3>
              <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                AI Generated
              </span>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-body mb-3">
              {data?.analysis || `The global organic tomato sauce market is expected to reach $12.4B by 2028, growing at 8.2% CAGR, driven by:`}
            </p>

            <ul className="space-y-1.5 text-xs text-gray-700 font-body mb-4">
              {(data?.tailwinds || [
                "Rising health consciousness driving organic adoption",
                "Increasing demand for clean label preservative-free products",
                "Rapid growth in urban Tier-1 nuclear households",
                "Strong export opportunities to Middle East & Southeast Asia",
                "Expanding quick-commerce and D2C retail channels",
              ]).map((t: string, idx: number) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-gray-400 mt-0.5">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Opportunity Callout */}
          <div className="bg-[#FFFBEB] border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
            <span className="text-amber-600 text-base flex-shrink-0 mt-0.5">💡</span>
            <div>
              <h5 className="font-bold text-amber-900 text-xs font-headline">Key Opportunity</h5>
              <p className="text-[11px] text-amber-800 leading-relaxed font-body mt-0.5">
                Premium organic segment with 25-30% higher margins and growing 12% annually in urban clusters.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Revenue Forecast, Segmentation & Key Insights ──── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Revenue Forecast Chart */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-sm font-headline">Revenue Forecast</h3>
              <select
                value={scenario}
                onChange={(e) => setScenario(e.target.value as any)}
                className="bg-gray-50 border border-gray-200 text-gray-700 text-[11px] font-semibold rounded-md px-2 py-1 focus:outline-none"
              >
                <option value="base">Base Case</option>
                <option value="bull">Bull Case</option>
                <option value="bear">Conservative</option>
              </select>
            </div>

            <div className="flex items-center justify-end mb-2">
              <div className="bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px] font-bold text-emerald-800 shadow-sm flex items-center gap-1">
                <span>₹180 Cr</span>
                <span className="text-[9px] text-emerald-600 font-bold">+8.2% CAGR</span>
              </div>
            </div>

            {/* Grouped Stacked Bar Chart */}
            <div className="h-44 flex items-end justify-between gap-3 pt-4 pb-2 border-b border-gray-100 relative">
              <div className="absolute inset-x-0 top-2 border-b border-dashed border-gray-100 flex justify-end">
                <span className="text-[8px] text-gray-400 -mt-2 font-mono">200</span>
              </div>
              <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-gray-100 flex justify-end">
                <span className="text-[8px] text-gray-400 -mt-2 font-mono">100</span>
              </div>

              {[
                { year: "2024", domestic: 30, export: 20 },
                { year: "2025", domestic: 50, export: 30 },
                { year: "2026", domestic: 75, export: 40 },
                { year: "2027", domestic: 105, export: 50 },
                { year: "2028", domestic: 135, export: 65 },
              ].map((item) => (
                <div key={item.year} className="flex-1 flex flex-col items-center h-full justify-end z-10">
                  <div className="w-full max-w-[26px] flex flex-col items-center justify-end h-full">
                    <div className="w-full bg-[#6EE7B7] rounded-t-sm" style={{ height: `${(item.export / 200) * 100}%` }} title={`Export: ₹${item.export}Cr`} />
                    <div className="w-full bg-[#047857]" style={{ height: `${(item.domestic / 200) * 100}%` }} title={`Domestic: ₹${item.domestic}Cr`} />
                  </div>
                  <span className="text-[9px] text-gray-500 font-bold mt-1.5 font-mono">{item.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 text-[10px] text-gray-600 pt-3">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#047857]" /> Domestic</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#6EE7B7]" /> Export</span>
          </div>
        </div>

        {/* Center: Market Segmentation */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-sm font-headline">Market Segmentation</h3>
            </div>

            {/* Segment Tabs */}
            <div className="grid grid-cols-3 bg-gray-100 p-1 rounded-lg text-[11px] font-semibold text-gray-600 mb-4 text-center">
              <button
                onClick={() => setSegmentTab("region")}
                className={`py-1 rounded-md transition-colors ${segmentTab === "region" ? "bg-emerald-50 text-emerald-800 font-bold shadow-sm" : "hover:text-gray-900"}`}
              >
                By Region
              </button>
              <button
                onClick={() => setSegmentTab("application")}
                className={`py-1 rounded-md transition-colors ${segmentTab === "application" ? "bg-emerald-50 text-emerald-800 font-bold shadow-sm" : "hover:text-gray-900"}`}
              >
                By Application
              </button>
              <button
                onClick={() => setSegmentTab("distribution")}
                className={`py-1 rounded-md transition-colors ${segmentTab === "distribution" ? "bg-emerald-50 text-emerald-800 font-bold shadow-sm" : "hover:text-gray-900"}`}
              >
                By Distribution
              </button>
            </div>

            {/* Progress Bars */}
            <div className="space-y-3 pt-1">
              {[
                { name: "North America", pct: 32 },
                { name: "Europe", pct: 28 },
                { name: "Asia Pacific", pct: 24 },
                { name: "Latin America", pct: 10 },
                { name: "Middle East & Africa", pct: 6 },
              ].map((reg) => (
                <div key={reg.name} className="flex items-center justify-between text-xs gap-3">
                  <span className="w-32 text-gray-700 font-medium truncate">{reg.name}</span>
                  <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-[#059669] h-full rounded-full transition-all duration-500" style={{ width: `${reg.pct}%` }} />
                  </div>
                  <span className="w-8 text-right font-bold text-gray-900 font-mono text-[11px]">{reg.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-500 flex justify-between">
            <span>Fastest Growing:</span>
            <span className="font-semibold text-emerald-700">Asia Pacific (14.2% CAGR)</span>
          </div>
        </div>

        {/* Right: Key Market Insights List */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-gray-900 text-sm font-headline mb-3">Key Market Insights</h3>

          <div className="space-y-2">
            {[
              { icon: "spa", color: "bg-emerald-50 text-emerald-600", text: "Rising demand for organic and clean label products" },
              { icon: "storefront", color: "bg-amber-50 text-amber-600", text: "Strong growth in urban and semi-urban markets" },
              { icon: "restaurant", color: "bg-blue-50 text-blue-600", text: "Increasing adoption in foodservice and cloud kitchens" },
              { icon: "flight_takeoff", color: "bg-teal-50 text-teal-600", text: "Export opportunities to Middle East and Europe" },
              { icon: "favorite", color: "bg-rose-50 text-rose-600", text: "Health-conscious consumer segment expanding +22% YoY" },
              { icon: "verified", color: "bg-emerald-50 text-emerald-700", text: "Government incentives and subsidy support for food processing" },
            ].map((insight, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-150 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 text-xs ${insight.color}`}>
                    <span className="material-symbols-outlined text-sm">{insight.icon}</span>
                  </div>
                  <span className="text-xs text-gray-700 group-hover:text-gray-900 font-medium truncate">
                    {insight.text}
                  </span>
                </div>
                <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-700 text-sm flex-shrink-0">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 4. Market Trends (4 Cards) & Sources ──────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Market Trends (4 cards) */}
        <div className="lg:col-span-8 bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-sm font-headline">Market Trends</h3>
            <span className="text-[11px] text-gray-500 font-medium">4 Macro Shifts</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-150 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">eco</span>
                </div>
                <h4 className="font-bold text-gray-900 text-xs font-headline">Health & Wellness</h4>
                <p className="text-[11px] text-gray-600 font-body leading-relaxed mt-1">
                  Growing consumer preference for organic and natural products with zero preservatives.
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  High Impact
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-150 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">shopping_cart</span>
                </div>
                <h4 className="font-bold text-gray-900 text-xs font-headline">E-commerce Growth</h4>
                <p className="text-[11px] text-gray-600 font-body leading-relaxed mt-1">
                  Increasing online sales of specialty and gourmet food products via quick commerce.
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  High Impact
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-150 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">verified_user</span>
                </div>
                <h4 className="font-bold text-gray-900 text-xs font-headline">Clean Label Movement</h4>
                <p className="text-[11px] text-gray-600 font-body leading-relaxed mt-1">
                  Demand for transparent, non-GMO and simple recognizable ingredients on labels.
                </p>
              </div>
              <div className="mt-3">
                <span className="bg-amber-100 text-amber-800 font-bold text-[9px] px-2 py-0.5 rounded-full">
                  Medium Impact
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-150 flex flex-col justify-between hover:border-emerald-300 transition-colors">
              <div>
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center mb-2.5">
                  <span className="material-symbols-outlined text-base">recycling</span>
                </div>
                <h4 className="font-bold text-gray-900 text-xs font-headline">Sustainable Packaging</h4>
                <p className="text-[11px] text-gray-600 font-body leading-relaxed mt-1">
                  Eco-friendly, recyclable glass and compostable pouch packaging gaining strong traction.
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

        {/* Source & References */}
        <div className="lg:col-span-4">
          <SourceReferenceList
            sources={[
              { title: "Grand View Research - Organic Sauces Market", year: "2024", url: "https://grandviewresearch.com" },
              { title: "Statista - Food & Beverage Industry Report", year: "2024", url: "https://statista.com" },
              { title: "IBISWorld - Sauce Manufacturing Industry", year: "2024", url: "https://ibisworld.com" },
              { title: "FSSAI - Indian Food Processing Market", year: "2024", url: "https://fssai.gov.in" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
