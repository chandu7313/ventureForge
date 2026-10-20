"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";

interface CompetitorSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function CompetitorSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: CompetitorSectionProps) {
  const [filterType, setFilterType] = useState<"all" | "direct" | "indirect">("all");

  const competitors = data?.competitors || [
    {
      name: "FarmFresh Artisanal",
      type: "Direct",
      hq: "Mumbai, India",
      fundingStage: "Series A ($4.2M)",
      pricing: "₹240 / 300g",
      strength: "Established gourmet supermarket presence & clean aesthetic branding",
      weakness: "High unit price limits mass-tier adoption; supply chain localized to West India",
      marketShare: "22%",
      moat: "Medium",
    },
    {
      name: "Nature's Harvest Organics",
      type: "Direct",
      hq: "Bengaluru, India",
      fundingStage: "Bootstrapped ($800k Rev)",
      pricing: "₹195 / 300g",
      strength: "Strong direct-to-consumer subscriber base and certified biodynamic farm network",
      weakness: "Limited institutional retail distribution; high delivery logistics costs",
      marketShare: "15%",
      moat: "Low",
    },
    {
      name: "Kissan (HUL / Legacy)",
      type: "Indirect",
      hq: "Pan-India",
      fundingStage: "Public / MNC",
      pricing: "₹120 / 500g",
      strength: "Dominant 60%+ grocery shelf distribution and unmatched household brand recognition",
      weakness: "High preservative and sugar content; perceived as processed commodity",
      marketShare: "48%",
      moat: "High",
    },
    {
      name: "Del Monte Premium",
      type: "Indirect",
      hq: "Gurugram, India",
      fundingStage: "Corporate / JV",
      pricing: "₹180 / 400g",
      strength: "Recognized international brand with strong presence in hospitality & Horeca",
      weakness: "Heavy import-dependence and lack of local authentic farm story",
      marketShare: "12%",
      moat: "Medium",
    },
  ];

  const filteredCompetitors = competitors.filter((c: any) => {
    if (filterType === "all") return true;
    return c.type?.toLowerCase() === filterType;
  });

  return (
    <div className="space-y-6">
      {/* ── KPI Row ────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <KpiCard
          label="Identified Competitors"
          value={String(competitors.length)}
          badge="Scanned"
          badgeColor="blue"
          icon="groups"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Direct Competitor Share"
          value="37%"
          subtext="Fragmented Market"
          icon="pie_chart"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Our Price Advantage"
          value="+18%"
          badge="Optimal Margin"
          badgeColor="green"
          icon="currency_rupee"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Market Whitespace"
          value="High"
          subtext="Organic Mid-Tier"
          icon="flare"
          iconBgColor="bg-teal-50 text-teal-600"
        />
      </div>

      {/* ── Competitor Comparison Matrix Table ──────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm font-headline">Competitive Intelligence Matrix</h3>
            <p className="text-xs text-gray-500 font-body">Benchmarked across pricing, moats, and vulnerabilities</p>
          </div>

          <div className="flex bg-gray-100 p-0.5 rounded-lg text-xs font-semibold text-gray-600">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-1 rounded-md transition-colors ${filterType === "all" ? "bg-white text-gray-900 shadow-sm" : "hover:text-gray-900"}`}
            >
              All ({competitors.length})
            </button>
            <button
              onClick={() => setFilterType("direct")}
              className={`px-3 py-1 rounded-md transition-colors ${filterType === "direct" ? "bg-white text-gray-900 shadow-sm" : "hover:text-gray-900"}`}
            >
              Direct
            </button>
            <button
              onClick={() => setFilterType("indirect")}
              className={`px-3 py-1 rounded-md transition-colors ${filterType === "indirect" ? "bg-white text-gray-900 shadow-sm" : "hover:text-gray-900"}`}
            >
              Indirect
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-150 text-gray-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-3">Competitor</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Pricing</th>
                <th className="py-2.5 px-3">Core Strength</th>
                <th className="py-2.5 px-3">Key Vulnerability / Gap</th>
                <th className="py-2.5 px-3">Moat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-body">
              {filteredCompetitors.map((c: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-bold text-gray-900 font-headline block">{c.name}</span>
                    <span className="text-[10px] text-gray-400">{c.hq}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      c.type === "Direct" ? "bg-rose-50 text-rose-700 border border-rose-200" : "bg-blue-50 text-blue-700 border border-blue-200"
                    }`}>
                      {c.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-gray-800">{c.pricing}</td>
                  <td className="py-3 px-3 text-emerald-700 max-w-xs">{c.strength}</td>
                  <td className="py-3 px-3 text-rose-600 max-w-xs">{c.weakness}</td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      c.moat === "High" ? "bg-emerald-100 text-emerald-800" : c.moat === "Medium" ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-700"
                    }`}>
                      {c.moat}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Market Whitespace & Positioning Map ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
          <h3 className="font-bold text-gray-900 text-sm font-headline mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600">bubble_chart</span>
            Competitive Positioning Map
          </h3>
          <div className="aspect-[16/10] bg-gray-50 rounded-xl p-4 border border-gray-150 relative flex items-center justify-center">
            {/* 2x2 Quadrant Axis */}
            <div className="absolute inset-x-4 top-1/2 border-t border-dashed border-gray-300" />
            <div className="absolute inset-y-4 left-1/2 border-l border-dashed border-gray-300" />
            
            {/* Axis Labels */}
            <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-bold text-gray-500 uppercase tracking-widest">High Quality / Organic</span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-bold text-gray-500 uppercase tracking-widest">Commodity / Mass</span>
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-bold text-gray-500 -rotate-90">Low Price</span>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-bold text-gray-500 rotate-90">Premium Price</span>

            {/* Competitor Plot Points */}
            <div className="absolute top-1/4 right-1/4 bg-blue-100 border border-blue-400 text-blue-900 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              FarmFresh
            </div>
            <div className="absolute top-1/3 right-1/3 bg-purple-100 border border-purple-400 text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              Nature&apos;s Harvest
            </div>
            <div className="absolute bottom-1/4 left-1/4 bg-gray-200 border border-gray-400 text-gray-800 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              Kissan
            </div>

            {/* Our Planned Venture Wedge */}
            <div className="absolute top-[28%] left-[45%] bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-lg border-2 border-white ring-2 ring-emerald-400 animate-pulse">
              ★ {idea?.name || "Our Venture"} (Target Wedge)
            </div>
          </div>
        </div>

        {/* Whitespace Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-900 text-sm font-headline mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600">lightbulb</span>
              Identified Whitespace Opportunities
            </h3>
            <div className="space-y-3 text-xs text-gray-700">
              <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200">
                <span className="font-bold text-emerald-900 text-xs font-headline block mb-0.5">
                  1. The Clean Mid-Price Gap (₹160 – ₹190)
                </span>
                <p className="text-emerald-800 leading-relaxed text-[11px]">
                  Mass brands are under ₹120 but loaded with high-fructose syrup. Artisanal brands charge ₹240+. No brand owns the clean 100% organic sweet spot at ₹175.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-200">
                <span className="font-bold text-blue-900 text-xs font-headline block mb-0.5">
                  2. Regional Indian Culinary Flavors
                </span>
                <p className="text-blue-800 leading-relaxed text-[11px]">
                  Competitors produce westernized Italian sauces. Blends featuring Kashmiri chilli, desi garlic, and roasted cumin have zero organized competition.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-purple-50/60 border border-purple-200">
                <span className="font-bold text-purple-900 text-xs font-headline block mb-0.5">
                  3. Quick-Commerce Pouch Packaging
                </span>
                <p className="text-purple-800 leading-relaxed text-[11px]">
                  Heavy glass jars result in high shipping breakage. Lightweight recyclable spout pouches optimize 10-minute delivery unit economics.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Competitive Defense Score:</span>
            <span className="font-bold text-emerald-700">78/100 (Defensible)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
