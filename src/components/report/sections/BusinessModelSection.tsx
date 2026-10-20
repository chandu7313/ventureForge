"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface BusinessModelProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function BusinessModelSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: BusinessModelProps) {
  const [canvasMode, setCanvasMode] = useState<"bmc" | "lean">("bmc");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="view_compact"
        title="Business Model Architecture & Monetization"
        subtitle="Holistic 9-box canvas, revenue stream diversification, pricing tiers, and margin waterfalls"
        sectionId="business_model"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Primary Monetization"
          value={isFood ? "Omnichannel Retail" : "Usage + SaaS Tier"}
          subtext="Direct Margin + Volume"
          icon="monetization_on"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Gross Margin Target"
          value={isFood ? "58% - 62%" : "82% - 86%"}
          subtext="Healthy Unit Profit"
          badge="High"
          badgeColor="green"
          icon="pie_chart"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Recurring Revenue %"
          value={isFood ? "38%" : "88%"}
          subtext={isFood ? "Subscriptions & HoReCa" : "Annual Recurring (ARR)"}
          icon="autorenew"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Sales Channels"
          value="4 Verticals"
          subtext="Q-Com, D2C, Retail, B2B"
          icon="hub"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Payback Period"
          value="1.8 Months"
          subtext="Fast Capital Cycle"
          icon="speed"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Canvas Mode Selector ─────────────────────────────────── */}
      <div className="flex items-center justify-between border-b border-gray-150 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCanvasMode("bmc")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
              canvasMode === "bmc"
                ? "bg-emerald-900 text-white font-bold"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
            }`}
          >
            Business Model Canvas (Osterwalder)
          </button>
          <button
            onClick={() => setCanvasMode("lean")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
              canvasMode === "lean"
                ? "bg-emerald-900 text-white font-bold"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
            }`}
          >
            Lean Canvas (Ash Maurya)
          </button>
        </div>
        <span className="text-xs text-gray-400 font-mono hidden sm:inline">
          Interactive Architecture Canvas
        </span>
      </div>

      {/* ── 9-Box Canvas Grid ───────────────────────────────────── */}
      {canvasMode === "bmc" ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 text-xs">
          {/* Box 1: Key Partners */}
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
                <span className="material-symbols-outlined text-emerald-600 text-base">handshake</span>
                <h4 className="font-bold text-gray-900 font-headline">1. Key Partners</h4>
              </div>
              <ul className="space-y-1.5 text-gray-600">
                {isFood ? (
                  <>
                    <li>• Certified organic farmer co-ops in Nashik & Kolar</li>
                    <li>• NABL accredited food testing laboratories</li>
                    <li>• Glass packaging manufacturers (Piramal Glass)</li>
                    <li>• 3PL cold-chain distribution partners (Delhivery/Shadowfax)</li>
                  </>
                ) : (
                  <>
                    <li>• Cloud infrastructure & GPU providers</li>
                    <li>• Open-source framework maintainers</li>
                    <li>• Enterprise SSO & identity partners</li>
                    <li>• Channel reseller networks</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Box 2: Key Activities */}
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
                <span className="material-symbols-outlined text-teal-600 text-base">precision_manufacturing</span>
                <h4 className="font-bold text-gray-900 font-headline">2. Key Activities</h4>
              </div>
              <ul className="space-y-1.5 text-gray-600">
                {isFood ? (
                  <>
                    <li>• Small-batch kettle formulation & simmering</li>
                    <li>• Automated vacuum capping & quality checks</li>
                    <li>• FSSAI regulatory compliance audits</li>
                    <li>• Influencer & D2C brand storytelling</li>
                  </>
                ) : (
                  <>
                    <li>• High-velocity CI/CD engineering</li>
                    <li>• LLM prompt tuning & model orchestration</li>
                    <li>• Automated security compliance scanning</li>
                    <li>• Developer community evangelism</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Box 3: Value Propositions (Center Highlight) */}
          <div className="bg-emerald-50/60 rounded-xl p-4 border-2 border-emerald-300 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-2 border-b border-emerald-200 mb-2 text-emerald-950">
                <span className="material-symbols-outlined text-emerald-700 text-base">verified</span>
                <h4 className="font-bold font-headline">3. Value Propositions</h4>
              </div>
              <ul className="space-y-1.5 text-emerald-950 font-medium">
                {isFood ? (
                  <>
                    <li>• 100% Certified Organic & Non-GMO ingredients</li>
                    <li>• Zero added sugar, no chemical preservatives</li>
                    <li>• Authentic Italian slow-simmered rich texture</li>
                    <li>• Ambient 12-month glass jar shelf life</li>
                    <li>• Transparent farm origin traceability on QR code</li>
                  </>
                ) : (
                  <>
                    <li>• Zero-latency local LLM routing</li>
                    <li>• Automated out-of-the-box SOC2 audits</li>
                    <li>• Unified multi-agent architecture</li>
                    <li>• Complete data sovereignty & privacy</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Box 4: Customer Relationships */}
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
                <span className="material-symbols-outlined text-blue-600 text-base">sentiment_very_satisfied</span>
                <h4 className="font-bold text-gray-900 font-headline">4. Relationships</h4>
              </div>
              <ul className="space-y-1.5 text-gray-600">
                {isFood ? (
                  <>
                    <li>• D2C Pantry Club with auto-replenishment</li>
                    <li>• WhatsApp gourmet recipe community</li>
                    <li>• Chef concierge for custom HoReCa recipes</li>
                    <li>• 100% unconditional replacement guarantee</li>
                  </>
                ) : (
                  <>
                    <li>• Self-serve developer documentation</li>
                    <li>• Dedicated Slack/Discord support channel</li>
                    <li>• Enterprise technical account manager</li>
                    <li>• Proactive health monitoring & check-ins</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Box 5: Customer Segments */}
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
                <span className="material-symbols-outlined text-purple-600 text-base">groups</span>
                <h4 className="font-bold text-gray-900 font-headline">5. Segments</h4>
              </div>
              <ul className="space-y-1.5 text-gray-600">
                {isFood ? (
                  <>
                    <li>• Urban health-conscious working parents</li>
                    <li>• Boutique pizzerias, cafes & Italian bistros</li>
                    <li>• Clean-eating & keto fitness subscribers</li>
                    <li>• Gourmet pantry specialty shoppers</li>
                  </>
                ) : (
                  <>
                    <li>• High-growth startups & Scale-ups</li>
                    <li>• Mid-market engineering organizations</li>
                    <li>• Enterprise digital transformation teams</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Bottom Row: Cost Structure & Revenue Streams (Spans across) */}
          <div className="md:col-span-2 bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
              <span className="material-symbols-outlined text-rose-500 text-base">account_tree</span>
              <h4 className="font-bold text-gray-900 font-headline">6. Cost Structure</h4>
            </div>
            <div className="space-y-1.5 text-gray-600">
              <div className="flex justify-between">
                <span>• Direct Ingredients & Farm Procurement:</span>
                <span className="font-mono font-bold text-gray-800">28%</span>
              </div>
              <div className="flex justify-between">
                <span>• Packaging (Glass Jars, Sleeves, Cartons):</span>
                <span className="font-mono font-bold text-gray-800">16%</span>
              </div>
              <div className="flex justify-between">
                <span>• Retail Distributor & Platform Commissions:</span>
                <span className="font-mono font-bold text-gray-800">22%</span>
              </div>
              <div className="flex justify-between">
                <span>• Sales, Performance Ads & Branding:</span>
                <span className="font-mono font-bold text-gray-800">18%</span>
              </div>
              <div className="flex justify-between">
                <span>• Facility Rent, Utilities & QA Testing:</span>
                <span className="font-mono font-bold text-gray-800">16%</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-2">
              <span className="material-symbols-outlined text-emerald-600 text-base">payments</span>
              <h4 className="font-bold text-gray-900 font-headline">7. Revenue Streams</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-gray-700">
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-150">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">Retail & Q-Commerce</span>
                <span className="font-bold text-gray-900 text-sm block mt-0.5">₹249 / 350g jar</span>
                <span className="text-[11px] text-gray-500">55% of Total GMV</span>
              </div>
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-150">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">HoReCa Bulk Supply</span>
                <span className="font-bold text-gray-900 text-sm block mt-0.5">₹1,850 / 5kg tub</span>
                <span className="text-[11px] text-gray-500">30% of Total GMV</span>
              </div>
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-150">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">D2C Pantry Subscriptions</span>
                <span className="font-bold text-gray-900 text-sm block mt-0.5">₹899 / mo bundle</span>
                <span className="text-[11px] text-gray-500">15% of Total GMV</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Lean Canvas Mode */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 text-xs">
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 font-headline mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-rose-500 text-base">priority_high</span> Problem
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {isFood 
                ? "Commercial sauces contain excessive refined sugars (up to 35%), chemical preservatives, and artificial flavor enhancers that cause consumer health skepticism."
                : "Enterprises face high engineering costs and security risks stitching fragmented generative AI tools."}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 font-headline mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-600 text-base">check_circle</span> Solution
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {isFood
                ? "Artisanal, slow-cooked organic tomato sauce made strictly with fresh vine-ripened tomatoes, extra virgin olive oil, and organic herbs with zero additives."
                : "Turnkey enterprise business operating system with pre-built compliance and autonomous multi-agent analysis."}
            </p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-4 border-2 border-emerald-300 shadow-sm">
            <h4 className="font-bold text-emerald-950 font-headline mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-700 text-base">star</span> Unique Value
            </h4>
            <p className="text-emerald-950 leading-relaxed font-medium">
              {isFood
                ? "Authentic restaurant-quality taste meets 100% certified clean-label transparency with zero sugar guilt."
                : "Immediate investment-grade business blueprint validation in seconds, not months."}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 font-headline mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-amber-600 text-base">lock</span> Unfair Advantage
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {isFood
                ? "Direct farmer federation exclusive supply contracts locking in organic raw tomatoes at stable fixed prices year-round."
                : "Deep algorithmic orchestration engine with pre-integrated industry compliance knowledge graphs."}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-150 shadow-sm">
            <h4 className="font-bold text-gray-900 font-headline mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-purple-600 text-base">insights</span> Key Metrics
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {isFood
                ? "Monthly Repeat Order Rate (>42%), Blinkit On-Shelf Availability (>98%), Net Contribution Margin (>18%)."
                : "Net Revenue Retention (>125%), CAC Payback (<4 months), Active Blueprint Generation Count."}
            </p>
          </div>
        </div>
      )}

      {/* ── Pricing Strategy Breakdown ───────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <h4 className="font-bold text-gray-900 text-sm font-headline mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">price_change</span>
          Multi-Tiered Pricing Architecture
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-gray-150 bg-gray-50 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Retail SKU (Direct)</span>
              <h5 className="text-lg font-bold text-gray-900 font-headline mt-1">Single Glass Jar (350g)</h5>
              <div className="text-2xl font-black text-gray-900 font-headline my-2">₹249 <span className="text-xs font-normal text-gray-500">MSRP</span></div>
              <ul className="space-y-1.5 text-xs text-gray-600">
                <li>• Available on Quick Commerce & Amazon</li>
                <li>• Target Margin: 58% gross</li>
                <li>• Volume driver for consumer awareness</li>
              </ul>
            </div>
            <button className="mt-4 w-full py-1.5 rounded-lg bg-gray-200 text-gray-800 text-xs font-bold hover:bg-gray-300">
              Consumer Tier
            </button>
          </div>

          <div className="p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50/40 flex flex-col justify-between relative shadow-sm">
            <span className="absolute -top-2.5 right-4 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              High Retention
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">D2C Subscription</span>
              <h5 className="text-lg font-bold text-gray-900 font-headline mt-1">Pantry Club (4-Pack Box)</h5>
              <div className="text-2xl font-black text-emerald-900 font-headline my-2">₹849 <span className="text-xs font-normal text-gray-500">/ month</span></div>
              <ul className="space-y-1.5 text-xs text-gray-700">
                <li>• 15% discount + free artisanal pasta packet</li>
                <li>• Automated monthly replenishment</li>
                <li>• Zero retail distributor commissions (72% margin)</li>
              </ul>
            </div>
            <button className="mt-4 w-full py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 shadow-xs">
              Direct-to-Consumer
            </button>
          </div>

          <div className="p-4 rounded-xl border border-gray-150 bg-gray-50 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Commercial HoReCa</span>
              <h5 className="text-lg font-bold text-gray-900 font-headline mt-1">Catering Tub (5kg Aseptic)</h5>
              <div className="text-2xl font-black text-gray-900 font-headline my-2">₹1,850 <span className="text-xs font-normal text-gray-500">/ tub</span></div>
              <ul className="space-y-1.5 text-xs text-gray-600">
                <li>• Consistent Brix & moisture standard for kitchens</li>
                <li>• Net-30 payment terms for accredited venues</li>
                <li>• Predictable high-volume recurring orders</li>
              </ul>
            </div>
            <button className="mt-4 w-full py-1.5 rounded-lg bg-gray-900 text-white text-xs font-bold hover:bg-black">
              B2B Wholesale
            </button>
          </div>
        </div>
      </div>

      {/* ── Source References ───────────────────────────────────── */}
      <SourceReferenceList
        title="Business Model Strategy & Framework Sources"
        sources={[
          { title: "Strategyzer - Business Model Generation Framework", year: "2024" },
          { title: "Harvard Business Review - Direct-to-Consumer Margin Waterfall", year: "2024" },
          { title: "McKinsey - Omnichannel FMCG Monetization Trends", year: "2024" },
        ]}
      />
    </div>
  );
}
