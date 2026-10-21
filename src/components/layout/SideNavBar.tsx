"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

function SideNavBarContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [marketResearchOpen, setMarketResearchOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Check if we are on a report page: /report/[id]
  const reportMatch = pathname?.match(/^\/report\/([a-zA-Z0-9_-]+)/);
  const reportId = reportMatch ? reportMatch[1] : null;
  const currentTab = searchParams?.get("tab") || "market";

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await apiClient("/api/auth/me");
        setUser(data);
      } catch (err) {
        // Fallback default user for presentation matching screenshot
        setUser({ name: "G.Chandu GCM", email: "chandugcm@gmail.com" });
      }
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    toast.success("Logged out successfully");
    router.push("/sign-in");
    router.refresh();
  };

  // Helper to build links: if on a report page, switch section tab; otherwise navigate to dashboard
  const getSectionHref = (tabKey: string) => {
    if (reportId) {
      return `/report/${reportId}?tab=${tabKey}`;
    }
    return `/dashboard`;
  };

  const isSectionActive = (tabKey: string) => {
    if (!reportId) return false;
    return currentTab === tabKey;
  };

  return (
    <aside className="bg-[#0A1713] text-gray-300 font-headline text-xs font-medium w-64 h-screen fixed left-0 top-0 z-40 shadow-xl flex flex-col justify-between select-none border-r border-[#132B23]">
      {/* ── Top Logo & Brand ────────────────────────────────────── */}
      <div className="p-5 pb-3">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              rocket_launch
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold text-white tracking-tight leading-tight flex items-center gap-1">
              VentureForge <span className="text-emerald-400 font-semibold text-xs">AI</span>
            </span>
            <span className="text-[10px] text-gray-400 font-mono tracking-wider">
              Business Operating System
            </span>
          </div>
        </Link>
      </div>

      {/* ── Scrollable Navigation Items ─────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-thin scrollbar-thumb-emerald-950">
        {/* Core Links */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
            pathname === "/dashboard" && !reportId
              ? "bg-[#142921] text-white font-bold"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">dashboard</span>
          <span>Dashboard</span>
        </Link>

        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">lightbulb</span>
          <span>My Ideas</span>
        </Link>

        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
            pathname === "/dashboard" && !reportId
              ? "text-gray-400 hover:text-white"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">description</span>
          <span>Reports</span>
        </Link>

        {/* ── Collapsible Market Research Group ──────────────────── */}
        <div className="pt-2">
          <button
            onClick={() => setMarketResearchOpen(!marketResearchOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[18px] text-emerald-400">
                travel_explore
              </span>
              <span>Market Research</span>
            </div>
            <span
              className={`material-symbols-outlined text-[16px] text-gray-500 group-hover:text-gray-300 transition-transform duration-200 ${
                marketResearchOpen ? "rotate-0" : "-rotate-90"
              }`}
            >
              expand_more
            </span>
          </button>

          {marketResearchOpen && (
            <div className="pl-6 pr-1 pt-1 space-y-0.5">
              <Link
                href={getSectionHref("market")}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isSectionActive("market")
                    ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">area_chart</span>
                <span>Market Analysis</span>
              </Link>

              <Link
                href={getSectionHref("competitors")}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isSectionActive("competitors")
                    ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">groups</span>
                <span>Competitors</span>
              </Link>

              <Link
                href={getSectionHref("personas")}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isSectionActive("personas")
                    ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">person_search</span>
                <span>Customer Personas</span>
              </Link>

              <Link
                href={getSectionHref("swot")}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isSectionActive("swot")
                    ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                <span>Industry Trends</span>
              </Link>

              <Link
                href={getSectionHref("risks")}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isSectionActive("risks")
                    ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">shield</span>
                <span>Risk Analysis</span>
              </Link>
            </div>
          )}
        </div>

        {/* ── Other Core Sections ───────────────────────────────── */}
        <div className="pt-2 space-y-0.5">
          <Link
            href={getSectionHref("financial")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("financial")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">payments</span>
            <span>Financials</span>
          </Link>

          <Link
            href={getSectionHref("business_model")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("business_model")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">view_compact</span>
            <span>Business Model</span>
          </Link>

          <Link
            href={getSectionHref("gtm")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("gtm")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            <span>Go-To-Market</span>
          </Link>

          <Link
            href={getSectionHref("compliance")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("compliance")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">gavel</span>
            <span>Compliance & Tax</span>
          </Link>

          <Link
            href={getSectionHref("team")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("team")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">badge</span>
            <span>Team & HR</span>
          </Link>

          <Link
            href={getSectionHref("infrastructure")}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${
              isSectionActive("infrastructure")
                ? "bg-[#132B23] text-emerald-300 font-bold border border-emerald-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">precision_manufacturing</span>
            <span>Infrastructure</span>
          </Link>

          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">settings</span>
            <span>Settings</span>
          </Link>
        </div>
      </div>

      {/* ── Bottom Section: Pro Plan & User Profile ─────────────── */}
      <div className="p-3 border-t border-[#132B23] space-y-3">
        {/* Pro Plan Card matching screenshot */}
        <div className="p-3 rounded-xl bg-[#0D211A] border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-400 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                crown
              </span>
              <span className="font-bold text-white text-xs">Pro Plan</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold">Active</span>
          </div>
          <div className="text-[11px] text-gray-300 font-medium">
            1,234 credits left
          </div>
          <div className="w-full bg-[#16362A] h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full w-[65%] rounded-full" />
          </div>
        </div>

        {/* User Profile Footer matching screenshot */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="w-full flex items-center justify-between px-1 py-1 text-gray-300 hover:bg-white/5 rounded-lg transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center font-bold text-white text-xs shrink-0">
                {user?.name ? user.name.charAt(0) : "G"}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-white truncate">
                  {user?.name || "G.Chandu GCM"}
                </span>
                <span className="text-[10px] text-gray-400 truncate">
                  {user?.email || "chandugcm@gmail.com"}
                </span>
              </div>
            </div>
            <span className={`material-symbols-outlined text-[18px] text-gray-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}>
              expand_more
            </span>
          </button>

          {userMenuOpen && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-[#0E241D] border border-emerald-500/20 rounded-xl p-1.5 shadow-xl z-50">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors"
              >
                <span className="material-symbols-outlined text-sm">logout</span>
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export function SideNavBar() {
  return (
    <Suspense
      fallback={
        <aside className="bg-[#0A1713] w-64 h-screen fixed left-0 top-0 z-40 shadow-xl border-r border-[#132B23]" />
      }
    >
      <SideNavBarContent />
    </Suspense>
  );
}
