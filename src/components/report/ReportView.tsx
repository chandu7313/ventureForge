"use client";

import React, { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import {
  Banknote,
  Bot,
  Briefcase,
  Compass,
  Gavel,
  Globe2,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  Radar,
  Rocket,
  Server,
  ShieldAlert,
  Users,
} from "lucide-react";
import { readSections, type SectionKey } from "@/lib/report/schema";
import { Badge, Card, EASE, ScoreRing, fmt, verdictTone } from "@/components/app/ui";
import { MissingSection } from "./kit";
import { CompetitorsSection, FinancialSection, MarketSection, OverviewSection, PersonasSection } from "./sections-core";
import { BusinessModelSection, GtmSection, RisksSection, SwotSection } from "./sections-strategy";
import { ComplianceSection, FundingSection, OperationsSection, RoadmapSection, TeamSection } from "./sections-execution";
import { CoFounderChat } from "./CoFounderChat";

export type TabId = SectionKey | "cofounder";

export const TABS: { id: TabId; label: string; icon: React.ElementType; group: string }[] = [
  { id: "summary", label: "Overview", icon: Lightbulb, group: "Validate" },
  { id: "market", label: "Market", icon: Globe2, group: "Validate" },
  { id: "competitors", label: "Competitors", icon: Radar, group: "Validate" },
  { id: "personas", label: "Personas", icon: Users, group: "Validate" },
  { id: "swot", label: "SWOT & PESTLE", icon: Compass, group: "Validate" },
  { id: "risks", label: "Risks", icon: ShieldAlert, group: "Validate" },
  { id: "financial", label: "Financials", icon: Banknote, group: "Plan" },
  { id: "business_model", label: "Business model", icon: Layers, group: "Plan" },
  { id: "gtm", label: "Go-to-market", icon: Megaphone, group: "Plan" },
  { id: "funding", label: "Funding & pitch", icon: Landmark, group: "Plan" },
  { id: "compliance", label: "Legal & tax", icon: Gavel, group: "Build" },
  { id: "team", label: "Team & hiring", icon: Briefcase, group: "Build" },
  { id: "operations", label: "Operations", icon: Server, group: "Build" },
  { id: "roadmap", label: "Launch roadmap", icon: Rocket, group: "Build" },
  { id: "cofounder", label: "AI Co-Founder", icon: Bot, group: "Assist" },
];

interface Props {
  report: any;
  mode: "owner" | "public" | "print";
  tab?: TabId;
  onTab?: (t: TabId) => void;
  onRegenerate?: (k: SectionKey) => void;
  regenerating?: SectionKey | null;
  actions?: React.ReactNode;
  banner?: React.ReactNode;
}

export function ReportHeader({ report, actions, compact }: { report: any; actions?: React.ReactNode; compact?: boolean }) {
  const idea = report.idea || {};
  return (
    <Card className="overflow-hidden p-5 sm:p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(46,229,157,0.12),transparent_55%)]" />
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
        {report.overallScore != null && <ScoreRing value={report.overallScore} size={compact ? 76 : 92} stroke={8} label="Score" />}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {report.verdict && <Badge tone={verdictTone(report.verdict)}>{report.verdict}</Badge>}
            {idea.industry && <Badge>{fmt.industry(idea.industry)}</Badge>}
            {idea.stage && <Badge tone="blue">{fmt.stage(idea.stage)}</Badge>}
            {idea.geography && <Badge tone="violet">{fmt.geo(idea.geography)}</Badge>}
          </div>
          <h1 className="mt-2 truncate font-lp-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-[32px]">{idea.name}</h1>
          <p className="mt-1 line-clamp-2 max-w-3xl text-[13.5px] leading-relaxed text-white/50">{idea.problem}</p>
        </div>
        {actions && <div className="flex flex-wrap gap-2 md:justify-end print:hidden">{actions}</div>}
      </div>
    </Card>
  );
}

export function ReportView({ report, mode, tab = "summary", onTab, onRegenerate, regenerating, actions, banner }: Props) {
  const sections = useMemo(() => readSections(report), [report]);
  const tabs = TABS.filter((t) => t.id !== "cofounder" || mode === "owner");
  const name = report?.idea?.name || "this idea";

  const renderSection = (id: TabId) => {
    if (id === "cofounder") return <CoFounderChat reportId={report.id} ideaName={name} />;
    const regen = mode === "owner" && onRegenerate ? { onRegenerate: () => onRegenerate(id), regenerating: regenerating === id } : {};
    const label = TABS.find((t) => t.id === id)?.label || id;
    const s = sections;
    switch (id) {
      case "summary": return s.summary ? <OverviewSection data={s.summary} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "market": return s.market ? <MarketSection data={s.market} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "competitors": return s.competitors ? <CompetitorsSection data={s.competitors} ideaName={name} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "personas": return s.personas ? <PersonasSection data={s.personas} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "financial": return s.financial ? <FinancialSection data={s.financial} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "swot": return s.swot ? <SwotSection data={s.swot} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "business_model": return s.business_model ? <BusinessModelSection data={s.business_model} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "gtm": return s.gtm ? <GtmSection data={s.gtm} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "risks": return s.risks ? <RisksSection data={s.risks} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "compliance": return s.compliance ? <ComplianceSection data={s.compliance} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "team": return s.team ? <TeamSection data={s.team} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "operations": return s.operations ? <OperationsSection data={s.operations} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "funding": return s.funding ? <FundingSection data={s.funding} {...regen} /> : <MissingSection title={label} {...regen} />;
      case "roadmap": return s.roadmap ? <RoadmapSection data={s.roadmap} {...regen} /> : <MissingSection title={label} {...regen} />;
    }
  };

  if (mode === "print") {
    return (
      <div className="space-y-12">
        <ReportHeader report={report} />
        {tabs.map((t) => (
          <section key={t.id} className="break-inside-avoid-page">
            {renderSection(t.id)}
          </section>
        ))}
      </div>
    );
  }

  const groups = Array.from(new Set(tabs.map((t) => t.group)));
  const has = (id: TabId) => id === "cofounder" || !!(sections as any)[id];

  return (
    <div className="space-y-5">
      <ReportHeader report={report} actions={actions} />
      {banner}

      {/* mobile / tablet tabs */}
      <div className="-mx-4 overflow-x-auto px-4 xl:hidden">
        <div className="flex w-max gap-1 rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => onTab?.(t.id)}
              className={clsx(
                "flex items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3 py-2 text-xs font-medium transition-colors",
                tab === t.id ? "bg-white text-black" : "text-white/55 hover:text-white"
              )}
            >
              <t.icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[220px_1fr]">
        {/* desktop rail */}
        <nav className="hidden xl:block">
          <div className="sticky top-8 space-y-5">
            {groups.map((g) => (
              <div key={g}>
                <p className="mb-1.5 px-3 font-lp-mono text-[10px] uppercase tracking-[0.2em] text-white/30">{g}</p>
                <div className="space-y-0.5">
                  {tabs.filter((t) => t.group === g).map((t) => {
                    const on = tab === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onTab?.(t.id)}
                        className={clsx(
                          "relative flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-left text-[13px] font-medium transition-colors",
                          on ? "text-white" : "text-white/50 hover:bg-white/[0.03] hover:text-white"
                        )}
                      >
                        {on && <motion.span layoutId="report-rail" className="absolute inset-0 rounded-[10px] bg-white/[0.07] ring-1 ring-white/10" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                        <t.icon className={clsx("relative h-4 w-4", on ? "text-[#2EE59D]" : "text-white/35")} />
                        <span className="relative">{t.label}</span>
                        {!has(t.id) && <span className="relative ml-auto h-1.5 w-1.5 rounded-[999px] bg-rose-400" title="Not generated" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>

        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: EASE }}>
              {renderSection(tab)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
