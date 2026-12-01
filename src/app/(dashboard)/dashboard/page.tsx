"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useReports, type ReportListItem } from "@/hooks/useReports";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Bar, BarChart, Cell, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, FileText, Gauge, Lightbulb, Loader2, Plus, Rocket, Sparkles, Trash2, Trophy, Zap } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { useMe } from "@/hooks/useMe";
import { Badge, Button, Card, CardHeader, EASE, EmptyState, PageHeader, ScoreRing, Skeleton, Stat, fmt, scoreColor, verdictTone } from "@/components/app/ui";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

function ReportCard({ r, onDelete, i }: { r: ReportListItem; onDelete: (id: string) => void; i: number }) {
  const busy = r.status === "PENDING" || r.status === "PROCESSING";
  const pct = Math.round(((r.completedSections ?? 0) / (r.totalSections || 14)) * 100);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.5, ease: EASE }}>
      <Card className="group h-full overflow-hidden transition-all hover:border-white/15 hover:bg-white/[0.04]">
        <Link href={`/report/${r.id}`} className="block p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-lp-display text-[17px] font-bold tracking-tight text-white group-hover:text-[#2EE59D]">{r.idea.name}</p>
              <p className="mt-0.5 text-xs text-white/40">
                {fmt.industry(r.idea.industry)} · {fmt.ago(r.createdAt)}
              </p>
            </div>
            {r.status === "DONE" && r.overallScore != null ? (
              <ScoreRing value={r.overallScore} size={52} stroke={5} />
            ) : busy ? (
              <span className="grid h-[52px] w-[52px] place-items-center rounded-[999px] bg-[#2EE59D]/10">
                <Loader2 className="h-5 w-5 animate-spin text-[#2EE59D]" />
              </span>
            ) : (
              <Badge tone="red">Failed</Badge>
            )}
          </div>
          <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-white/50">{r.idea.problem}</p>

          <div className="mt-4 flex items-center justify-between">
            {busy ? (
              <div className="w-full">
                <div className="flex justify-between text-[11px] text-white/45">
                  <span>Analysing… {r.completedSections ?? 0}/{r.totalSections ?? 14} sections</span>
                  <span>{pct}%</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-[999px] bg-white/10">
                  <motion.div className="h-full bg-[#2EE59D]" animate={{ width: `${Math.max(6, pct)}%` }} transition={{ duration: 0.6 }} />
                </div>
              </div>
            ) : (
              <>
                <div className="flex gap-1.5">
                  {r.verdict && <Badge tone={verdictTone(r.verdict)}>{r.verdict}</Badge>}
                  <Badge>{fmt.stage(r.idea.stage)}</Badge>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2EE59D]" />
              </>
            )}
          </div>
        </Link>
        {!busy && (
          <button
            onClick={() => onDelete(r.id)}
            className="absolute bottom-4 right-11 grid h-7 w-7 place-items-center rounded-[8px] text-white/0 transition-colors hover:bg-rose-500/10 group-hover:text-white/40 hover:!text-rose-300"
            aria-label={`Delete ${r.idea.name}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </Card>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { data: me } = useMe();
  const { data, isLoading } = useReports();
  const qc = useQueryClient();
  const reports = data?.items ?? [];
  const done = reports.filter((r) => r.status === "DONE" && r.overallScore != null);

  const stats = useMemo(() => {
    const avg = done.length ? Math.round(done.reduce((s, r) => s + (r.overallScore || 0), 0) / done.length) : 0;
    const best = [...done].sort((a, b) => (b.overallScore || 0) - (a.overallScore || 0))[0];
    const dims = ["marketScore", "revenueScore", "moatScore", "riskScore", "investorScore"] as const;
    const labels = { marketScore: "Market", revenueScore: "Revenue", moatScore: "Moat", riskScore: "Risk", investorScore: "Investor" };
    const radar = dims.map((d) => ({
      dim: labels[d],
      value: done.length ? Math.round(done.reduce((s, r) => s + (r[d] || 0), 0) / done.length) : 0,
    }));
    const bars = done.slice(0, 8).reverse().map((r) => ({ name: r.idea.name.slice(0, 12), score: r.overallScore || 0 }));
    return { avg, best, radar, bars, fund: done.filter((r) => r.verdict === "FUND").length };
  }, [done]);

  const remove = async (id: string) => {
    if (!confirm("Delete this report? This can't be undone.")) return;
    try {
      await apiClient(`/api/v1/reports/${id}`, { method: "DELETE" });
      toast.success("Report deleted");
      qc.invalidateQueries({ queryKey: ["reports"] });
      qc.invalidateQueries({ queryKey: ["me"] });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const firstName = me?.name?.split(" ")[0];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Workspace"
        title={
          <>
            {greeting()}
            {firstName ? <span className="text-white/50">, {firstName}</span> : null}
          </>
        }
        subtitle="Validate ideas, compare opportunities and turn the best one into an investor-ready plan."
        actions={
          <Button href="/validate/new" size="lg">
            <Plus className="h-4 w-4" /> New report
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Reports" value={isLoading ? "—" : data?.meta.total ?? 0} hint={`${done.length} completed`} icon={FileText} />
        <Stat label="Avg. viability" value={done.length ? stats.avg : "—"} hint="Across completed reports" icon={Gauge} accent="#A78BFA" />
        <Stat label="FUND verdicts" value={done.length ? stats.fund : "—"} hint="Ideas worth pursuing" icon={Trophy} accent="#FBBF24" />
        <Stat label="Credits" value={me ? me.credits.toLocaleString("en-IN") : "—"} hint={`${Math.floor((me?.credits ?? 0) / 100)} reports available`} icon={Zap} accent="#5EEAD4" />
      </div>

      {done.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-6">
            <CardHeader icon={Sparkles} title="Viability by idea" subtitle="Overall score of your latest completed reports" />
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.bars} margin={{ left: -20, right: 8 }}>
                  <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{ background: "#0c1211", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#fff" }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 2, 2]} maxBarSize={44}>
                    {stats.bars.map((b, i) => (
                      <Cell key={i} fill={scoreColor(b.score)} fillOpacity={0.85} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card className="p-6">
            <CardHeader icon={Gauge} title="Your portfolio profile" subtitle="Average dimension scores" />
            <div className="mt-2 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={stats.radar} outerRadius="72%">
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <PolarAngleAxis dataKey="dim" tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }} />
                  <Radar dataKey="value" stroke="#2EE59D" fill="#2EE59D" fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-lp-display text-lg font-bold text-white">Your reports</h2>
          {stats.best && (
            <Link href={`/report/${stats.best.id}`} className="hidden items-center gap-1.5 text-xs text-white/50 hover:text-white sm:flex">
              <Trophy className="h-3.5 w-3.5 text-amber-300" /> Top idea: <span className="font-semibold text-white">{stats.best.idea.name}</span>
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-[180px] rounded-[20px]" />
            ))}
          </div>
        ) : reports.length === 0 ? (
          <Card>
            <EmptyState
              icon={Lightbulb}
              title="Validate your first idea"
              body="Describe your startup idea in a few sentences. Our AI analysts will build a 14-section investor-grade report in about a minute."
              action={
                <Button href="/validate/new" size="lg">
                  <Rocket className="h-4 w-4" /> Start a report
                </Button>
              }
            />
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Link href="/validate/new" className="group">
              <Card className="grid h-full min-h-[180px] place-items-center border-dashed border-white/15 bg-transparent transition-colors hover:border-[#2EE59D]/50 hover:bg-[#2EE59D]/[0.03]">
                <div className="text-center">
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-[14px] bg-[#2EE59D]/10 text-[#2EE59D] transition-transform group-hover:scale-110">
                    <Plus className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-white">New report</p>
                  <p className="text-xs text-white/40">100 credits</p>
                </div>
              </Card>
            </Link>
            {reports.map((r, i) => (
              <ReportCard key={r.id} r={r} i={i} onDelete={remove} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
