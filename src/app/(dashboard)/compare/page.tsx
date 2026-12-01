"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Legend } from "recharts";
import { GitCompareArrows, Sparkles, Trophy } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { useReports } from "@/hooks/useReports";
import { Badge, Button, Card, CardHeader, EASE, EmptyState, PageHeader, ScoreRing, fmt, inputCls, verdictTone } from "@/components/app/ui";

type Side = { id: string; name: string; industry: string; verdict: string; scores?: Record<string, number>; tamInrCr?: number; cagr?: number; startupCostLakh?: number; breakEvenMonth?: number; year3RevenueLakh?: number; ltvCac?: number; overallRisk?: string };
type Result = { a: Side; b: Side; analysis: { winner: "A" | "B"; confidence: number; summary: string; recommendation: string; dimensions: { name: string; a: number; b: number; note: string }[] } };

export default function ComparePage() {
  const { data } = useReports(100);
  const done = useMemo(() => (data?.items ?? []).filter((r) => r.status === "DONE"), [data]);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [run, setRun] = useState<[string, string] | null>(null);

  const result = useQuery<Result>({
    queryKey: ["compare", run],
    queryFn: () => apiClient(`/api/v1/reports/compare?reportAId=${run![0]}&reportBId=${run![1]}`),
    enabled: !!run,
    staleTime: Infinity,
  });

  const r = result.data;
  const radar = r?.analysis.dimensions.map((d) => ({ dim: d.name, A: d.a, B: d.b })) ?? [];
  const rows: [string, (s: Side) => string][] = [
    ["Overall score", (s) => String(s.scores?.overall ?? "—")],
    ["Verdict", (s) => s.verdict ?? "—"],
    ["TAM", (s) => (s.tamInrCr ? fmt.crore(s.tamInrCr) : "—")],
    ["Market CAGR", (s) => (s.cagr ? `${s.cagr}%` : "—")],
    ["Startup capital", (s) => (s.startupCostLakh ? fmt.lakh(s.startupCostLakh) : "—")],
    ["Break-even", (s) => (s.breakEvenMonth ? `Month ${s.breakEvenMonth}` : "—")],
    ["Year-3 revenue", (s) => (s.year3RevenueLakh ? fmt.lakh(s.year3RevenueLakh) : "—")],
    ["LTV : CAC", (s) => (s.ltvCac ? `${s.ltvCac.toFixed(1)}×` : "—")],
    ["Overall risk", (s) => s.overallRisk ?? "—"],
  ];

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Decision engine" title="Compare ideas" subtitle="Put two validated ideas head-to-head. An AI investment committee recommends which one to pursue." />

      {done.length < 2 ? (
        <Card>
          <EmptyState icon={GitCompareArrows} title="You need two completed reports" body="Generate reports for at least two ideas, then come back to compare them side by side." action={<Button href="/validate/new">Create a report</Button>} />
        </Card>
      ) : (
        <Card className="p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto] md:items-end">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-[#2EE59D]">Idea A</span>
              <select className={inputCls} value={a} onChange={(e) => setA(e.target.value)}>
                <option value="" className="bg-[#0c1211]">Select a report</option>
                {done.filter((x) => x.id !== b).map((x) => <option key={x.id} value={x.id} className="bg-[#0c1211]">{x.idea.name} ({x.overallScore})</option>)}
              </select>
            </label>
            <span className="hidden pb-2.5 text-center font-lp-mono text-xs text-white/30 md:block">VS</span>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-violet-300">Idea B</span>
              <select className={inputCls} value={b} onChange={(e) => setB(e.target.value)}>
                <option value="" className="bg-[#0c1211]">Select a report</option>
                {done.filter((x) => x.id !== a).map((x) => <option key={x.id} value={x.id} className="bg-[#0c1211]">{x.idea.name} ({x.overallScore})</option>)}
              </select>
            </label>
            <Button disabled={!a || !b} loading={result.isFetching} onClick={() => setRun([a, b])}>
              <Sparkles className="h-4 w-4" /> Compare
            </Button>
          </div>
          {result.isError && <p className="mt-3 text-sm text-rose-300">{(result.error as Error).message}</p>}
        </Card>
      )}

      {r && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: EASE, duration: 0.5 }} className="space-y-4">
          <Card glow className="overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[18px] bg-amber-300/15 text-amber-300">
                <Trophy className="h-8 w-8" />
              </span>
              <div className="flex-1">
                <p className="font-lp-mono text-[11px] uppercase tracking-[0.18em] text-white/45">AI recommendation · {r.analysis.confidence}% confidence</p>
                <p className="mt-1 font-lp-display text-3xl font-extrabold tracking-tight text-white">
                  Pursue <span className={r.analysis.winner === "A" ? "text-[#2EE59D]" : "text-violet-300"}>{r.analysis.winner === "A" ? r.a.name : r.b.name}</span>
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/60">{r.analysis.summary}</p>
              </div>
            </div>
            {r.analysis.recommendation && <p className="mt-5 rounded-[14px] border border-white/10 bg-white/[0.03] p-4 text-sm text-white/75"><span className="font-semibold text-[#2EE59D]">Next move · </span>{r.analysis.recommendation}</p>}
          </Card>

          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <Card className="p-6">
              <CardHeader title="Dimension scores" subtitle="0–10, scored by the AI committee" />
              <div className="mt-2 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radar} outerRadius="70%">
                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
                    <PolarAngleAxis dataKey="dim" tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }} />
                    <Radar name={r.a.name} dataKey="A" stroke="#2EE59D" fill="#2EE59D" fillOpacity={0.2} strokeWidth={2} />
                    <Radar name={r.b.name} dataKey="B" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.2} strokeWidth={2} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="p-6">
              <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-6 gap-y-0">
                <span />
                {[r.a, r.b].map((s, i) => (
                  <Link key={s.id} href={`/report/${s.id}`} className="flex flex-col items-center gap-2 pb-4 text-center">
                    <ScoreRing value={s.scores?.overall ?? 0} size={64} stroke={6} />
                    <span className={`max-w-[120px] truncate text-sm font-semibold ${i === 0 ? "text-[#2EE59D]" : "text-violet-300"}`}>{s.name}</span>
                  </Link>
                ))}
                {rows.map(([label, get]) => (
                  <React.Fragment key={label}>
                    <span className="border-t border-white/[0.06] py-2.5 text-[13px] text-white/50">{label}</span>
                    {[r.a, r.b].map((s) => (
                      <span key={s.id} className="border-t border-white/[0.06] py-2.5 text-center text-[13px] font-semibold text-white">
                        {label === "Verdict" ? <Badge tone={verdictTone(get(s))}>{get(s)}</Badge> : get(s)}
                      </span>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {r.analysis.dimensions.map((d) => (
              <Card key={d.name} className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">{d.name}</p>
                  <p className="font-lp-mono text-xs"><span className="text-[#2EE59D]">{d.a}</span> <span className="text-white/30">vs</span> <span className="text-violet-300">{d.b}</span></p>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-snug text-white/50">{d.note}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
