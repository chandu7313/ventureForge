"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface RoadmapSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function RoadmapSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: RoadmapSectionProps) {
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  // 15-step Checklist
  const initialSteps = [
    { id: 1, phase: "Phase 1: Legal & Licensing", title: "MCA Incorporation (SPICe+) & PAN/TAN Issuance", duration: "Days 1-10", critical: true, done: true },
    { id: 2, phase: "Phase 1: Legal & Licensing", title: "GST Registration & Current Bank Account Opening", duration: "Days 10-15", critical: true, done: true },
    { id: 3, phase: "Phase 1: Legal & Licensing", title: isFood ? "FSSAI Central Food Processing Manufacturing License" : "Cloud Security Architecture & SOC2 Readiness", duration: "Days 15-30", critical: true, done: true },
    { id: 4, phase: "Phase 1: Legal & Licensing", title: "MSME Udyam Registration & Trademark IP Filing", duration: "Days 20-30", critical: false, done: true },
    { id: 5, phase: "Phase 2: R&D & Sourcing", title: isFood ? "Recipe Standardization & Brix / pH Calibration (<4.2)" : "Core Architecture & Data Pipeline Prototype", duration: "Days 25-45", critical: true, done: false },
    { id: 6, phase: "Phase 2: R&D & Sourcing", title: isFood ? "Organic Farmer Federation Forward Sourcing Contracts" : "Third-Party API & LLM Provider Terms", duration: "Days 35-50", critical: true, done: false },
    { id: 7, phase: "Phase 2: R&D & Sourcing", title: isFood ? "NABL Lab 90-Day Accelerated Shelf-Life Testing" : "Penetration Testing & Vulnerability Assessment", duration: "Days 40-70", critical: false, done: false },
    { id: 8, phase: "Phase 3: Infrastructure", title: isFood ? "Facility Lease Signing & Epoxy Cleanroom Fitout" : "Multi-Region Cloud Deployment & Edge CDN", duration: "Days 45-65", critical: true, done: false },
    { id: 9, phase: "Phase 3: Infrastructure", title: isFood ? "Steam Kettles & Vacuum Capper Installation" : "Automated CI/CD Pipeline & Monitoring Suite", duration: "Days 55-75", critical: true, done: false },
    { id: 10, phase: "Phase 3: Infrastructure", title: isFood ? "Commercial RO Water & ETP Consent to Operate (CTO)" : "Database Backup & Disaster Recovery Failover", duration: "Days 65-80", critical: false, done: false },
    { id: 11, phase: "Phase 4: Pilot Batch", title: isFood ? "Glass Jar & Waterproof Label Inventory Delivery" : "Beta User Onboarding & Feedback Telemetry", duration: "Days 70-85", critical: false, done: false },
    { id: 12, phase: "Phase 4: Pilot Batch", title: isFood ? "First Commercial 1,500-Jar Trial Production Run" : "Staging-to-Production Migration Runbook", duration: "Days 75-90", critical: true, done: false },
    { id: 13, phase: "Phase 5: Commercial Launch", title: isFood ? "Onboard 40 Blinkit & Zepto Dark Stores in Bengaluru" : "Product Hunt Launch & Hacker News Debut", duration: "Days 85-100", critical: true, done: false },
    { id: 14, phase: "Phase 5: Commercial Launch", title: isFood ? "VIP Food Creator Tasting Seeding & Meta Performance Ads" : "Developer Content Hub & Technical SEO Sprint", duration: "Days 90-110", critical: false, done: false },
    { id: 15, phase: "Phase 5: Commercial Launch", title: isFood ? "First 15 HoReCa Pizzeria Annual Supply Contracts" : "First 10 Annual Enterprise Pilot Closures", duration: "Days 100-120", critical: true, done: false },
  ];

  const [checklist, setChecklist] = useState(initialSteps);
  const completedCount = checklist.filter((item) => item.done).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  const toggleItem = (id: number) => {
    setChecklist(prev =>
      prev.map(item => item.id === id ? { ...item, done: !item.done } : item)
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="rocket_launch"
        title="Implementation Roadmap & 15-Step Launch Protocol"
        subtitle="Critical path milestones, dependency sequences, operational sprints, and live launch checklist"
        sectionId="roadmap"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Launch Checklist"
          value={`${completedCount} / 15`}
          badge={`${progressPercent}% Ready`}
          badgeColor="green"
          icon="fact_check"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Days to Full Launch"
          value="120 Days"
          subtext="Target Day: Month 4"
          icon="event"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Critical Path Tasks"
          value="8 Tasks"
          subtext="Zero Slack Allowance"
          badge="High Priority"
          badgeColor="amber"
          icon="priority_high"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Current Sprint"
          value="Phase 2"
          subtext="Sourcing & Formulation"
          icon="flag"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="On-Schedule Index"
          value="96%"
          subtext="No Blockers Detected"
          icon="verified"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Checklist Progress Bar ──────────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs font-headline">
          <span className="font-bold text-gray-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">task_alt</span>
            Interactive Launch Readiness Progress
          </span>
          <span className="font-mono font-bold text-emerald-700">{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* ── 15-Step Interactive Launch Checklist ─────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">checklist_rtl</span>
          15-Step Launch Protocol (Click to Check / Complete)
        </h4>

        <div className="space-y-2">
          {checklist.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleItem(task.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 text-xs ${
                task.done
                  ? "bg-emerald-50/40 border-emerald-200"
                  : "bg-gray-50/50 border-gray-150 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleItem(task.id)}
                  className="w-4 h-4 rounded text-emerald-700 focus:ring-emerald-500 border-gray-300 cursor-pointer"
                />
                <span className={`w-6 h-6 rounded-md flex items-center justify-center font-mono font-bold text-[11px] flex-shrink-0 ${
                  task.done ? "bg-emerald-700 text-white" : "bg-gray-200 text-gray-700"
                }`}>
                  {task.id}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`font-headline font-bold ${task.done ? "text-emerald-950 line-through opacity-80" : "text-gray-900"}`}>
                      {task.title}
                    </span>
                    {task.critical && (
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        Critical Path
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500 block">{task.phase}</span>
                </div>
              </div>

              <div className="font-mono text-xs text-gray-500 flex-shrink-0">
                ⏱️ {task.duration}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Project Management & Milestone Frameworks"
        sources={[
          { title: "Project Management Institute (PMI) Critical Path Method (CPM)", year: "2024" },
          { title: "FSSAI Commercial Operations Launch Protocol Handbook", year: "2024" },
        ]}
      />
    </div>
  );
}
