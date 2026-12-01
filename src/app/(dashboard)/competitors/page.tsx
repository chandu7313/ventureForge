"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { CartesianGrid, Cell, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { clsx } from "clsx";
import { Radar, Search } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import type { Competitor } from "@/lib/report/schema";
import { Badge, Button, Card, CardHeader, EmptyState, PageHeader, Skeleton, inputCls, levelTone } from "@/components/app/ui";

type Item = Competitor & { reportId: string; ideaName: string; industry: string };
const COLORS = ["#2EE59D", "#A78BFA", "#5EEAD4", "#FBBF24", "#F472B6", "#60A5FA"];

export default function CompetitorsPage() {
  const { data, isLoading } = useQuery<{ items: Item[] }>({ queryKey: ["competitors"], queryFn: () => apiClient("/api/v1/competitors") });
  const [q, setQ] = useState("");
  const [idea, setIdea] = useState("all");
  const [threat, setThreat] = useState("all");
  const items = data?.items ?? [];
  const ideas = useMemo(() => Array.from(new Set(items.map((i) => i.ideaName))), [items]);
  const filtered = items.filter(
    (c) =>
      (idea === "all" || c.ideaName === idea) &&
      (threat === "all" || c.threat === threat) &&
      (!q || `${c.name} ${c.description}`.toLowerCase().includes(q.toLowerCase()))
  );
  const colorOf = (name: string) => COLORS[Math.max(0, ideas.indexOf(name)) % COLORS.length];

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Market intelligence" title="Competitor radar" subtitle="Every competitor our AI has mapped across your ideas, in one place." />

      {isLoading ? (
        <Skeleton className="h-[420px] rounded-[20px]" />
      ) : items.length === 0 ? (
        <Card>
          <EmptyState icon={Radar} title="No competitors mapped yet" body="Complete a report and its competitor intelligence will show up here." action={<Button href="/validate/new">Create a report</Button>} />
        </Card>
      ) : (
        <>
          <Card className="p-6">
            <CardHeader icon={Radar} title="Price vs quality landscape" subtitle={`${filtered.length} competitors · bubble size = threat level`} />
            <div className="mt-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" dataKey="priceScore" domain={[0, 10]} tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} label={{ value: "Price →", position: "insideBottom", offset: -10, fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                  <YAxis type="number" dataKey="qualityScore" domain={[0, 10]} tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} width={40} />
                  <ZAxis type="number" dataKey="z" range={[80, 420]} />
                  <Tooltip
                    content={({ payload }) => {
                      const p = payload?.[0]?.payload as Item | undefined;
                      return p ? (
                        <div className="rounded-[10px] border border-white/10 bg-[#0c1211] px-3 py-2 text-xs text-white">
                          <p className="font-semibold">{p.name}</p>
                          <p className="text-white/50">vs {p.ideaName}</p>
                        </div>
                      ) : null;
                    }}
                  />
                  <Scatter data={filtered.map((c) => ({ ...c, z: c.threat === "High" ? 400 : c.threat === "Medium" ? 240 : 120 }))}>
                    {filtered.map((c, i) => (
                      <Cell key={i} fill={colorOf(c.ideaName)} fillOpacity={0.7} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap gap-3">
              {ideas.map((n) => (
                <span key={n} className="flex items-center gap-1.5 text-xs text-white/55">
                  <span className="h-2.5 w-2.5 rounded-[999px]" style={{ background: colorOf(n) }} /> {n}
                </span>
              ))}
            </div>
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input className={clsx(inputCls, "pl-9")} placeholder="Search competitors…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <select className={clsx(inputCls, "sm:w-56")} value={idea} onChange={(e) => setIdea(e.target.value)}>
              <option value="all" className="bg-[#0c1211]">All ideas</option>
              {ideas.map((n) => <option key={n} value={n} className="bg-[#0c1211]">{n}</option>)}
            </select>
            <select className={clsx(inputCls, "sm:w-40")} value={threat} onChange={(e) => setThreat(e.target.value)}>
              {["all", "High", "Medium", "Low"].map((t) => <option key={t} value={t} className="bg-[#0c1211]">{t === "all" ? "Any threat" : `${t} threat`}</option>)}
            </select>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((c, i) => (
              <Card key={`${c.reportId}-${c.name}-${i}`} className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-lp-display text-[16px] font-bold text-white">{c.name}</p>
                    <p className="text-xs text-white/40">{[c.type, c.pricing].filter(Boolean).join(" · ")}</p>
                  </div>
                  <Badge tone={levelTone(c.threat)}>{c.threat}</Badge>
                </div>
                <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-white/55">{c.description}</p>
                <Link href={`/report/${c.reportId}?tab=competitors`} className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/45 hover:text-white">
                  <span className="h-2 w-2 rounded-[999px]" style={{ background: colorOf(c.ideaName) }} /> Competes with {c.ideaName}
                </Link>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
