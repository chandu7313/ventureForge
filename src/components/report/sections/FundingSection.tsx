"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface FundingSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function FundingSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: FundingSectionProps) {
  const [selectedSlide, setSelectedSlide] = useState(0);
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const slides = [
    {
      number: "01",
      title: "The Problem & Market Pain",
      hook: "Commercial sauces are 35% sugar, loaded with sodium benzoate, and masquerading as authentic Italian recipes.",
      bullets: [
        "Consumers in Tier-1 cities are rejecting ultra-processed condiments.",
        "Chefs and pizzerias struggle with seasonal fresh tomato price volatility (ranging from ₹20/kg to ₹140/kg).",
        "Legacy FMCG cannot easily reformulate without cannibalizing massive high-margin mass products.",
      ],
      metric: "72% of urban consumers actively seek zero-sugar clean-label condiments",
    },
    {
      number: "02",
      title: "The Solution: Artisanal Organic Purity",
      hook: "Vine-ripened organic tomatoes, extra virgin olive oil, and herbs slow-cooked to perfection with 0g added sugar.",
      bullets: [
        "100% Certified Organic (NPOP / Jaivik Bharat) direct from farmer cooperatives.",
        "Proprietary low-temperature kettle simmering preserves authentic Italian aroma and natural Brix sweetness.",
        "Ambient 12-month glass jar shelf life achieved entirely through thermal vacuum canning without chemicals.",
      ],
      metric: "Zero artificial preservatives • 100% clean-label transparency",
    },
    {
      number: "03",
      title: "Market Size & Growth Vectors",
      hook: "A $12.4B global condiments market with Indian organic food processing growing at 22% CAGR.",
      bullets: [
        "TAM: $12.4 Billion global market; Indian gourmet sauces TAM at ₹2,800 Cr.",
        "SAM: ₹850 Cr serviceable addressable market across Tier-1 urban households and quick-commerce.",
        "SOM: ₹1.2 Cr Year 1 target capturing 1.4% of urban online condiment orders.",
      ],
      metric: "+8.2% global CAGR • Quick Commerce sauce basket size growing at 45% YoY",
    },
    {
      number: "04",
      title: "Product Lineup & Packaging Innovation",
      hook: "Three distinct hero SKUs engineered for retail kitchens and commercial food service.",
      bullets: [
        "Classic Marinara (350g Glass Jar, MSRP ₹249)",
        "Spicy Arrabbiata with Sun-Dried Red Chilies (350g Glass Jar, MSRP ₹269)",
        "HoReCa Culinary Pouch (5kg Aseptic Bag-in-Box, Wholesale ₹1,850)",
      ],
      metric: "60.6% gross margin at scale • 100% recyclable plastic-free consumer packaging",
    },
    {
      number: "05",
      title: "Traction & Early Market Signals",
      hook: "Strong pilot validation across Quick Commerce dark stores and boutique restaurants.",
      bullets: [
        "Letter of Intent signed with 15 artisanal pizzerias across Bengaluru.",
        "Listing agreements finalized with 40 Blinkit & Zepto dark-store hubs.",
        "4.8/5.0 star sensory evaluation rating across 120 blind taste testers.",
      ],
      metric: "42% projected 60-day repeat order cohort based on consumer panel trials",
    },
    {
      number: "06",
      title: "Business Model & Unit Economics",
      hook: "High gross margin profile with non-linear margin expansion above 5,000 units/mo.",
      bullets: [
        "Unit Cost: ₹98 (Raw materials ₹42, packaging ₹24, processing ₹18, freight ₹14).",
        "Wholesale / Distributor Realization: ₹175 per jar.",
        "Net Contribution Margin: ₹45 (18.1%) after all marketing and distributor margins.",
      ],
      metric: "Break-even achieved at month 11 on 8,500 monthly units run-rate",
    },
    {
      number: "07",
      title: "Go-To-Market Multi-Channel Funnel",
      hook: "Omnichannel trial velocity via Quick Commerce combined with sticky B2B cash flows.",
      bullets: [
        "40% Quick Commerce: Instant 10-minute delivery in Bengaluru & Mumbai.",
        "25% Modern Trade: High visibility in Nature's Basket and Foodhall.",
        "20% D2C Pantry Club: Monthly subscription box with high retention.",
        "15% HoReCa Wholesale: High-volume weekly restaurant supply.",
      ],
      metric: "Blended CAC of ₹165 with 4.2x LTV:CAC multiple",
    },
    {
      number: "08",
      title: "Competitive Moat & Defensibility",
      hook: "Long-term exclusive farmer contracts, proprietary slow-simmer SOPs, and trusted clean-label IP.",
      bullets: [
        "Exclusive forward-purchase contracts with organic farmer federations.",
        "NPOP / FSSAI Jaivik Bharat regulatory certifications creating high barriers to entry.",
        "High switching costs in commercial HoReCa kitchens dependent on our standardized Brix/pH recipe.",
      ],
      metric: "82/100 Competitive Advantage Score",
    },
    {
      number: "09",
      title: "Leadership Team & Advisory Board",
      hook: "Cross-functional domain expertise combining culinary mastery with FMCG distribution.",
      bullets: [
        "Co-Founder & CEO: Ex-FMCG Brand Director with 10 years experience scaling food brands.",
        "Co-Founder & COO: Food technologist and supply chain operations lead with deep processing plant expertise.",
        "Advisors: Former VP of Supply Chain at Britannia & Michelin-trained Italian Executive Chef.",
      ],
      metric: "100% complementary skill distribution with 10% unallocated ESOP pool",
    },
    {
      number: "10",
      title: "The Ask & Use of Funds",
      hook: "Seeking ₹65 Lakhs ($78,000) Seed Capital for pilot plant setup and 18-month runway.",
      bullets: [
        "40% (₹26L): Commercial processing equipment & cleanroom facility setup.",
        "25% (₹16.25L): Working capital & seasonal organic tomato inventory buffer.",
        "20% (₹13L): Quick commerce launch campaigns & performance marketing.",
        "10% (₹6.5L): FSSAI Central & NPOP organic licensing & lab clearances.",
        "5% (₹3.25L): Contingency cash reserve.",
      ],
      metric: "Targeting ₹1.2 Cr Year 1 ARR with 18-month cash runway",
    },
  ];

  const currentSlide = slides[selectedSlide] || slides[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="savings"
        title="Funding Requirements & Investor Pitch Deck"
        subtitle="Seed capital ask, deployment breakdown, investor readiness score, and complete 10-slide pitch deck blueprint"
        sectionId="funding"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Seed Funding Ask"
          value={isFood ? "₹65 Lakhs" : "$250,000"}
          subtext="Equity Seed Round"
          badge="Target Ask"
          badgeColor="green"
          icon="monetization_on"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Equity Dilution"
          value="12% - 15%"
          subtext="Target Post-Money Val: ₹4.8Cr"
          icon="pie_chart"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Investor Readiness"
          value="88 / 100"
          subtext="High Commercial Viability"
          badge="High Score"
          badgeColor="green"
          icon="verified"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Runway Duration"
          value="18 Months"
          subtext="Cash flow positive at Month 11"
          icon="timer"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Govt Subsidies Available"
          value="₹15L - ₹35L"
          subtext="PMFME 35% Capital Grant"
          icon="account_balance"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Capital Deployment Waterfall ─────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">pie_chart</span>
          Capital Deployment & Use of Funds (₹65 Lakhs)
        </h4>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden flex">
          <div className="bg-emerald-600 h-full w-[40%]" title="40% Equipment & Facility" />
          <div className="bg-blue-600 h-full w-[25%]" title="25% Working Capital" />
          <div className="bg-teal-500 h-full w-[20%]" title="20% Marketing & Q-Com" />
          <div className="bg-amber-500 h-full w-[10%]" title="10% Regulatory & Lab" />
          <div className="bg-purple-500 h-full w-[5%]" title="5% Contingency" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs pt-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-600 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">40% Equipment (₹26L)</span>
              <span className="text-[10px] text-gray-500">Boilers, fillers, cleanroom</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-600 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">25% Inventory (₹16.25L)</span>
              <span className="text-[10px] text-gray-500">Tomatoes, glass jars, oil</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal-500 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">20% Growth (₹13L)</span>
              <span className="text-[10px] text-gray-500">Q-Commerce ads, sampling</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">10% Licenses (₹6.5L)</span>
              <span className="text-[10px] text-gray-500">FSSAI Central, NPOP audit</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-500 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">5% Reserve (₹3.25L)</span>
              <span className="text-[10px] text-gray-500">Emergency buffer fund</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 10-Slide Interactive Pitch Deck Blueprint ────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600 text-base">slideshow</span>
              10-Slide Investor Presentation Blueprint
            </h4>
            <p className="text-xs text-gray-500">Select slides to review messaging, proof points, and visual guidelines</p>
          </div>
          <span className="font-mono text-xs text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            Slide {selectedSlide + 1} of 10
          </span>
        </div>

        {/* Slide Carousel Thumbnails */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedSlide(idx)}
              className={`p-2.5 rounded-lg border text-left flex-shrink-0 w-36 transition-all ${
                selectedSlide === idx
                  ? "border-emerald-700 bg-emerald-900 text-white shadow-sm"
                  : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span className={`text-[10px] font-mono block ${selectedSlide === idx ? "text-emerald-300" : "text-gray-400"}`}>
                SLIDE {s.number}
              </span>
              <span className="text-xs font-bold font-headline block truncate mt-0.5">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Slide Detail Card */}
        <div className="p-6 rounded-xl border border-emerald-200 bg-emerald-50/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-100">
            <div>
              <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-wider">
                Slide {currentSlide.number} Blueprint
              </span>
              <h3 className="text-xl font-extrabold text-gray-900 font-headline mt-0.5">
                {currentSlide.title}
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full self-start sm:self-auto">
              {currentSlide.metric}
            </span>
          </div>

          <div className="p-3.5 bg-white rounded-lg border border-emerald-200 text-gray-900 font-medium text-sm italic">
            “{currentSlide.hook}”
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
              Core Slide Proof Points & Talking Bullets:
            </span>
            <ul className="space-y-2 text-xs text-gray-700">
              {currentSlide.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-gray-150 shadow-2xs">
                  <span className="material-symbols-outlined text-emerald-600 text-base mt-0.5">check_circle</span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Venture Capital & Grant Program Sources"
        sources={[
          { title: "Startup India Seed Fund Scheme (SISFS) Official Guidelines", year: "2024", url: "https://startupindia.gov.in" },
          { title: "MoFPI PMFME Scheme 35% Credit-Linked Capital Subsidy Portal", year: "2024", url: "https://pmfme.mofpi.gov.in" },
          { title: "Sequoia India / Peak XV Seed Stage Benchmarks", year: "2024" },
        ]}
      />
    </div>
  );
}
