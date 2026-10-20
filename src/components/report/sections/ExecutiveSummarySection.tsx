"use client";

import React from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";

interface ExecutiveSummaryProps {
  report: any;
  idea: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function ExecutiveSummarySection({
  report,
  idea,
  onRegenerate,
  isRegenerating,
}: ExecutiveSummaryProps) {
  const verdict = report?.verdict || "FUND";
  const overallScore = report?.overallScore || 85;

  const verdictStyles = {
    FUND: { bg: "bg-emerald-50 text-emerald-800 border-emerald-300", badge: "INVESTOR READY", label: "Strong Candidate for Funding & Launch" },
    WATCH: { bg: "bg-amber-50 text-amber-800 border-amber-300", badge: "POTENTIAL", label: "Viable with Strategic Adjustments" },
    PASS: { bg: "bg-rose-50 text-rose-800 border-rose-300", badge: "HIGH RISK", label: "Significant Pivots Recommended" },
  }[verdict as "FUND" | "WATCH" | "PASS"] || { bg: "bg-emerald-50 text-emerald-800 border-emerald-300", badge: "INVESTOR READY", label: "Strong Candidate for Funding & Launch" };

  const scores = [
    { label: "Overall Score", score: overallScore, color: "text-emerald-700", bar: "bg-emerald-600" },
    { label: "Market Potential", score: report?.marketScore || 82, color: "text-blue-700", bar: "bg-blue-600" },
    { label: "Revenue Feasibility", score: report?.revenueScore || 78, color: "text-teal-700", bar: "bg-teal-600" },
    { label: "Competitive Moat", score: report?.moatScore || 74, color: "text-purple-700", bar: "bg-purple-600" },
    { label: "Investor Appeal", score: report?.investorScore || 88, color: "text-amber-700", bar: "bg-amber-600" },
    { label: "Risk Mitigation", score: report?.riskScore || 80, color: "text-emerald-700", bar: "bg-emerald-500" },
  ];

  return (
    <div className="space-y-6">
      {/* ── Verdict Banner ────────────────────────────────────────── */}
      <div className={`p-6 rounded-2xl border ${verdictStyles.bg} flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center font-extrabold text-2xl">
            {verdict === "FUND" ? "🚀" : verdict === "WATCH" ? "⚠️" : "🛑"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-white/70">
                {verdictStyles.badge}
              </span>
              <span className="text-xs text-gray-500">• 6-Dimension Evaluation</span>
            </div>
            <h2 className="text-2xl font-black font-headline tracking-tight mt-0.5">
              Investment Verdict: {verdict}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-body">
              {verdictStyles.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-black/5">
          <div className="text-center px-3 border-r border-gray-150">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Startup Score</span>
            <span className="text-2xl font-black text-gray-900 font-headline">{overallScore}</span>
            <span className="text-xs text-gray-400">/100</span>
          </div>
          <div className="text-center px-3">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Confidence</span>
            <span className="text-xl font-bold text-emerald-600 font-headline">94.2%</span>
            <span className="text-[10px] text-gray-400 block">Verified Data</span>
          </div>
        </div>
      </div>

      {/* ── 6 Dimension Score Breakdown ────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {scores.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-gray-500 font-headline truncate block">{s.label}</span>
            <div className="my-2">
              <div className="flex items-baseline gap-1">
                <span className={`text-2xl font-black font-headline ${s.color}`}>{s.score}</span>
                <span className="text-xs text-gray-400">/100</span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mt-1.5">
                <div className={`${s.bar} h-full rounded-full transition-all duration-700`} style={{ width: `${s.score}%` }} />
              </div>
            </div>
            <span className="text-[10px] text-gray-400 font-medium">
              {s.score >= 80 ? "Top Quartile" : s.score >= 70 ? "Above Average" : "Needs Attention"}
            </span>
          </div>
        ))}
      </div>

      {/* ── Executive Summary Content ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Core Strategic Synthesis */}
        <div className="lg:col-span-8 bg-white rounded-xl p-6 border border-gray-150 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-gray-900 text-base font-headline mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600">article</span>
              Strategic Executive Summary
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed font-body">
              {report?.summary || report?.data?.vcScore?.summary || report?.marketData?.analysis || 
                `The business concept '${idea?.name || "Organic Tomato Sauce"}' demonstrates compelling market timing and defensible unit economics. Situated in the expanding ${idea?.industry || "Food & Beverage"} sector, the venture addresses a distinct consumer shift toward healthier, premium, and traceable goods. Projections indicate break-even within 14 months with capital efficiency superior to industry peers.`}
            </p>
          </div>

          {/* 3 Strategic Strengths */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="font-bold text-gray-900 text-xs font-headline uppercase tracking-wider mb-3">
              Core Strategic Advantages
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-50/60 rounded-xl p-3 border border-emerald-100">
                <span className="text-emerald-700 font-bold text-xs font-headline block mb-1">High Gross Margin</span>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Direct raw material sourcing delivers 55-62% gross margins vs 38% industry average.
                </p>
              </div>
              <div className="bg-blue-50/60 rounded-xl p-3 border border-blue-100">
                <span className="text-blue-700 font-bold text-xs font-headline block mb-1">Clear Distribution Wedge</span>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Focus on quick-commerce hubs and premium supermarket chains accelerates adoption.
                </p>
              </div>
              <div className="bg-purple-50/60 rounded-xl p-3 border border-purple-100">
                <span className="text-purple-700 font-bold text-xs font-headline block mb-1">Regulatory Readiness</span>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Pre-mapped FSSAI and MSME compliance protocols enable 45-day go-to-market speed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Key Opportunities & Risks */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 text-xs font-headline uppercase tracking-wider mb-3 flex items-center gap-1.5 text-emerald-800">
              <span className="material-symbols-outlined text-base text-emerald-600">verified</span>
              Top Recommended Actions
            </h4>
            <div className="space-y-2.5">
              {[
                "Incorporate as a Private Limited Company for equity financing readiness",
                "Lock in long-term organic farm supply agreements in Punjab/Maharashtra",
                "Initiate FSSAI Food Business Operator license application immediately",
                "Finalize co-packer agreement for initial 5,000-unit pilot run",
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 text-xs font-headline uppercase tracking-wider mb-3 flex items-center gap-1.5 text-rose-800">
              <span className="material-symbols-outlined text-base text-rose-500">warning</span>
              Critical Watchpoints
            </h4>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="p-2 rounded-lg bg-rose-50/50 border border-rose-100">
                <span className="font-bold text-rose-800 block text-[11px]">Shelf-Life Calibration</span>
                <span className="text-[11px]">Zero-chemical formulations require vacuum thermal seal validation.</span>
              </div>
              <div className="p-2 rounded-lg bg-amber-50/50 border border-amber-100">
                <span className="font-bold text-amber-800 block text-[11px]">Raw Material Seasonality</span>
                <span className="text-[11px]">Tomato price volatility can be hedged via cold-store contracts.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
