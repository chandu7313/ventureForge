import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { SECTIONS } from "@/lib/report/schema";
import { PublicReport } from "./PublicReport";

export const dynamic = "force-dynamic";

async function load(token: string) {
  if (!token || token.length < 16) return null;
  return db.report.findFirst({
    where: { shareToken: token, isPublic: true, deletedAt: null, status: "DONE" },
    select: {
      id: true, createdAt: true, overallScore: true, verdict: true,
      idea: { select: { name: true, problem: true, industry: true, stage: true, geography: true } },
      ...Object.fromEntries(SECTIONS.map((s) => [s.column, true])),
    },
  });
}

export async function generateMetadata({ params }: { params: { token: string } }): Promise<Metadata> {
  const r = await load(params.token);
  if (!r) return { title: "Report not found — VentureForge AI" };
  const title = `${r.idea.name} — ${r.verdict ?? "Startup"} report (${r.overallScore ?? "—"}/100) · VentureForge AI`;
  return { title, description: r.idea.problem.slice(0, 160), robots: { index: false }, openGraph: { title, description: r.idea.problem.slice(0, 160) } };
}

export default async function SharedReportPage({ params }: { params: { token: string } }) {
  const report = await load(params.token);
  if (!report) notFound();
  const safe = JSON.parse(JSON.stringify(report));

  return (
    <div className="dark min-h-screen bg-[#050807] font-body text-white">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-[999px] bg-[#2EE59D]/[0.06] blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-[999px] bg-violet-600/[0.07] blur-[120px]" />
      </div>
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#050807]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-8">
          <Link href="/" className="font-lp-display text-[16px] font-extrabold tracking-tight">
            VentureForge<span className="text-[#2EE59D]">.ai</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-white/40 sm:inline">Shared read-only report</span>
            <Link href="/sign-up" className="rounded-[10px] bg-[#2EE59D] px-3.5 py-1.5 text-xs font-semibold text-black">
              Validate your idea free
            </Link>
          </div>
        </div>
      </header>
      <main className="relative mx-auto max-w-[1280px] px-4 py-8 sm:px-8">
        <PublicReport report={safe} />
      </main>
    </div>
  );
}
