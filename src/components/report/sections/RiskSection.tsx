"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface RiskSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function RiskSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: RiskSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const risks = [
    {
      id: "R1",
      title: isFood ? "Raw Tomato Price Surge & Harvest Shortfall" : "Cloud API Provider Latency & Price Hike",
      category: isFood ? "Supply Chain" : "Infrastructure",
      likelihood: "Likely",
      severity: "Major",
      preScore: 16,
      postScore: 6,
      mitigation: isFood
        ? "Form multi-region forward-purchase contracts with organic farmer federations across Maharashtra & Karnataka; maintain 60-day aseptic tomato paste reserve."
        : "Deploy intelligent multi-provider routing with local Ollama fallback when upstream LLMs degrade.",
      contingency: isFood
        ? "Temporarily adjust batch formulation to blend sun-dried tomato concentrate while preserving Brix standard."
        : "Automated failover to secondary quantized model hosted on private cluster.",
      owner: "Head of Procurement",
      review: "Monthly",
    },
    {
      id: "R2",
      title: isFood ? "Glass Bottle Breakage in E-Commerce Logistics" : "Data Leak or Prompt Injection Vulnerability",
      category: isFood ? "Logistics" : "Security",
      likelihood: "Possible",
      severity: "Moderate",
      preScore: 12,
      postScore: 4,
      mitigation: isFood
        ? "Implement custom air-column inflatable sleeve packaging and certified 1.2m drop-test cardboard shipping boxes."
        : "Enforce strict input sanitization, automated LLM guardrails, and isolated sandbox execution environments.",
      contingency: isFood
        ? "Instant photo-refund API integration with instant customer credit to preserve NPS."
        : "Immediate token revocation and automated incident quarantine protocol.",
      owner: isFood ? "Operations Lead" : "Chief Security Officer",
      review: "Bi-Weekly",
    },
    {
      id: "R3",
      title: isFood ? "FSSAI Jaivik Bharat Certification Audit Delay" : "Regulatory Compliance & Data Sovereignty Mandates",
      category: "Regulatory",
      likelihood: "Unlikely",
      severity: "Major",
      preScore: 10,
      postScore: 3,
      mitigation: isFood
        ? "Retain accredited food regulatory consultancy; submit NPOP audit dossiers 90 days before commercial production launch."
        : "Architect data layer with regional PostgreSQL sharding to ensure data never leaves host jurisdiction.",
      contingency: isFood
        ? "Launch initial HoReCa test batches under standard FSSAI commercial processing license while organic audit finalizes."
        : "Enable on-premises or VPC air-gapped customer deployment option.",
      owner: "Legal & Regulatory Counsel",
      review: "Quarterly",
    },
    {
      id: "R4",
      title: isFood ? "Incumbent FMCG Brand Launches Discount Organic SKU" : "Open-Source Commodity Model Parity",
      category: "Market",
      likelihood: "Possible",
      severity: "Moderate",
      preScore: 12,
      postScore: 5,
      mitigation: isFood
        ? "Emphasize artisanal small-batch freshness, zero added sugar transparency, and hyper-local farm storytelling that mass FMCG cannot replicate."
        : "Focus on proprietary workflow automation, integrations, and high switching-cost institutional memory.",
      contingency: isFood
        ? "Bundle with gourmet pasta and branded recipe kits to elevate perceived basket value."
        : "Introduce deep domain-specific fine-tuned templates.",
      owner: "Head of Marketing",
      review: "Monthly",
    },
    {
      id: "R5",
      title: isFood ? "Microbial Contamination & Batch Recall Risk" : "Customer Churn Due to Tool Fatigue",
      category: isFood ? "Operational" : "Product",
      likelihood: "Rare",
      severity: "Catastrophic",
      preScore: 15,
      postScore: 2,
      mitigation: isFood
        ? "Automate in-line pH testing (<4.2), continuous thermal pasteurization data logging at 92°C, and NABL certified batch microbiology clearance before dispatch."
        : "Implement weekly proactive customer success check-ins and automated feature adoption prompts.",
      contingency: isFood
        ? "Immediate batch quarantine via ERP barcode trace back; comprehensive product liability insurance coverage up to ₹5 Cr."
        : "Targeted concierge onboarding and personalized workflow audits.",
      owner: isFood ? "Quality Assurance Director" : "VP Customer Success",
      review: "Weekly",
    },
  ];

  const categories = ["ALL", "Supply Chain", "Logistics", "Regulatory", "Market", "Operational", "Infrastructure", "Security", "Product"];
  const filteredRisks = categoryFilter === "ALL" 
    ? risks 
    : risks.filter(r => r.category.toLowerCase() === categoryFilter.toLowerCase());

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="shield"
        title="Risk Intelligence & Mitigation Register"
        subtitle="Comprehensive 5x5 severity-likelihood matrix, risk register, contingency playbooks, and mitigation owners"
        sectionId="risks"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Overall Risk Rating"
          value="Low-Moderate"
          score="Score: 32/100"
          badge="Manageable"
          badgeColor="green"
          icon="health_and_safety"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Critical Severity Risks"
          value="1"
          subtext="Contamination (Controlled)"
          badge="Low Count"
          badgeColor="green"
          icon="warning"
          iconBgColor="bg-rose-50 text-rose-500"
        />
        <KpiCard
          label="Mitigation Coverage"
          value="94%"
          subtext="Standard Protocols in place"
          icon="verified_user"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Post-Mitigation Score"
          value="4.2 / 25"
          subtext="Avg Residual Impact"
          icon="trending_down"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Insurance / Reserve"
          value={isFood ? "₹5 Cr Policy" : "$2M E&O Cover"}
          subtext="Active Liability Shield"
          icon="lock"
          iconBgColor="bg-amber-50 text-amber-600"
        />
      </div>

      {/* ── 5x5 Severity-Likelihood Heatmap Matrix ───────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm font-headline">5x5 Risk Severity vs Likelihood Heatmap</h3>
            <p className="text-xs text-gray-500">Visual mapping of inherent vs residual risk after executing mitigation playbooks</p>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-300" /> Low (1-5)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-100 border border-amber-300" /> Moderate (6-11)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-orange-100 border border-orange-300" /> High (12-16)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-rose-200 border border-rose-400" /> Critical (17-25)</span>
          </div>
        </div>

        {/* Heatmap Grid Layout */}
        <div className="overflow-x-auto">
          <div className="min-w-[640px] grid grid-cols-6 gap-2 text-center text-xs">
            {/* Header row: Impact levels */}
            <div className="p-2 font-bold text-gray-400 text-left text-[11px] self-end">LIKELIHOOD \ IMPACT</div>
            <div className="p-2 font-semibold text-gray-600 font-headline text-[11px]">Insignificant (1)</div>
            <div className="p-2 font-semibold text-gray-600 font-headline text-[11px]">Minor (2)</div>
            <div className="p-2 font-semibold text-gray-600 font-headline text-[11px]">Moderate (3)</div>
            <div className="p-2 font-semibold text-gray-600 font-headline text-[11px]">Major (4)</div>
            <div className="p-2 font-semibold text-gray-600 font-headline text-[11px]">Catastrophic (5)</div>

            {/* Row 5: Almost Certain */}
            <div className="p-2 font-semibold text-gray-700 text-left text-[11px]">Almost Certain (5)</div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">5</div>
            <div className="p-3 rounded-lg bg-orange-50 border border-orange-200 text-orange-800">10</div>
            <div className="p-3 rounded-lg bg-orange-100 border border-orange-300 text-orange-900">15</div>
            <div className="p-3 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 font-bold">20</div>
            <div className="p-3 rounded-lg bg-rose-200 border border-rose-400 text-rose-950 font-bold">25</div>

            {/* Row 4: Likely */}
            <div className="p-2 font-semibold text-gray-700 text-left text-[11px]">Likely (4)</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">4</div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">8</div>
            <div className="p-3 rounded-lg bg-orange-50 border border-orange-200 text-orange-800">12</div>
            <div className="p-3 rounded-lg bg-orange-100 border border-orange-300 text-orange-900 font-bold flex items-center justify-center gap-1">
              <span>16</span>
              <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] flex items-center justify-center font-bold">R1</span>
            </div>
            <div className="p-3 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 font-bold">20</div>

            {/* Row 3: Possible */}
            <div className="p-2 font-semibold text-gray-700 text-left text-[11px]">Possible (3)</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">3</div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">6</div>
            <div className="p-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-bold flex items-center justify-center gap-1">
              <span>9</span>
              <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[10px] flex items-center justify-center font-bold">R2</span>
              <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-[10px] flex items-center justify-center font-bold">R4</span>
            </div>
            <div className="p-3 rounded-lg bg-orange-50 border border-orange-200 text-orange-800">12</div>
            <div className="p-3 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 font-bold">15</div>

            {/* Row 2: Unlikely */}
            <div className="p-2 font-semibold text-gray-700 text-left text-[11px]">Unlikely (2)</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">2</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">4</div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">6</div>
            <div className="p-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-bold flex items-center justify-center gap-1">
              <span>8</span>
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">R3</span>
            </div>
            <div className="p-3 rounded-lg bg-orange-100 border border-orange-300 text-orange-900 font-bold">10</div>

            {/* Row 1: Rare */}
            <div className="p-2 font-semibold text-gray-700 text-left text-[11px]">Rare (1)</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">1</div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">2</div>
            <div className="p-3 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900">3</div>
            <div className="p-3 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900">4</div>
            <div className="p-3 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-bold flex items-center justify-center gap-1">
              <span>5</span>
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">R5</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Categorized Risk Register Table ─────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">format_list_bulleted</span>
            Active Risk Register & Mitigation Playbooks
          </h4>
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {["ALL", "Supply Chain", "Regulatory", "Market", "Operational", "Security"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  categoryFilter.toLowerCase() === cat.toLowerCase()
                    ? "bg-emerald-900 text-white font-bold"
                    : "bg-gray-100 text-gray-600 hover:text-gray-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredRisks.map((r) => (
            <div key={r.id} className="p-4 rounded-xl border border-gray-150 hover:border-gray-300 transition-all bg-gray-50/50 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-md bg-gray-800 text-white font-mono font-bold text-xs flex items-center justify-center">
                    {r.id}
                  </span>
                  <h5 className="font-bold text-gray-900 text-sm font-headline">{r.title}</h5>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                    {r.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-gray-500">Inherent: <strong className="text-rose-600">{r.preScore}/25</strong></span>
                  <span className="text-gray-300">→</span>
                  <span className="text-gray-500">Residual: <strong className="text-emerald-700">{r.postScore}/25</strong></span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-3 rounded-lg border border-gray-150">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                    Primary Mitigation Protocol
                  </span>
                  <p className="text-gray-700 leading-relaxed">{r.mitigation}</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-gray-150">
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block mb-1">
                    Fallback Contingency Plan
                  </span>
                  <p className="text-gray-700 leading-relaxed">{r.contingency}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 pt-1">
                <span>Assigned Owner: <strong className="text-gray-800 font-semibold">{r.owner}</strong></span>
                <span>Audit Cycle: <strong className="text-gray-800 font-semibold">{r.review}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Source References ───────────────────────────────────── */}
      <SourceReferenceList
        title="Risk & Industry Compliance Guidelines"
        sources={[
          { title: isFood ? "FSSAI Hazard Analysis Critical Control Point (HACCP) Manual" : "NIST Cybersecurity Framework 2.0", year: "2024" },
          { title: isFood ? "FICCI Food Safety & Traceability Standards" : "ISO 27001 Risk Management Protocols", year: "2024" },
        ]}
      />
    </div>
  );
}
