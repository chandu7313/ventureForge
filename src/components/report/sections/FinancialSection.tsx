"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface FinancialSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function FinancialSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: FinancialSectionProps) {
  const [scenario, setScenario] = useState<"conservative" | "base" | "aggressive">("base");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");
  const currency = idea?.country === "India" || idea?.geography?.includes("INDIA") ? "₹" : "$";

  // Startup Setup Capital
  const capexItems = [
    { name: isFood ? "Commercial Sauce Bottling & Capping Line" : "Cloud Infrastructure Setup & Security Audits", cost: isFood ? "₹14,50,000" : "$25,000", pct: "35%" },
    { name: isFood ? "Steam Jacketed Cooking Kettles (300L)" : "Core Platform Architecture & Microservices", cost: isFood ? "₹7,20,000" : "$18,000", pct: "18%" },
    { name: isFood ? "Food Lab Testing & Analytical Refractometers" : "Enterprise Compliance & Penetration Testing", cost: isFood ? "₹3,10,000" : "$12,000", pct: "8%" },
    { name: isFood ? "Facility Flooring, Wash-down & Cleanroom Fitout" : "Office Hardware & High-Perf Workstations", cost: isFood ? "₹8,50,000" : "$15,000", pct: "21%" },
    { name: isFood ? "FSSAI Central License & Regulatory Filings" : "Legal Formation, Delaware C-Corp & Patents", cost: isFood ? "₹1,80,000" : "$8,000", pct: "5%" },
    { name: isFood ? "Initial Glass Jar & Label Inventory" : "Data Pipeline Licensing & SaaS Subscriptions", cost: isFood ? "₹5,40,000" : "$10,000", pct: "13%" },
  ];

  // 3-Year Projections based on scenario
  const scenarioData = {
    conservative: {
      y1Rev: isFood ? "₹78 Lakhs" : "$320,000",
      y2Rev: isFood ? "₹1.85 Cr" : "$780,000",
      y3Rev: isFood ? "₹3.90 Cr" : "$1,650,000",
      grossMargin: "48%",
      netMargin: "14%",
      breakEven: "Month 16",
      burnRate: isFood ? "₹3.2L / mo" : "$14,000 / mo",
    },
    base: {
      y1Rev: isFood ? "₹1.20 Cr" : "$540,000",
      y2Rev: isFood ? "₹2.80 Cr" : "$1,250,000",
      y3Rev: isFood ? "₹6.40 Cr" : "$2,900,000",
      grossMargin: "54%",
      netMargin: "21%",
      breakEven: "Month 11",
      burnRate: isFood ? "₹4.5L / mo" : "$18,500 / mo",
    },
    aggressive: {
      y1Rev: isFood ? "₹1.75 Cr" : "$820,000",
      y2Rev: isFood ? "₹4.10 Cr" : "$1,950,000",
      y3Rev: isFood ? "₹9.80 Cr" : "$4,400,000",
      grossMargin: "58%",
      netMargin: "26%",
      breakEven: "Month 8",
      burnRate: isFood ? "₹6.1L / mo" : "$26,000 / mo",
    },
  }[scenario];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="payments"
        title="Financial Intelligence & Projections"
        subtitle="Comprehensive CapEx, OpEx, unit economics, revenue forecasts, and break-even trajectory"
        sectionId="financial"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <KpiCard
          label="Total Startup CapEx"
          value={isFood ? "₹40.5 Lakhs" : "$88,000"}
          subtext="Full Setup & Machinery"
          icon="account_balance"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Year 1 Revenue"
          value={scenarioData.y1Rev}
          badge={`${scenario.toUpperCase()}`}
          badgeColor="green"
          icon="trending_up"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Gross Margin"
          value={scenarioData.grossMargin}
          subtext="After Direct COGS"
          icon="pie_chart"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Net Margin (Y3)"
          value={scenarioData.netMargin}
          subtext="Operating EBITDA"
          icon="savings"
          iconBgColor="bg-emerald-50 text-emerald-700"
        />
        <KpiCard
          label="Break-Even Point"
          value={scenarioData.breakEven}
          subtext="Cumulative Cash Flow"
          badge="Healthy"
          badgeColor="green"
          icon="timer"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Monthly Burn Rate"
          value={scenarioData.burnRate}
          subtext="Initial 6 Months"
          icon="local_fire_department"
          iconBgColor="bg-rose-50 text-rose-500"
        />
      </div>

      {/* ── Scenario Filter & Revenue Growth Visualization ──────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 3-Year Projection Chart & Table */}
        <div className="lg:col-span-8 bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <h3 className="font-bold text-gray-900 text-sm font-headline">3-Year Revenue & Net Profit Forecast</h3>
              <p className="text-xs text-gray-500">Includes direct COGS, marketing, payroll, and facility overheads</p>
            </div>
            {/* Scenario Pills */}
            <div className="flex bg-gray-100 p-0.5 rounded-lg text-xs font-semibold text-gray-600">
              {(["conservative", "base", "aggressive"] as const).map((sc) => (
                <button
                  key={sc}
                  onClick={() => setScenario(sc)}
                  className={`px-3 py-1 rounded-md capitalize transition-colors ${
                    scenario === sc ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"
                  }`}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Bar Progression */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex flex-col justify-between h-48">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">Year 1</span>
                <span className="text-xl sm:text-2xl font-black text-gray-900 font-headline mt-1 block">
                  {scenarioData.y1Rev}
                </span>
                <span className="text-xs text-gray-500 block mt-0.5">Est. Volume: 45,000 units</span>
              </div>
              <div>
                <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-emerald-600 h-full w-[25%]" />
                </div>
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>Net Profit:</span>
                  <span className="font-bold text-gray-800">{isFood ? "₹6.8L (6%)" : "$32k (10%)"}</span>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-200 flex flex-col justify-between h-48">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">Year 2</span>
                <span className="text-xl sm:text-2xl font-black text-gray-900 font-headline mt-1 block">
                  {scenarioData.y2Rev}
                </span>
                <span className="text-xs text-gray-500 block mt-0.5">Est. Volume: 110,000 units</span>
              </div>
              <div>
                <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-emerald-600 h-full w-[55%]" />
                </div>
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>Net Profit:</span>
                  <span className="font-bold text-gray-800">{isFood ? "₹38.5L (14%)" : "$190k (15%)"}</span>
                </div>
              </div>
            </div>

            <div className="bg-emerald-100 p-4 rounded-xl border border-emerald-300 flex flex-col justify-between h-48">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-900 uppercase tracking-wider block">Year 3</span>
                <span className="text-xl sm:text-2xl font-black text-gray-900 font-headline mt-1 block">
                  {scenarioData.y3Rev}
                </span>
                <span className="text-xs text-gray-500 block mt-0.5">Est. Volume: 260,000 units</span>
              </div>
              <div>
                <div className="w-full bg-emerald-300 h-2 rounded-full overflow-hidden mb-1.5">
                  <div className="bg-emerald-700 h-full w-[100%]" />
                </div>
                <div className="flex justify-between text-[11px] text-gray-500">
                  <span>Net Profit:</span>
                  <span className="font-bold text-emerald-900">{isFood ? "₹1.34 Cr (21%)" : "$610k (21%)"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-headline uppercase tracking-wider">
                  <th className="py-2.5 px-3">Metric</th>
                  <th className="py-2.5 px-3">Year 1</th>
                  <th className="py-2.5 px-3">Year 2</th>
                  <th className="py-2.5 px-3 text-right">Year 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 text-gray-700">
                <tr>
                  <td className="py-2 px-3 font-semibold text-gray-900">Gross Sales Revenue</td>
                  <td className="py-2 px-3">{scenarioData.y1Rev}</td>
                  <td className="py-2 px-3">{scenarioData.y2Rev}</td>
                  <td className="py-2 px-3 text-right font-bold text-gray-900">{scenarioData.y3Rev}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-gray-600">Cost of Goods Sold (COGS)</td>
                  <td className="py-2 px-3">{isFood ? "₹55.2 Lakhs" : "$248,000"}</td>
                  <td className="py-2 px-3">{isFood ? "₹1.28 Cr" : "$575,000"}</td>
                  <td className="py-2 px-3 text-right">{isFood ? "₹2.88 Cr" : "$1,334,000"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-emerald-700">Gross Profit</td>
                  <td className="py-2 px-3 text-emerald-700">{isFood ? "₹64.8 Lakhs" : "$292,000"}</td>
                  <td className="py-2 px-3 text-emerald-700">{isFood ? "₹1.52 Cr" : "$675,000"}</td>
                  <td className="py-2 px-3 text-right font-bold text-emerald-700">{isFood ? "₹3.52 Cr" : "$1,566,000"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-gray-600">Sales & Marketing (CAC)</td>
                  <td className="py-2 px-3">{isFood ? "₹24.0 Lakhs" : "$110,000"}</td>
                  <td className="py-2 px-3">{isFood ? "₹48.0 Lakhs" : "$220,000"}</td>
                  <td className="py-2 px-3 text-right">{isFood ? "₹95.0 Lakhs" : "$440,000"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-gray-600">Payroll, Rent & Utilities</td>
                  <td className="py-2 px-3">{isFood ? "₹28.5 Lakhs" : "$135,000"}</td>
                  <td className="py-2 px-3">{isFood ? "₹52.0 Lakhs" : "$240,000"}</td>
                  <td className="py-2 px-3 text-right">{isFood ? "₹98.0 Lakhs" : "$460,000"}</td>
                </tr>
                <tr className="bg-emerald-50/70 font-bold">
                  <td className="py-2 px-3 text-emerald-900">EBITDA (Operating Profit)</td>
                  <td className="py-2 px-3 text-emerald-900">{isFood ? "+₹12.3 Lakhs" : "+$47,000"}</td>
                  <td className="py-2 px-3 text-emerald-900">{isFood ? "+₹52.0 Lakhs" : "+$215,000"}</td>
                  <td className="py-2 px-3 text-right text-emerald-900 font-extrabold">{isFood ? "+₹1.59 Cr" : "+$666,000"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Unit Economics Teardown */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-150">
              <h3 className="font-bold text-gray-900 text-sm font-headline">Unit Economics (Per Unit)</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                {isFood ? "350g Glass Jar" : "Per Seat / Month"}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 border border-gray-150">
                <span className="font-medium text-gray-700">Retail Selling Price (MSRP)</span>
                <span className="font-bold text-gray-900 text-sm">{isFood ? "₹249" : "$49"}</span>
              </div>

              <div className="space-y-1.5 pl-2 border-l-2 border-gray-200 text-gray-600 text-[11px]">
                <div className="flex justify-between">
                  <span>— Raw Organic Ingredients:</span>
                  <span className="font-mono">{isFood ? "₹42" : "$4"}</span>
                </div>
                <div className="flex justify-between">
                  <span>— Packaging (Jar, Cap, Label):</span>
                  <span className="font-mono">{isFood ? "₹24" : "$1"}</span>
                </div>
                <div className="flex justify-between">
                  <span>— Direct Labor & Processing:</span>
                  <span className="font-mono">{isFood ? "₹18" : "$3"}</span>
                </div>
                <div className="flex justify-between">
                  <span>— Inbound Freight & Warehousing:</span>
                  <span className="font-mono">{isFood ? "₹14" : "$2"}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200">
                <span className="font-bold">Gross Margin per Unit</span>
                <span className="font-mono font-black text-sm">{isFood ? "₹151 (60.6%)" : "$39 (79.5%)"}</span>
              </div>

              <div className="space-y-1.5 pl-2 border-l-2 border-emerald-200 text-gray-600 text-[11px]">
                <div className="flex justify-between">
                  <span>— Retail Distributor Margin (30%):</span>
                  <span className="font-mono">{isFood ? "₹74" : "$12"}</span>
                </div>
                <div className="flex justify-between">
                  <span>— Customer Acquisition (CAC):</span>
                  <span className="font-mono">{isFood ? "₹32" : "$10"}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-800 text-white shadow-xs">
                <span className="font-bold">Net Contribution Margin</span>
                <span className="font-mono font-black text-sm">{isFood ? "₹45 (18.1%)" : "$17 (34.7%)"}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-[11px] text-amber-900 flex items-start gap-2">
            <span className="material-symbols-outlined text-amber-700 text-sm mt-0.5">lightbulb</span>
            <span>At 3,000 units/month, fixed costs are 100% amortized, triggering non-linear margin expansion.</span>
          </div>
        </div>
      </div>

      {/* ── CapEx Breakdown Table ─────────────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <h4 className="font-bold text-gray-900 text-sm font-headline mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">receipt_long</span>
          Detailed Initial CapEx Deployment Schedule
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 font-headline uppercase tracking-wider">
                <th className="py-2.5 px-3">Capital Asset / Expenditure Item</th>
                <th className="py-2.5 px-3">Allocation %</th>
                <th className="py-2.5 px-3">Depreciation Period</th>
                <th className="py-2.5 px-3 text-right">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-gray-700">
              {capexItems.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{item.name}</td>
                  <td className="py-2.5 px-3 font-mono">{item.pct}</td>
                  <td className="py-2.5 px-3 text-gray-500">5-7 Years Straight Line</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-gray-900">{item.cost}</td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-bold text-gray-900">
                <td className="py-3 px-3">Total Initial Startup Capital Required</td>
                <td className="py-3 px-3 font-mono">100%</td>
                <td className="py-3 px-3">—</td>
                <td className="py-3 px-3 text-right font-mono font-extrabold text-emerald-700">
                  {isFood ? "₹40,50,000 ($48,800)" : "$88,000"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Source References ───────────────────────────────────── */}
      <SourceReferenceList
        title="Financial & Benchmark References"
        sources={[
          { title: isFood ? "Ministry of Food Processing Industries (MoFPI) Capital Subsidies" : "SaaS Capital Benchmarks", year: "2024" },
          { title: isFood ? "NABARD Agro-Processing Project Cost Guidelines" : "OpenView Expansion SaaS Benchmarks", year: "2024" },
          { title: "Statista - FMCG Cost of Goods Sold & Gross Margin Analysis", year: "2024" },
        ]}
      />
    </div>
  );
}
