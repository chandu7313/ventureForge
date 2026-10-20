"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface TeamSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function TeamSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: TeamSectionProps) {
  const [phaseFilter, setPhaseFilter] = useState<"all" | "p1" | "p2" | "p3">("all");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const roles = [
    {
      title: isFood ? "Founder & Head of Product / Culinary" : "Founder & Chief Executive Officer (CEO)",
      phase: "Phase 1: Foundation (Day 1)",
      phaseKey: "p1",
      salary: isFood ? "₹12L - ₹18L / yr" : "$90k - $120k / yr",
      equity: "40% - 50%",
      type: "Full-Time Co-Founder",
      responsibilities: isFood
        ? "Formulation scaling, recipe standardization, farm procurement relationships, and brand vision."
        : "Overall product vision, investor relations, key enterprise partnerships, and capital allocation.",
      skills: isFood ? "Culinary Arts, Food Science, Sensory Evaluation" : "Strategic Leadership, Product Architecture, Venture Capital",
    },
    {
      title: isFood ? "Co-Founder & Head of Operations / Supply Chain" : "Co-Founder & Chief Technology Officer (CTO)",
      phase: "Phase 1: Foundation (Day 1)",
      phaseKey: "p1",
      salary: isFood ? "₹12L - ₹18L / yr" : "$90k - $120k / yr",
      equity: "35% - 40%",
      type: "Full-Time Co-Founder",
      responsibilities: isFood
        ? "Facility management, machinery procurement, FSSAI regulatory compliance, and 3PL distributor negotiations."
        : "Core system architecture, agent orchestration engine, multi-tenant security, and engineering team management.",
      skills: isFood ? "Supply Chain Management, HACCP, Vendor Contract Negotiations" : "Distributed Systems, Next.js, LLM Fine-tuning, PostgreSQL",
    },
    {
      title: isFood ? "Quality Assurance & Food Technologist" : "Lead Full-Stack / Systems Engineer",
      phase: "Phase 1: Foundation (Month 2)",
      phaseKey: "p1",
      salary: isFood ? "₹6L - ₹8.5L / yr" : "$75k - $95k / yr",
      equity: "1.5% - 2.5%",
      type: "Key Early Hire",
      responsibilities: isFood
        ? "In-line pH and Brix testing, shelf-life incubation studies, batch microbiology clearance, and food hygiene SOPs."
        : "Interactive frontend canvas development, WebSocket streaming architecture, and performance optimization.",
      skills: isFood ? "B.Tech Food Tech, NABL Lab Audit, Thermal Processing" : "TypeScript, React Flow, WebSockets, Redis, Docker",
    },
    {
      title: isFood ? "D2C Growth & Performance Marketing Lead" : "Head of Growth & Product Marketing",
      phase: "Phase 2: Scale (Month 5)",
      phaseKey: "p2",
      salary: isFood ? "₹7L - ₹10L / yr" : "$80k - $105k / yr",
      equity: "1.0% - 2.0%",
      type: "Growth Hire",
      responsibilities: isFood
        ? "Meta & Google performance ad campaigns, Quick-Commerce catalog optimization, influencer seeding, and retention CRM."
        : "Developer community acquisition, SEO content engine, interactive sandbox funnel, and paid search campaigns.",
      skills: isFood ? "D2C E-commerce, ROAS Optimization, Creative Direction" : "Technical Marketing, Multi-touch Attribution, Product-Led Growth",
    },
    {
      title: isFood ? "B2B HoReCa & Modern Trade Sales Manager" : "Enterprise Solutions Engineer / Account Exec",
      phase: "Phase 2: Scale (Month 8)",
      phaseKey: "p2",
      salary: isFood ? "₹8L - ₹11L / yr + Incentives" : "$85k - $115k / yr + OTE",
      equity: "0.8% - 1.5%",
      type: "Commercial Hire",
      responsibilities: isFood
        ? "Onboarding restaurant chains, pizzerias, modern gourmet retail accounts, and distributor network expansion."
        : "Enterprise POC management, security review support, RFP responses, and contract closing.",
      skills: isFood ? "FMCG Distribution, Institutional Sales, Key Account Management" : "Enterprise SaaS Sales, Solution Engineering, SOC2 Compliance",
    },
    {
      title: isFood ? "Facility Supervisor & Plant Maintenance Engineer" : "Site Reliability & Cloud Infrastructure Lead",
      phase: "Phase 3: Expansion (Month 14)",
      phaseKey: "p3",
      salary: isFood ? "₹5L - ₹7.5L / yr" : "$95k - $125k / yr",
      equity: "0.5% - 1.0%",
      type: "Infrastructure Hire",
      responsibilities: isFood
        ? "Boiler maintenance, automated packaging line calibration, preventive downtime maintenance, and factory safety."
        : "Multi-region cluster orchestration, automated failovers, GPU optimization, and SLA guarantees.",
      skills: isFood ? "Industrial Mechanical Engineering, Boiler Operations, Pneumatics" : "Kubernetes, AWS/GCP Architecture, Prometheus, CI/CD",
    },
  ];

  const filteredRoles = phaseFilter === "all" 
    ? roles 
    : roles.filter(r => r.phaseKey === phaseFilter);

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="badge"
        title="Team Architecture, Hiring Roadmap & Compensation"
        subtitle="Founding team composition, phased hiring sequence, salary benchmarks, and equity incentive guidelines"
        sectionId="team"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Initial Headcount"
          value="4 FTEs"
          subtext="Co-Founders + 2 Hires"
          badge="Lean Setup"
          badgeColor="green"
          icon="groups"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Year 1 Payroll"
          value={isFood ? "₹28.5 Lakhs" : "$145,000"}
          subtext="Founders + Key Roles"
          icon="payments"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="ESOP Talent Pool"
          value="10.0%"
          subtext="4-Yr Vesting / 1-Yr Cliff"
          badge="Standard"
          badgeColor="green"
          icon="pie_chart"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Avg Time to Hire"
          value="24 Days"
          subtext="Domain Specific Talent"
          icon="schedule"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Hiring Phasing"
          value="3 Phases"
          subtext="Launch → Scale → Expand"
          icon="stairs"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Phased Hiring Filter & Organization Chart ───────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-gray-100">
          <div>
            <h3 className="font-bold text-gray-900 text-sm font-headline">Hiring Sequence & Role Architecture</h3>
            <p className="text-xs text-gray-500">Staged headcount deployment aligned with milestone cash flow</p>
          </div>
          {/* Phase Filter Tabs */}
          <div className="flex bg-gray-100 p-0.5 rounded-lg text-xs font-semibold text-gray-600">
            <button
              onClick={() => setPhaseFilter("all")}
              className={`px-3 py-1 rounded-md transition-colors ${phaseFilter === "all" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
            >
              All Roles (6)
            </button>
            <button
              onClick={() => setPhaseFilter("p1")}
              className={`px-3 py-1 rounded-md transition-colors ${phaseFilter === "p1" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
            >
              Phase 1: Day 1
            </button>
            <button
              onClick={() => setPhaseFilter("p2")}
              className={`px-3 py-1 rounded-md transition-colors ${phaseFilter === "p2" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
            >
              Phase 2: Scale
            </button>
            <button
              onClick={() => setPhaseFilter("p3")}
              className={`px-3 py-1 rounded-md transition-colors ${phaseFilter === "p3" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"}`}
            >
              Phase 3: Expand
            </button>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRoles.map((role, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-gray-150 bg-gray-50/40 hover:border-gray-300 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-mono font-bold text-emerald-800">{role.phase}</span>
                  <span className="px-1.5 py-0.5 rounded bg-gray-200 text-gray-700 font-semibold text-[10px]">{role.type}</span>
                </div>
                <h4 className="font-bold text-gray-900 text-sm font-headline">{role.title}</h4>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">{role.responsibilities}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-200 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[11px]">Comp Band:</span>
                  <span className="font-mono font-bold text-gray-900">{role.salary}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[11px]">Equity / ESOP:</span>
                  <span className="font-mono font-bold text-emerald-700">{role.equity}</span>
                </div>
                <div className="bg-white p-2 rounded border border-gray-150 text-[11px] text-gray-700">
                  <span className="font-bold text-gray-800 block text-[10px] uppercase">Core Competency:</span>
                  <span className="text-gray-600 truncate block">{role.skills}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Equity Allocation & Vesting Framework ───────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
        <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">pie_chart</span>
          Capitalization Table & Equity Incentive Pool
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-gray-50 border border-gray-150">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Founders Equity</span>
            <div className="text-xl font-black text-gray-900 font-headline mt-1">75.0%</div>
            <p className="text-[11px] text-gray-500 mt-0.5">Split between CEO & COO under 4-year reverse vesting agreement.</p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">ESOP Talent Pool</span>
            <div className="text-xl font-black text-emerald-900 font-headline mt-1">10.0%</div>
            <p className="text-[11px] text-emerald-800 mt-0.5">Reserved for key hires (Head of QA, Growth, and Solutions Leads).</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
            <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">Angel / Seed Round</span>
            <div className="text-xl font-black text-blue-900 font-headline mt-1">12.5%</div>
            <p className="text-[11px] text-blue-800 mt-0.5">Capital injection for pilot facility setup and working inventory.</p>
          </div>
          <div className="p-3 rounded-lg bg-purple-50 border border-purple-200">
            <span className="text-[10px] font-bold text-purple-800 uppercase tracking-wider block">Advisory Board</span>
            <div className="text-xl font-black text-purple-900 font-headline mt-1">2.5%</div>
            <p className="text-[11px] text-purple-800 mt-0.5">FMCG distribution veteran & senior food processing consultant.</p>
          </div>
        </div>
      </div>

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Compensation & Talent Benchmarks"
        sources={[
          { title: isFood ? "Aon Hewitt - Indian FMCG & Food Processing Salary Survey" : "Carta Tech Compensation Benchmarks", year: "2024" },
          { title: "Korn Ferry - Startup Executive Equity Allocation Trends", year: "2024" },
        ]}
      />
    </div>
  );
}
