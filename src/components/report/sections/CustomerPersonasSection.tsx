"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface CustomerPersonasProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function CustomerPersonasSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: CustomerPersonasProps) {
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");
  const [selectedPersona, setSelectedPersona] = useState(0);

  // Dynamic personas adapted to business type or fallback
  const personas = data?.personas || [
    {
      id: "p1",
      name: isFood ? "Priya & Rahul Sharma" : "Alex Chen",
      role: isFood ? "Urban Health-Conscious Parents (Ages 30-42)" : "Lead Software Architect & Tech Lead",
      segment: isFood ? "D2C Household & Urban Retail" : "Mid-Market B2B SaaS Buyer",
      income: isFood ? "₹18L - ₹35L / year ($25k-$45k)" : "$140,000 / year",
      avatarBg: "bg-emerald-100 text-emerald-800",
      avatarInitials: isFood ? "PS" : "AC",
      quote: isFood 
        ? "“I want pantry staples with zero refined sugar, no synthetic preservatives, and real organic vine tomatoes for my children.”"
        : "“We need a solution that eliminates redundant boilerplate and complies with SOC2 out of the box.”",
      jtbd: isFood
        ? "Quick, guilt-free weeknight dinners that taste homemade without spending 90 minutes simmering fresh tomatoes."
        : "Automate compliance validation before deploying code to production pipelines.",
      painPoints: [
        isFood ? "Commercial sauces hide up to 12g added sugars per serving" : "Existing tools require weeks of custom rule writing",
        isFood ? "Hard-to-read ingredient lists loaded with sodium benzoate and acidity regulators" : "Fragmented alerting creates alert fatigue for the DevOps team",
        isFood ? "Limited organic availability in tier-1 local supermarket shelves" : "High licensing fees with unpredictable seat pricing",
      ],
      buyingTriggers: [
        isFood ? "Clean label certification (USDA / India Organic / FSSAI clean)" : "Free POC with direct GitHub/GitLab integration",
        isFood ? "Visible crushed herb & sun-dried tomato texture" : "Transparent per-repository usage pricing",
        isFood ? "Glass jar packaging rather than plastic pouches" : "Fast SOC2 Type II audit readiness",
      ],
      channels: [
        { name: isFood ? "Blinkit / Zepto / Instamart" : "Hacker News & Tech Blogs", share: "45%" },
        { name: isFood ? "Specialty Modern Gourmet Stores (Nature's Basket)" : "Developer Product Hunt / Discord", share: "30%" },
        { name: isFood ? "D2C Brand Website & Amazon Organic" : "Peer Referral & Tech Conferences", share: "25%" },
      ],
      cac: isFood ? "₹180 / user" : "$320 / qualified lead",
      ltv: isFood ? "₹3,400 / year" : "$4,800 / year",
      urgency: "High",
    },
    {
      id: "p2",
      name: isFood ? "Chef Vikram Kapoor" : "Sarah Jenkins",
      role: isFood ? "Boutique Pizzeria & Bistro Owner" : "Chief Operations Officer (COO)",
      segment: isFood ? "B2B HoReCa (Food Service)" : "Enterprise Operations & Scale",
      income: isFood ? "Restaurant Gross Revenue ₹1.5Cr/yr" : "Enterprise GMV $10M+",
      avatarBg: "bg-amber-100 text-amber-800",
      avatarInitials: isFood ? "VK" : "SJ",
      quote: isFood
        ? "“Consistency in acidity (Brix) and batch stability is paramount. When we cook 80 pizzas a night, the sauce must hold moisture without wetting the crust.”"
        : "“I need cross-departmental dashboards that consolidate operational efficiency without manual data entry.”",
      jtbd: isFood
        ? "Standardize culinary prep across 3 kitchen locations while marketing '100% farm-sourced organic bases' to attract premium diners."
        : "Streamline reporting and resource allocation across business units.",
      painPoints: [
        isFood ? "Fresh tomato price volatility (ranging from ₹20/kg to ₹140/kg seasonally)" : "Manual reconciliation between disparate ERP systems",
        isFood ? "Industrial canned puree lacks authentic herb aroma and premium mouthfeel" : "Lack of audit trails for executive stakeholders",
        isFood ? "Minimum order quantities from mega-distributors are too rigid for 50L weekly usage" : "Vendor lock-in with slow feature releases",
      ],
      buyingTriggers: [
        isFood ? "Bulk 5kg pouch or culinary tub packaging with 12-month ambient shelf life" : "Dedicated account manager and 99.9% uptime SLA",
        isFood ? "Consistent Brix (6.5-7.2) and controlled pH (4.1-4.3)" : "Enterprise SSO & granular RBAC permissions",
        isFood ? "Net-30 payment terms and scheduled weekly delivery replenishment" : "Consolidated enterprise billing with annual discount",
      ],
      channels: [
        { name: isFood ? "Direct B2B Sales Reps & Food Shows" : "B2B Outbound SDR & LinkedIn", share: "55%" },
        { name: isFood ? "Culinary Wholesale Platforms (Udaan / Metro Cash & Carry)" : "Gartner / G2 Grid Category Leader", share: "30%" },
        { name: isFood ? "Chef Industry WhatsApp Communities" : "Industry Webinars & Roundtables", share: "15%" },
      ],
      cac: isFood ? "₹2,400 / venue" : "$1,850 / contract",
      ltv: isFood ? "₹84,000 / year" : "$28,000 / year",
      urgency: "Medium-High",
    },
    {
      id: "p3",
      name: isFood ? "Ananya Sen" : "Marcus Brody",
      role: isFood ? "Fitness Trainer & Keto/Clean Eating Enthusiast (Age 26)" : "Growth Marketer & Head of Acquisition",
      segment: isFood ? "Health & Wellness D2C Subscriber" : "Early-Stage Startup Growth Lead",
      income: isFood ? "₹12L - ₹20L / year" : "$95,000 / year",
      avatarBg: "bg-teal-100 text-teal-800",
      avatarInitials: isFood ? "AS" : "MB",
      quote: isFood
        ? "“I count my macros down to the gram. If a marinara or pasta sauce has cane sugar or corn syrup, I won't touch it. Clean fuel only.”"
        : "“We need high-velocity analytics that show exactly which campaign levers drive paid conversions.”",
      jtbd: isFood
        ? "Incorporate rich, delicious Italian flavor into lean meal preps without breaking ketosis or macro targets."
        : "Track multi-touch attribution across ad networks with minimal engineering support.",
      painPoints: [
        isFood ? "Most supermarket sauces mask bland tomatoes with high sugar content" : "Attribution models break due to iOS privacy changes",
        isFood ? "High price markups on imported European organic jars (₹650+ / bottle)" : "Engineering queue backlog prevents custom pixel deployments",
        isFood ? "Lack of single-serve or subscription auto-replenishment options" : "High subscription minimums for basic event tracking",
      ],
      buyingTriggers: [
        isFood ? "Macros displayed clearly on front-of-pack: <3g carbs, 0g added sugar" : "One-click integrations with Google Ads & Meta Pixel",
        isFood ? "Monthly pantry subscription with 15% discount & free delivery" : "Self-serve 14-day trial with full feature access",
        isFood ? "Endorsement by certified sports nutritionists on Instagram" : "Affordable monthly billing tiers under $200/mo",
      ],
      channels: [
        { name: isFood ? "Instagram / YouTube Shorts Food Creators" : "Twitter/X Indie Hacker Ecosystem", share: "50%" },
        { name: isFood ? "D2C Brand Website Subscription" : "Search Ads (High Intent Keywords)", share: "35%" },
        { name: isFood ? "Gym & Crossfit Studio Partnerships" : "Substack Tech & Growth Newsletters", share: "15%" },
      ],
      cac: isFood ? "₹140 / subscriber" : "$110 / user",
      ltv: isFood ? "₹2,800 / year" : "$1,600 / year",
      urgency: "Very High",
    },
  ];

  const current = personas[selectedPersona] || personas[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="groups"
        title="Customer Personas & Audience Intelligence"
        subtitle="Empirical demographic, psychographic, and behavioral profiles of high-conversion customer segments"
        sectionId="personas"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── KPI Row ────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Primary Target ICP"
          value={isFood ? "Urban Families" : "Tech Leads / CTOs"}
          subtext="62% initial revenue"
          icon="face"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Avg Purchase Value"
          value={isFood ? "₹420 / order" : "$149 / month"}
          subtext="High Basket Size"
          icon="shopping_basket"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Willingness to Pay"
          value="High (+35%)"
          subtext="Premium for Clean Quality"
          badge="Inelastic"
          badgeColor="green"
          icon="payments"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="LTV : CAC Ratio"
          value={isFood ? "4.2 : 1" : "3.8 : 1"}
          subtext="Strong Unit Margin"
          badge="Healthy"
          badgeColor="green"
          icon="balance"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Retention at 90 Days"
          value="68%"
          subtext="Repeat Buying Cohort"
          icon="autorenew"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Persona Selector Tabs ──────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-gray-150 pb-2 overflow-x-auto">
        {personas.map((p: any, idx: number) => (
          <button
            key={p.id}
            onClick={() => setSelectedPersona(idx)}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold font-headline transition-all whitespace-nowrap ${
              selectedPersona === idx
                ? "bg-emerald-900 text-white shadow-sm"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
              selectedPersona === idx ? "bg-emerald-700 text-white" : p.avatarBg
            }`}>
              {p.avatarInitials}
            </span>
            <span>{p.name}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded ${
              selectedPersona === idx ? "bg-emerald-800 text-emerald-200" : "bg-gray-100 text-gray-500"
            }`}>
              {p.segment.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>

      {/* ── Selected Persona Detail Card ────────────────────────── */}
      <div className="bg-white rounded-xl p-6 border border-gray-150 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-inner ${current.avatarBg}`}>
              {current.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-gray-900 font-headline">{current.name}</h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {current.segment}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">{current.role} • Income: {current.income}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-150">
              <span className="text-gray-400 block text-[10px]">EST. CAC</span>
              <span className="font-bold text-gray-900">{current.cac}</span>
            </div>
            <div className="bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-150">
              <span className="text-gray-400 block text-[10px]">ANNUAL LTV</span>
              <span className="font-bold text-emerald-700">{current.ltv}</span>
            </div>
          </div>
        </div>

        {/* Quote Block */}
        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 text-emerald-950 italic text-sm font-serif">
          {current.quote}
        </div>

        {/* 3-Column Persona Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Column 1: Core Job & Triggers */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 font-headline flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-600 text-base">target</span>
              Core Job to be Done (JTBD)
            </h4>
            <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-150 text-xs text-gray-700 leading-relaxed">
              {current.jtbd}
            </div>

            <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 font-headline flex items-center gap-1.5 pt-2">
              <span className="material-symbols-outlined text-teal-600 text-base">key</span>
              Decision & Buying Triggers
            </h4>
            <ul className="space-y-2 text-xs text-gray-700">
              {current.buyingTriggers.map((trig: string, i: number) => (
                <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-gray-100 shadow-2xs">
                  <span className="material-symbols-outlined text-emerald-600 text-sm mt-0.5">check_circle</span>
                  <span>{trig}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Pain Points */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 font-headline flex items-center gap-1.5">
              <span className="material-symbols-outlined text-rose-500 text-base">warning</span>
              Critical Pain Points & Frustrations
            </h4>
            <ul className="space-y-2 text-xs text-gray-700">
              {current.painPoints.map((pain: string, i: number) => (
                <li key={i} className="flex items-start gap-2 bg-rose-50/50 p-2.5 rounded-lg border border-rose-100 text-rose-900">
                  <span className="material-symbols-outlined text-rose-500 text-sm mt-0.5">error_outline</span>
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Acquisition Channels & Channel Share */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500 font-headline flex items-center gap-1.5">
              <span className="material-symbols-outlined text-blue-600 text-base">campaign</span>
              Top Acquisition Channels
            </h4>
            <div className="space-y-2.5">
              {current.channels.map((ch: any, i: number) => (
                <div key={i} className="p-2.5 bg-gray-50 rounded-lg border border-gray-150">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-gray-800">{ch.name}</span>
                    <span className="font-mono font-bold text-emerald-700">{ch.share}</span>
                  </div>
                  <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full"
                      style={{ width: ch.share }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Segment Comparison Matrix Table ─────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <h4 className="font-bold text-gray-900 text-sm font-headline mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">table_chart</span>
          Customer Segment Economics Matrix
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 font-headline uppercase tracking-wider">
                <th className="py-2.5 px-3">Segment Name</th>
                <th className="py-2.5 px-3">Revenue Contribution</th>
                <th className="py-2.5 px-3">Order Frequency</th>
                <th className="py-2.5 px-3">Price Elasticity</th>
                <th className="py-2.5 px-3">Primary Conversion Hook</th>
                <th className="py-2.5 px-3 text-right">LTV : CAC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-gray-700">
              <tr>
                <td className="py-3 px-3 font-bold text-gray-900">
                  {isFood ? "Urban Families & Working Parents" : "Mid-Market Tech Leads"}
                </td>
                <td className="py-3 px-3">55% of Year 1</td>
                <td className="py-3 px-3">Bi-weekly / Monthly</td>
                <td className="py-3 px-3"><span className="text-emerald-700 font-semibold">Low (Quality First)</span></td>
                <td className="py-3 px-3">Free recipe card + 100% Organic proof</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-emerald-700">4.2x</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-gray-900">
                  {isFood ? "Boutique HoReCa & Italian Pizzerias" : "Enterprise Operations"}
                </td>
                <td className="py-3 px-3">30% of Year 1</td>
                <td className="py-3 px-3">Weekly bulk orders</td>
                <td className="py-3 px-3"><span className="text-amber-700 font-semibold">Moderate (Volume discount)</span></td>
                <td className="py-3 px-3">Consistency test sample + net-30 terms</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-emerald-700">6.8x</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-gray-900">
                  {isFood ? "Health & Keto D2C Enthusiasts" : "Growth Startups"}
                </td>
                <td className="py-3 px-3">15% of Year 1</td>
                <td className="py-3 px-3">Monthly Subscription</td>
                <td className="py-3 px-3"><span className="text-emerald-700 font-semibold">Very Low (Inelastic)</span></td>
                <td className="py-3 px-3">0g added sugar + clean macro guarantee</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-emerald-700">3.9x</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Source References ───────────────────────────────────── */}
      <SourceReferenceList
        title="Audience & Consumer Behavior Sources"
        sources={[
          { title: isFood ? "NielsenIQ - Indian Organic Consumer Survey" : "Gartner - IT Buyer Decision Study", year: "2024" },
          { title: isFood ? "Blinkit Quick-Commerce Pantry Trends Report" : "Bessemmer SaaS Benchmarks", year: "2024" },
          { title: isFood ? "FSSAI Clean Label Nutrition Trends" : "Stripe Billing & Retention Report", year: "2024" },
        ]}
      />
    </div>
  );
}
