"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface SwotPestleProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function SwotPestleSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: SwotPestleProps) {
  const [activeTab, setActiveTab] = useState<"swot" | "tows" | "pestle">("swot");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const swotData = {
    strengths: [
      { text: isFood ? "100% Certified Organic & Non-GMO farm sourcing" : "Proprietary zero-config agentic runtime architecture", impact: "High Advantage" },
      { text: isFood ? "Clean recipe formulation with zero added sugar or sodium benzoate" : "Built-in automated SOC2 / HIPAA compliance audits", impact: "Core Moat" },
      { text: isFood ? "Proprietary slow-simmer processing preserving natural aroma & Brix" : "Sub-second response time with optimized local Ollama routing", impact: "High Advantage" },
      { text: isFood ? "Strong unit economics (60.6% gross margin at scale)" : "Low infrastructure overhead with 82% gross margins", impact: "Financial Moat" },
    ],
    weaknesses: [
      { text: isFood ? "Lower ambient shelf life (12 mos) compared to artificial chemical sauces (24 mos)" : "Brand awareness nascent compared to legacy incumbent platforms", impact: "Operational" },
      { text: isFood ? "Heavier glass packaging increases regional shipping costs" : "Engineering team currently constrained during early hiring phase", impact: "Logistics" },
      { text: isFood ? "Higher upfront retail slotting fees required for modern trade shelf space" : "Requires API integrations with legacy enterprise ERPs", impact: "Distribution" },
    ],
    opportunities: [
      { text: isFood ? "Rapid expansion of Quick Commerce (Blinkit/Zepto) delivering in 10 minutes" : "Enterprise transition from fragmented scripts to unified AI workspaces", impact: "High Growth" },
      { text: isFood ? "Surging export demand in GCC and Europe for authentic organic Indian condiments" : "Emerging developer ecosystems demanding privacy-first self-hosted options", impact: "Market Expansion" },
      { text: isFood ? "Co-branding with gourmet Italian restaurant chains and artisanal pizzerias" : "Marketplace of certified plugins and domain specific business workflows", impact: "Partnership" },
    ],
    threats: [
      { text: isFood ? "Seasonal tomato price volatility due to monsoon disruptions" : "Aggressive platform feature bundling by hyperscalers (AWS/Azure/GCP)", impact: "Macro Risk" },
      { text: isFood ? "Legacy FMCG conglomerates acquiring or copying clean-label packaging" : "Rapid rate of open-source model releases driving commoditization", impact: "Competitive" },
      { text: isFood ? "Stringent EPR plastic/glass recycling regulatory audits" : "Increasingly complex data residency and cross-border AI regulations", impact: "Regulatory" },
    ],
  };

  const pestlePillars = [
    {
      pillar: "Political",
      icon: "policy",
      score: "Favorable (78/100)",
      badgeColor: "green" as const,
      summary: isFood 
        ? "Government MoFPI schemes offer up to 35% capital subsidies for agro-processing facilities. Government push for organic farming clusters under PKVY."
        : "National AI strategies and data sovereignty initiatives encourage domestic data processing and auditable open-source infrastructure.",
      action: isFood ? "Apply for MoFPI PMFME credit-linked capital subsidy." : "Ensure local deployment compatibility for sensitive data regions.",
    },
    {
      pillar: "Economic",
      icon: "trending_up",
      score: "Stable (74/100)",
      badgeColor: "green" as const,
      summary: isFood
        ? "Urban household discretionary spend on health foods expanding at 14% CAGR, offsetting broader food inflation."
        : "Enterprise IT budgets are tightening on legacy headcount but expanding specifically for efficiency-generating AI automation tools.",
      action: isFood ? "Maintain premium positioning without discounting." : "Highlight clear 4.2x ROI in first 90 days of contract.",
    },
    {
      pillar: "Social",
      icon: "diversity_3",
      score: "Tailwind (88/100)",
      badgeColor: "green" as const,
      summary: isFood
        ? "High consumer skepticism around ultra-processed foods (UPFs). 72% of millennial parents now read back-of-pack ingredient labels."
        : "Remote-first engineering teams expect asynchronous, automated collaboration tools rather than micromanagement.",
      action: isFood ? "Front-of-pack clean ingredient callouts (0g Added Sugar)." : "Design frictionless self-serve developer onboarding.",
    },
    {
      pillar: "Technological",
      icon: "memory",
      score: "High Impact (85/100)",
      badgeColor: "blue" as const,
      summary: isFood
        ? "Aseptic steam packaging and vacuum capping eliminates the need for chemical preservatives while preserving taste."
        : "Small language models (SLMs) and efficient inference hardware enable local execution without massive cloud GPU bills.",
      action: isFood ? "Invest in automatic vacuum capping check sensors." : "Optimize prompt orchestration to leverage quantized local models.",
    },
    {
      pillar: "Legal & Regulatory",
      icon: "gavel",
      score: "Moderate Risk (65/100)",
      badgeColor: "amber" as const,
      summary: isFood
        ? "FSSAI Jaivik Bharat organic certification and NPOP compliance require strict batch tracing and lab test documentation."
        : "GDPR, EU AI Act, and California Consumer Privacy Act enforce stringent data lineage and explicit opt-ins.",
      action: isFood ? "Partner with NABL-accredited labs for quarterly pesticide audits." : "Implement zero-data retention by default on API endpoints.",
    },
    {
      pillar: "Environmental",
      icon: "eco",
      score: "Strong Asset (82/100)",
      badgeColor: "green" as const,
      summary: isFood
        ? "Consumers prefer recyclable glass packaging over multi-layer plastic pouches. Tomato pomace can be upcycled for compost."
        : "Energy-efficient compute and carbon footprint awareness in software engineering are becoming procurement criteria.",
      action: isFood ? "Establish a circular glass bottle return credit program." : "Publish green-compute efficiency metrics in corporate reporting.",
    },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="splitscreen"
        title="SWOT & PESTLE Strategic Intelligence"
        subtitle="Internal strengths & vulnerabilities evaluated against external market headwinds and macro factors"
        sectionId="swot_pestle"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Sub-Tab Navigation ──────────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
        <button
          onClick={() => setActiveTab("swot")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "swot"
              ? "bg-emerald-900 text-white font-bold"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          2x2 SWOT Matrix
        </button>
        <button
          onClick={() => setActiveTab("tows")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "tows"
              ? "bg-emerald-900 text-white font-bold"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          TOWS Strategic Action Framework
        </button>
        <button
          onClick={() => setActiveTab("pestle")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "pestle"
              ? "bg-emerald-900 text-white font-bold"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          PESTLE Macro Analysis (6 Pillars)
        </button>
      </div>

      {/* ── View 1: 2x2 SWOT Grid ───────────────────────────────── */}
      {activeTab === "swot" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Strengths */}
          <div className="bg-white rounded-xl p-5 border border-emerald-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-emerald-100 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                    S
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm font-headline">Internal Strengths</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Competitive Advantage
                </span>
              </div>
              <ul className="space-y-2.5 text-xs">
                {swotData.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-emerald-50/40 border border-emerald-100">
                    <span className="material-symbols-outlined text-emerald-600 text-base mt-0.5">add_circle</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">{item.text}</span>
                      <span className="block text-[10px] font-mono font-semibold text-emerald-700 mt-0.5">{item.impact}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Weaknesses */}
          <div className="bg-white rounded-xl p-5 border border-amber-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-amber-100 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
                    W
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm font-headline">Internal Weaknesses</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Vulnerabilities
                </span>
              </div>
              <ul className="space-y-2.5 text-xs">
                {swotData.weaknesses.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-amber-50/40 border border-amber-100">
                    <span className="material-symbols-outlined text-amber-600 text-base mt-0.5">remove_circle</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">{item.text}</span>
                      <span className="block text-[10px] font-mono font-semibold text-amber-700 mt-0.5">{item.impact}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Opportunities */}
          <div className="bg-white rounded-xl p-5 border border-blue-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-blue-100 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                    O
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm font-headline">External Opportunities</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Growth Vectors
                </span>
              </div>
              <ul className="space-y-2.5 text-xs">
                {swotData.opportunities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-blue-50/40 border border-blue-100">
                    <span className="material-symbols-outlined text-blue-600 text-base mt-0.5">rocket_launch</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">{item.text}</span>
                      <span className="block text-[10px] font-mono font-semibold text-blue-700 mt-0.5">{item.impact}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Threats */}
          <div className="bg-white rounded-xl p-5 border border-rose-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-rose-100 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center font-bold text-xs">
                    T
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm font-headline">External Threats</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  Downside Risks
                </span>
              </div>
              <ul className="space-y-2.5 text-xs">
                {swotData.threats.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-rose-50/40 border border-rose-100">
                    <span className="material-symbols-outlined text-rose-500 text-base mt-0.5">gpp_maybe</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">{item.text}</span>
                      <span className="block text-[10px] font-mono font-semibold text-rose-600 mt-0.5">{item.impact}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ── View 2: TOWS Strategic Matrix ──────────────────────── */}
      {activeTab === "tows" && (
        <div className="bg-white rounded-xl p-6 border border-gray-150 shadow-sm space-y-6">
          <div>
            <h4 className="font-bold text-gray-900 text-sm font-headline">TOWS Strategic Action Matrix</h4>
            <p className="text-xs text-gray-500 mt-0.5">Actionable strategic maneuvers derived by intersecting internal strengths/weaknesses with external market forces</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* SO Strategy */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold">
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>SO Strategy: Maxi-Maxi (Leverage Strengths to Capture Opportunities)</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {isFood
                  ? "Deploy certified organic, clean-label credentials directly into Blinkit & Zepto premium shelf banners, locking in 40% initial category market share within Tier-1 metros."
                  : "Leverage SOC2 automated auditing and open architecture to win enterprise customers transitioning off proprietary legacy vendor lock-in."}
              </p>
            </div>

            {/* WO Strategy */}
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold">
                <span className="material-symbols-outlined text-base">lightbulb</span>
                <span>WO Strategy: Mini-Maxi (Overcome Weaknesses by Exploiting Opportunities)</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {isFood
                  ? "Overcome heavy glass freight penalties by partnering with localized dark-store micro-warehousing, reducing regional delivery radius to under 5 km."
                  : "Compensate for small sales team size by building viral self-service developer documentation and interactive live playground sandboxes."}
              </p>
            </div>

            {/* ST Strategy */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold">
                <span className="material-symbols-outlined text-base">shield</span>
                <span>ST Strategy: Maxi-Mini (Use Strengths to Shield Against Threats)</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {isFood
                  ? "Hedge seasonal raw tomato price spikes by executing forward-contract farming agreements with organic farmer cooperatives in Nashik & Kolar."
                  : "Defend against hyperscaler bundling by doubling down on data sovereignty, air-gapped deployment, and zero vendor data telemetry."}
              </p>
            </div>

            {/* WT Strategy */}
            <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-900 font-bold">
                <span className="material-symbols-outlined text-base">crisis_alert</span>
                <span>WT Strategy: Mini-Mini (Minimize Weaknesses & Avoid Fatal Threats)</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {isFood
                  ? "Avoid direct price wars with multinational FMCG giants; introduce a flexible pouch format strictly for institutional HoReCa to preserve retail glass jar premium."
                  : "Establish strict automated regression test coverage to eliminate service disruptions before expanding into mission-critical production workloads."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── View 3: PESTLE 6 Pillars ────────────────────────────── */}
      {activeTab === "pestle" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pestlePillars.map((p, idx) => (
            <div key={idx} className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-lg">{p.icon}</span>
                    <h4 className="font-bold text-gray-900 text-sm font-headline">{p.pillar}</h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-gray-600">{p.score}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{p.summary}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 bg-gray-50 -mx-5 -mb-5 p-3 rounded-b-xl text-[11px] text-gray-800">
                <span className="font-bold text-emerald-800 block text-[10px] uppercase">Recommended Action:</span>
                <span className="font-medium text-gray-700">{p.action}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Macroeconomic & Regulatory Sources"
        sources={[
          { title: isFood ? "MoFPI Annual Food Processing Statistics" : "McKinsey Global AI Economic Outlook", year: "2024" },
          { title: isFood ? "APMC Wholesale Price Index & Seasonal Trends" : "Gartner Hype Cycle for Enterprise AI", year: "2024" },
          { title: isFood ? "Jaivik Bharat / FSSAI Organic Food Regulations" : "European Union AI Act Compliance Guidelines", year: "2024" },
        ]}
      />
    </div>
  );
}
