"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface GtmSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function GtmSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: GtmSectionProps) {
  const [activeTab, setActiveTab] = useState<"channels" | "roadmap" | "campaigns">("channels");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const channels = [
    {
      name: isFood ? "Quick Commerce (Blinkit, Zepto, Instamart)" : "Developer-Led Viral / GitHub & Product Hunt",
      share: "40%",
      cac: isFood ? "₹140 / customer" : "$45 / signup",
      conversion: "8.6%",
      volume: isFood ? "18,000 units / mo" : "1,200 teams",
      role: "High-velocity trial generation & instant consumption",
      badgeColor: "green" as const,
    },
    {
      name: isFood ? "Specialty Gourmet Retail (Nature's Basket, Foodhall)" : "Content Hub, Technical SEO & Benchmarks",
      share: "25%",
      cac: isFood ? "₹290 / customer" : "$110 / qualified lead",
      conversion: "14.2%",
      volume: isFood ? "9,500 units / mo" : "600 teams",
      role: "Brand prestige, physical touchpoint, premium perception",
      badgeColor: "blue" as const,
    },
    {
      name: isFood ? "D2C Brand Website & Subscriptions" : "Self-Serve Free Tier to Paid In-App Upgrade",
      share: "20%",
      cac: isFood ? "₹180 / customer" : "$85 / conversion",
      conversion: "3.9%",
      volume: isFood ? "7,200 units / mo" : "450 teams",
      role: "High margin, zero distributor fee, 1st-party customer data",
      badgeColor: "teal" as const,
    },
    {
      name: isFood ? "B2B HoReCa & Boutique Italian Pizzerias" : "Outbound SDR & Account-Based Marketing (ABM)",
      share: "15%",
      cac: isFood ? "₹2,200 / account" : "$1,600 / contract",
      conversion: "24.0%",
      volume: isFood ? "6,500 kg bulk / mo" : "35 enterprises",
      role: "Predictable, high-volume baseline cash flow on net-30 terms",
      badgeColor: "amber" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="campaign"
        title="Go-To-Market Strategy & Channel Playbook"
        subtitle="Multi-channel customer acquisition matrix, conversion benchmarks, launch campaigns, and 30/60/90-day execution roadmap"
        sectionId="gtm"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Target Blended CAC"
          value={isFood ? "₹165" : "$95"}
          subtext="Healthy Payback"
          badge="Optimal"
          badgeColor="green"
          icon="attach_money"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Year 1 Marketing"
          value={isFood ? "₹24.0 Lakhs" : "$110,000"}
          subtext="20% of Gross Revenue"
          icon="campaign"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Top Conversion Channel"
          value={isFood ? "Quick Commerce" : "Product-Led"}
          subtext="8.6% Conversion Rate"
          icon="storefront"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="LTV : CAC Target"
          value="4.2x"
          subtext="35% Repeat at 60 Days"
          badge="Healthy"
          badgeColor="green"
          icon="trending_up"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Launch Velocity"
          value="30 / 60 / 90 Days"
          subtext="Sprint-Based Milestones"
          icon="rocket_launch"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Tab Switcher ────────────────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
        <button
          onClick={() => setActiveTab("channels")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "channels" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          Acquisition Channels Matrix
        </button>
        <button
          onClick={() => setActiveTab("roadmap")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "roadmap" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          30 / 60 / 90-Day Execution Roadmap
        </button>
        <button
          onClick={() => setActiveTab("campaigns")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "campaigns" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          Launch Campaign Blueprints
        </button>
      </div>

      {/* ── Tab 1: Channels Matrix ──────────────────────────────── */}
      {activeTab === "channels" && (
        <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
          <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">hub</span>
            Multi-Channel Acquisition Economics
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {channels.map((ch, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-150 bg-gray-50/50 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <h5 className="font-bold text-gray-900 text-sm font-headline">{ch.name}</h5>
                  <span className="font-mono font-bold text-emerald-700 text-xs">{ch.share} Volume</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{ch.role}</p>

                <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px]">
                  <div className="bg-white p-2 rounded border border-gray-150 text-center">
                    <span className="text-gray-400 block text-[9px]">TARGET CAC</span>
                    <span className="font-bold text-gray-900">{ch.cac}</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-150 text-center">
                    <span className="text-gray-400 block text-[9px]">CONVERSION</span>
                    <span className="font-bold text-emerald-700">{ch.conversion}</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-gray-150 text-center">
                    <span className="text-gray-400 block text-[9px]">EST. RUN-RATE</span>
                    <span className="font-bold text-gray-900">{ch.volume}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Tab 2: 30 / 60 / 90 Roadmap ─────────────────────────── */}
      {activeTab === "roadmap" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Days 1-30 */}
          <div className="bg-white rounded-xl p-5 border-2 border-emerald-500 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
                <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider">Days 1 - 30</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">Pilot Sprints</span>
              </div>
              <h4 className="font-bold text-gray-900 font-headline text-base">Pilot Soft-Launch & Dark Store Seeding</h4>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-start gap-1.5"><span className="text-emerald-600 font-bold">✓</span> Onboard 40 Blinkit/Zepto pods in Bengaluru Tier-1 areas.</li>
                <li className="flex items-start gap-1.5"><span className="text-emerald-600 font-bold">✓</span> Send 150 VIP sampling jars to culinary & family Instagram micro-creators.</li>
                <li className="flex items-start gap-1.5"><span className="text-emerald-600 font-bold">✓</span> Establish real-time stock replenishment alerts to prevent stock-outs.</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-mono text-gray-500">
              Target Milestone: <strong>3,500 jars sold • ₹8.7L Revenue</strong>
            </div>
          </div>

          {/* Days 31-60 */}
          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <span className="text-xs font-mono font-bold text-blue-800 uppercase tracking-wider">Days 31 - 60</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">Scale Sprints</span>
              </div>
              <h4 className="font-bold text-gray-900 font-headline text-base">Modern Retail & Performance Ads</h4>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-start gap-1.5"><span className="text-blue-600 font-bold">✓</span> Place product in 25 Nature's Basket & Foodhall gourmet stores.</li>
                <li className="flex items-start gap-1.5"><span className="text-blue-600 font-bold">✓</span> Launch Meta & Google Search high-intent ad campaigns (ROAS target 3.2x).</li>
                <li className="flex items-start gap-1.5"><span className="text-blue-600 font-bold">✓</span> Initiate live weekend pasta tasting pop-ups at flagship retail locations.</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-mono text-gray-500">
              Target Milestone: <strong>9,000 jars sold • ₹22.4L Revenue</strong>
            </div>
          </div>

          {/* Days 61-90 */}
          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <span className="text-xs font-mono font-bold text-purple-800 uppercase tracking-wider">Days 61 - 90</span>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">Retention</span>
              </div>
              <h4 className="font-bold text-gray-900 font-headline text-base">HoReCa Bulk Supply & Subscriptions</h4>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-start gap-1.5"><span className="text-purple-600 font-bold">✓</span> Sign annual supply agreements with 15 artisanal pizzerias & Italian cafes.</li>
                <li className="flex items-start gap-1.5"><span className="text-purple-600 font-bold">✓</span> Roll out D2C Pantry Club subscription box with 15% discount incentive.</li>
                <li className="flex items-start gap-1.5"><span className="text-purple-600 font-bold">✓</span> Finalize GCC export clearance documentation with APEDA.</li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-mono text-gray-500">
              Target Milestone: <strong>16,000 jars + 2.5T HoReCa • ₹42L Revenue</strong>
            </div>
          </div>
        </div>
      )}

      {/* ── Tab 3: Launch Campaigns ─────────────────────────────── */}
      {activeTab === "campaigns" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-base">qr_code_scanner</span>
              Campaign 1: Viral Transparency
            </div>
            <h5 className="font-bold text-gray-900 text-base font-headline">“Read The Label” Challenge</h5>
            <p className="text-xs text-gray-600 leading-relaxed">
              Side-by-side video demonstrations comparing legacy commercial sauce ingredient lists (sugar, gums, chemical preservatives) against our pure 100% organic farm tomatoes.
            </p>
            <div className="text-[11px] text-gray-500 font-mono pt-2 border-t border-gray-100">
              Channel: Instagram Reels & TikTok • Expected Reach: 1.5M views
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-base">restaurant</span>
              Campaign 2: Chef Endorsements
            </div>
            <h5 className="font-bold text-gray-900 text-base font-headline">Artisanal Masterclass Series</h5>
            <p className="text-xs text-gray-600 leading-relaxed">
              Collaborate with renowned Italian master chefs across Bengaluru and Mumbai showing how to make 10-minute weeknight gourmet dinners with zero cooking effort.
            </p>
            <div className="text-[11px] text-gray-500 font-mono pt-2 border-t border-gray-100">
              Channel: YouTube & In-store Demos • Expected CAC: ₹130
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-purple-800 font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-base">card_giftcard</span>
              Campaign 3: Cross-Promotional Box
            </div>
            <h5 className="font-bold text-gray-900 text-base font-headline">The Italian Supper Starter Kit</h5>
            <p className="text-xs text-gray-600 leading-relaxed">
              Co-branded bundle featuring our organic tomato sauce, premium durum wheat artisanal pasta, and extra virgin olive oil in a gift-ready sustainable cardboard box.
            </p>
            <div className="text-[11px] text-gray-500 font-mono pt-2 border-t border-gray-100">
              Channel: D2C & Amazon • Avg Order Value: ₹799
            </div>
          </div>
        </div>
      )}

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Go-To-Market & Growth Benchmarks"
        sources={[
          { title: "Bain & Company - FMCG Digital Quick-Commerce Playbook", year: "2024" },
          { title: "Meta - E-Commerce ROAS & Performance Marketing Benchmarks", year: "2024" },
        ]}
      />
    </div>
  );
}
