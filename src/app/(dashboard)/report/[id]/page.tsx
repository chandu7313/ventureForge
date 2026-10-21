"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useReportSocket } from "@/hooks/useReportSocket";
import { apiClient } from "@/lib/api-client";
import { ProgressTracker } from "@/components/report/ProgressTracker";
import { SectionSkeleton } from "@/components/report/SectionSkeleton";
import { DownloadReportBtn } from "@/components/features/DownloadReportBtn";
import { toast } from "sonner";

// Section Components
import { ExecutiveSummarySection } from "@/components/report/sections/ExecutiveSummarySection";
import { MarketAnalysisSection } from "@/components/report/sections/MarketAnalysisSection";
import { CompetitorSection } from "@/components/report/sections/CompetitorSection";
import { CustomerPersonasSection } from "@/components/report/sections/CustomerPersonasSection";
import { FinancialSection } from "@/components/report/sections/FinancialSection";
import { SwotPestleSection } from "@/components/report/sections/SwotPestleSection";
import { RiskSection } from "@/components/report/sections/RiskSection";
import { BusinessModelSection } from "@/components/report/sections/BusinessModelSection";
import { ComplianceSection } from "@/components/report/sections/ComplianceSection";
import { TeamSection } from "@/components/report/sections/TeamSection";
import { InfrastructureSection } from "@/components/report/sections/InfrastructureSection";
import { GtmSection } from "@/components/report/sections/GtmSection";
import { FundingSection } from "@/components/report/sections/FundingSection";
import { RoadmapSection } from "@/components/report/sections/RoadmapSection";
import { BlueprintStudioSection } from "@/components/report/sections/BlueprintStudioSection";
import { AICoFounderSection } from "@/components/report/sections/AICoFounderSection";

// Tab definitions matching the reference workspace & comprehensive analysis requirements
const reportTabs = [
  { id: "overview", label: "Overview", icon: "dashboard" },
  { id: "market", label: "Market Analysis", icon: "area_chart" },
  { id: "competitors", label: "Competitors", icon: "groups" },
  { id: "personas", label: "Customer Personas", icon: "person_search" },
  { id: "financial", label: "Financials", icon: "payments" },
  { id: "swot", label: "SWOT", icon: "splitscreen" },
  { id: "gtm", label: "Go-To-Market", icon: "campaign" },
  { id: "risks", label: "Risk Analysis", icon: "shield" },
  { id: "executive", label: "Executive Summary", icon: "assignment" },
  { id: "business_model", label: "Business Model", icon: "view_compact" },
  { id: "compliance", label: "Compliance & Tax", icon: "gavel" },
  { id: "team", label: "Team & HR", icon: "badge" },
  { id: "infrastructure", label: "Infrastructure", icon: "precision_manufacturing" },
  { id: "funding", label: "Funding & Pitch", icon: "savings" },
  { id: "roadmap", label: "Launch Roadmap", icon: "rocket_launch" },
  { id: "blueprint", label: "Blueprint Studio", icon: "account_tree" },
  { id: "co_founder", label: "AI Co-Founder", icon: "smart_toy" },
];

function ReportContent({ params }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabFromQuery = searchParams?.get("tab");

  const [report, setReport] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState(tabFromQuery || "market");
  const [generatingSection, setGeneratingSection] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");

  const { overallStatus, sections, completedCount, totalCount, message } = useReportSocket(params.id);

  // Sync tab with URL search parameter if present
  React.useEffect(() => {
    if (tabFromQuery) {
      setActiveTab(tabFromQuery);
    }
  }, [tabFromQuery]);

  React.useEffect(() => {
    async function loadReport() {
      try {
        const data = await apiClient(`/api/v1/reports/${params.id}`);
        setReport(data);
      } catch (err) {
        console.error("Failed to fetch report:", err);
      } finally {
        setLoading(false);
      }
    }
    loadReport();
  }, [params.id]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    router.replace(`/report/${params.id}?tab=${tabId}`, { scroll: false });
  };

  const handleSectionRegenerate = async (sectionKey: string) => {
    setGeneratingSection(sectionKey);
    toast.info(`Regenerating ${sectionKey}...`);
    try {
      await apiClient(`/api/v1/reports/${params.id}/retry/${sectionKey}`, {
        method: "POST",
      });
      toast.success(`Section ${sectionKey} regeneration started`);
    } catch (err) {
      console.error(err);
      toast.error(`Failed to regenerate ${sectionKey}`);
    } finally {
      setGeneratingSection(null);
    }
  };

  const handleFullRegenerate = async () => {
    toast.info("Regenerating report...");
    try {
      await apiClient(`/api/v1/reports/${params.id}/retry/all`, { method: "POST" });
      toast.success("Full report regeneration triggered");
    } catch (err) {
      toast.error("Failed to start full report regeneration");
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Report link copied to clipboard!");
    }
  };

  const ideaName = report?.idea?.name || "Organic Tomato Sauce";
  const industry = report?.idea?.industry || "Food & Beverage";
  const ideaStage = report?.idea?.stage || "MVP";

  // Data bindings with socket live sections fallback
  const marketData = sections["market_analysis"]?.data || report?.marketData;
  const competitorData = sections["competitors"]?.data || report?.competitorData;
  const financialData = sections["financial"]?.data || report?.financialData;
  const businessFormationData = sections["formation"]?.data || report?.businessFormationData;
  const complianceData = sections["compliance"]?.data || report?.complianceData;
  const teamData = sections["team_structure"]?.data || report?.teamData;
  const infrastructureData = sections["infrastructure"]?.data || report?.infrastructureData;
  const gtmData = sections["gtm"]?.data || report?.gtmData;
  const fundingData = sections["funding"]?.data || report?.fundingData;
  const launchData = sections["launch_checklist"]?.data || report?.launchChecklistData;

  const activeTabMeta = reportTabs.find((t) => t.id === activeTab) || reportTabs[1];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-body flex">
      {/* ── Main Workspace Content Area (Offset by 64 Tailwind units for SideNav) ── */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* ── Top Bar matching screenshot ──────────────────────── */}
        <header className="sticky top-0 z-30 px-6 sm:px-8 py-3.5 bg-white border-b border-gray-150 flex items-center justify-between gap-4">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-gray-500 font-headline min-w-0">
            <span className="material-symbols-outlined text-sm text-gray-400">arrow_back</span>
            <Link href="/dashboard" className="hover:text-gray-900 font-medium">
              Reports
            </Link>
            <span className="text-gray-300">›</span>
            <span className="truncate max-w-[140px] sm:max-w-none text-gray-600 font-medium">
              {ideaName}
            </span>
            <span className="text-gray-300">›</span>
            <span className="font-bold text-gray-900 truncate">
              {activeTabMeta.label}
            </span>
          </div>

          {/* Search bar, Notification Bell & User Avatar */}
          <div className="flex items-center gap-3.5 flex-shrink-0">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                search
              </span>
              <input
                type="text"
                placeholder="Search reports, ideas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-600 w-48 lg:w-64 bg-gray-50/70"
              />
            </div>

            <button
              title="Notifications"
              className="relative p-1.5 text-gray-500 hover:text-gray-900 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              G
            </div>
          </div>
        </header>

        {/* ── Title Row with Tags & Action Buttons matching screenshot ── */}
        <div className="px-6 sm:px-8 pt-6 pb-4 bg-white border-b border-gray-150">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-headline tracking-tight">
                {ideaName}
              </h1>
              <div className="flex flex-wrap items-center gap-2.5 mt-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {industry}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                  {ideaStage}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1 font-medium">
                  <span className="material-symbols-outlined text-xs">schedule</span>
                  Last updated: 2 hours ago
                </span>
              </div>
            </div>

            {/* Top Action Buttons matching screenshot */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold transition-all bg-white shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">share</span>
                <span>Share</span>
              </button>

              <DownloadReportBtn reportId={params.id} />

              <button
                onClick={handleFullRegenerate}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                <span>Regenerate</span>
              </button>
            </div>
          </div>

          {/* ── Horizontal Navigation Tabs matching screenshot ── */}
          <div className="flex items-center gap-1.5 mt-5 overflow-x-auto pb-1 scrollbar-none">
            {reportTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-headline font-semibold whitespace-nowrap transition-all rounded-lg ${
                    isActive
                      ? "text-emerald-800 border border-emerald-500/30 bg-emerald-50/60 font-bold shadow-2xs"
                      : "text-slate-600 hover:text-slate-900 border border-transparent hover:bg-slate-100/60"
                  }`}
                >
                  <span className={`material-symbols-outlined text-base ${isActive ? "text-emerald-600" : "text-slate-400"}`}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Background Generation Tracker ────────────────────── */}
        {overallStatus === "PROCESSING" && (
          <div className="px-6 sm:px-8 pt-4">
            <ProgressTracker
              sections={sections}
              completedCount={completedCount}
              totalCount={totalCount}
              overallStatus={overallStatus}
              onRetry={handleSectionRegenerate}
            />
          </div>
        )}

        {/* ── Active Section Render Workspace ──────────────────── */}
        <div className="flex-1 p-6 sm:px-8 py-6 max-w-7xl w-full mx-auto">
          {activeTab === "overview" && (
            <ExecutiveSummarySection
              report={report}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("executive_summary")}
              isRegenerating={generatingSection === "executive_summary"}
            />
          )}

          {activeTab === "market" && (
            <MarketAnalysisSection
              data={marketData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("market_analysis")}
              isRegenerating={generatingSection === "market_analysis"}
            />
          )}

          {activeTab === "competitors" && (
            <CompetitorSection
              data={competitorData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("competitors")}
              isRegenerating={generatingSection === "competitors"}
            />
          )}

          {activeTab === "personas" && (
            <CustomerPersonasSection
              data={marketData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("personas")}
              isRegenerating={generatingSection === "personas"}
            />
          )}

          {activeTab === "financial" && (
            <FinancialSection
              data={financialData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("financial")}
              isRegenerating={generatingSection === "financial"}
            />
          )}

          {activeTab === "swot" && (
            <SwotPestleSection
              data={report}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("swot")}
              isRegenerating={generatingSection === "swot"}
            />
          )}

          {activeTab === "gtm" && (
            <GtmSection
              data={gtmData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("gtm")}
              isRegenerating={generatingSection === "gtm"}
            />
          )}

          {activeTab === "risks" && (
            <RiskSection
              data={report?.riskData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("risks")}
              isRegenerating={generatingSection === "risks"}
            />
          )}

          {activeTab === "executive" && (
            <ExecutiveSummarySection
              report={report}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("executive_summary")}
              isRegenerating={generatingSection === "executive_summary"}
            />
          )}

          {activeTab === "business_model" && (
            <BusinessModelSection
              data={report}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("business_model")}
              isRegenerating={generatingSection === "business_model"}
            />
          )}

          {activeTab === "compliance" && (
            <ComplianceSection
              data={complianceData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("compliance")}
              isRegenerating={generatingSection === "compliance"}
            />
          )}

          {activeTab === "team" && (
            <TeamSection
              data={teamData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("team_structure")}
              isRegenerating={generatingSection === "team_structure"}
            />
          )}

          {activeTab === "infrastructure" && (
            <InfrastructureSection
              data={infrastructureData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("infrastructure")}
              isRegenerating={generatingSection === "infrastructure"}
            />
          )}

          {activeTab === "funding" && (
            <FundingSection
              data={fundingData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("funding")}
              isRegenerating={generatingSection === "funding"}
            />
          )}

          {activeTab === "roadmap" && (
            <RoadmapSection
              data={launchData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("launch_checklist")}
              isRegenerating={generatingSection === "launch_checklist"}
            />
          )}

          {activeTab === "blueprint" && (
            <BlueprintStudioSection
              data={report?.diagramData}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("diagrams")}
              isRegenerating={generatingSection === "diagrams"}
            />
          )}

          {activeTab === "co_founder" && (
            <AICoFounderSection
              report={report}
              idea={report?.idea}
              onRegenerate={() => handleSectionRegenerate("ai_cofounder")}
              isRegenerating={generatingSection === "ai_cofounder"}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default function ReportPage({ params }: { params: { id: string } }) {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-[#07130F] flex items-center justify-center text-emerald-400">
          Loading analysis report...
        </div>
      }
    >
      <ReportContent params={params} />
    </React.Suspense>
  );
}
