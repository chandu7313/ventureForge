"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AlertTriangle, ArrowLeft, Check, Copy, Download, Link2, Link2Off, RotateCcw, Share2, Trash2 } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { useRefreshMe } from "@/hooks/useMe";
import { Button, Card, Skeleton } from "@/components/app/ui";
import { ReportView, TABS, type TabId } from "@/components/report/ReportView";
import { GenerationProgress } from "@/components/report/GenerationProgress";
import type { SectionKey } from "@/lib/report/schema";

type Status = { status: "PENDING" | "PROCESSING" | "DONE" | "FAILED"; completed: number; total: number; done: string[]; failed: string[]; error: string | null };

function ShareMenu({ report, onChange }: { report: any; onChange: () => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(report.isPublic && report.shareToken ? `${window.location.origin}/share/${report.shareToken}` : null);
  const [copied, setCopied] = useState(false);

  const enable = async () => {
    setBusy(true);
    try {
      const res = await apiClient<{ shareUrl: string }>(`/api/v1/reports/${report.id}/share`, { method: "POST" });
      setUrl(res.shareUrl);
      onChange();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };
  const disable = async () => {
    setBusy(true);
    try {
      await apiClient(`/api/v1/reports/${report.id}/share`, { method: "DELETE" });
      setUrl(null);
      onChange();
      toast.success("Public link disabled");
    } finally {
      setBusy(false);
    }
  };
  const copy = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative">
      <Button variant="secondary" size="sm" onClick={() => setOpen((o) => !o)}>
        <Share2 className="h-3.5 w-3.5" /> Share
      </Button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <Card className="absolute right-0 top-10 z-30 w-[320px] bg-[#0c1211] p-4 shadow-2xl">
            <p className="text-sm font-semibold text-white">Share a read-only link</p>
            <p className="mt-1 text-xs text-white/45">Anyone with the link can view this report. The AI Co-Founder chat stays private.</p>
            {url ? (
              <>
                <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.03] p-1.5 pl-3">
                  <span className="truncate text-xs text-white/70">{url}</span>
                  <button onClick={copy} className="ml-auto grid h-7 w-7 shrink-0 place-items-center rounded-[8px] bg-white text-black" aria-label="Copy link">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <button onClick={disable} disabled={busy} className="mt-3 flex items-center gap-1.5 text-xs text-rose-300 hover:underline">
                  <Link2Off className="h-3.5 w-3.5" /> Disable public link
                </button>
              </>
            ) : (
              <Button size="sm" className="mt-3 w-full" onClick={enable} loading={busy}>
                <Link2 className="h-3.5 w-3.5" /> Create public link
              </Button>
            )}
          </Card>
        </>
      )}
    </div>
  );
}

export default function ReportPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const search = useSearchParams();
  const qc = useQueryClient();
  const refreshMe = useRefreshMe();
  const tabParam = search.get("tab") as TabId | null;
  const [tab, setTab] = useState<TabId>(tabParam && TABS.some((t) => t.id === tabParam) ? tabParam : "summary");
  const [regenerating, setRegenerating] = useState<SectionKey | null>(null);

  const status = useQuery<Status>({
    queryKey: ["report-status", params.id],
    queryFn: () => apiClient(`/api/v1/reports/${params.id}/status`),
    refetchInterval: (q) => (q.state.data && (q.state.data.status === "DONE" || q.state.data.status === "FAILED") ? false : 2500),
  });
  const s = status.data;
  const settled = s?.status === "DONE" || s?.status === "FAILED";

  const report = useQuery<any>({
    queryKey: ["report", params.id],
    queryFn: () => apiClient(`/api/v1/reports/${params.id}`),
  });

  // refresh the full report once generation settles
  useEffect(() => {
    if (settled) {
      qc.invalidateQueries({ queryKey: ["report", params.id] });
      qc.invalidateQueries({ queryKey: ["reports"] });
      refreshMe();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settled, s?.completed]);

  const changeTab = (t: TabId) => {
    setTab(t);
    router.replace(`/report/${params.id}?tab=${t}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const regenerate = async (key: SectionKey) => {
    setRegenerating(key);
    const t = toast.loading("Regenerating section…");
    try {
      await apiClient(`/api/v1/reports/${params.id}/retry/${key}`, { method: "POST" });
      await qc.invalidateQueries({ queryKey: ["report", params.id] });
      await qc.invalidateQueries({ queryKey: ["report-status", params.id] });
      toast.success("Section updated", { id: t });
    } catch (e: any) {
      toast.error(e.message, { id: t });
    } finally {
      setRegenerating(null);
    }
  };

  const retryAll = async () => {
    try {
      await apiClient(`/api/v1/reports/${params.id}/retry/all`, { method: "POST" });
      toast.success("Restarted — 100 credits used");
      refreshMe();
      qc.invalidateQueries({ queryKey: ["report-status", params.id] });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const remove = async () => {
    if (!confirm("Delete this report permanently?")) return;
    await apiClient(`/api/v1/reports/${params.id}`, { method: "DELETE" });
    toast.success("Report deleted");
    qc.invalidateQueries({ queryKey: ["reports"] });
    router.push("/dashboard");
  };

  if (report.isError) {
    return (
      <Card className="p-12 text-center">
        <p className="font-lp-display text-xl font-bold text-white">Report not found</p>
        <p className="mt-2 text-sm text-white/50">It may have been deleted, or it belongs to another account.</p>
        <Button href="/dashboard" className="mt-6">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Button>
      </Card>
    );
  }

  if (!report.data || !s) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-[140px] rounded-[20px]" />
        <div className="grid gap-6 xl:grid-cols-[220px_1fr]">
          <Skeleton className="hidden h-[500px] rounded-[20px] xl:block" />
          <Skeleton className="h-[500px] rounded-[20px]" />
        </div>
      </div>
    );
  }

  const r = report.data;
  const inProgress = s.status === "PENDING" || s.status === "PROCESSING";

  return (
    <div className="space-y-5">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-white/45 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> All reports
      </Link>

      {inProgress ? (
        <GenerationProgress ideaName={r.idea?.name} done={s.done} failed={s.failed} startedAt={r.createdAt} />
      ) : (
        <ReportView
          report={r}
          mode="owner"
          tab={tab}
          onTab={changeTab}
          onRegenerate={regenerate}
          regenerating={regenerating}
          banner={
            s.status === "FAILED" ? (
              <Card className="flex flex-col gap-4 border-rose-500/25 bg-rose-500/[0.06] p-5 sm:flex-row sm:items-center">
                <AlertTriangle className="h-5 w-5 shrink-0 text-rose-300" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">This report didn&apos;t finish</p>
                  <p className="text-xs text-white/55">{s.error || "Some sections failed to generate."} You can regenerate individual sections for free, or re-run the whole report.</p>
                </div>
                <Button size="sm" onClick={retryAll}>
                  <RotateCcw className="h-3.5 w-3.5" /> Re-run report · 100 credits
                </Button>
              </Card>
            ) : null
          }
          actions={
            <>
              {s.status === "DONE" && <ShareMenu report={r} onChange={() => qc.invalidateQueries({ queryKey: ["report", params.id] })} />}
              <Button variant="secondary" size="sm" href={`/print/${params.id}`}>
                <Download className="h-3.5 w-3.5" /> Export PDF
              </Button>
              <Button variant="ghost" size="sm" onClick={remove} aria-label="Delete report">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </>
          }
        />
      )}
    </div>
  );
}
