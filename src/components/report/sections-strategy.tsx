"use client";

import React, { useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { clsx } from "clsx";
import { ArrowRight, Compass, Flag, Layers, Megaphone, ShieldAlert } from "lucide-react";
import type { BusinessModelData, GtmData, RiskData, SwotData } from "@/lib/report/schema";
import { Badge, Bullets, Card, fmt, levelTone } from "@/components/app/ui";
import { CHART_COLORS, Item, Panel, SectionTitle, axisTick, tooltipStyle } from "./kit";

type Common = { onRegenerate?: () => void; regenerating?: boolean };

/* ── SWOT & PESTLE ────────────────────────────────────────────────── */
export function SwotSection({ data, ...rest }: { data: SwotData } & Common) {
  const quads = [
    { k: "Strengths", items: data.strengths, tone: "green" as const, cls: "from-emerald-400/[0.14]", letter: "S" },
    { k: "Weaknesses", items: data.weaknesses, tone: "amber" as const, cls: "from-amber-400/[0.12]", letter: "W" },
    { k: "Opportunities", items: data.opportunities, tone: "blue" as const, cls: "from-sky-400/[0.12]", letter: "O" },
    { k: "Threats", items: data.threats, tone: "red" as const, cls: "from-rose-500/[0.12]", letter: "T" },
  ];
  return (
    <div>
      <SectionTitle icon={Compass} title="SWOT & PESTLE" subtitle="Internal strengths and the external environment" {...rest} />
      <div className="grid gap-4 md:grid-cols-2">
        {quads.map((q, i) => (
          <Item key={q.k} i={i}>
            <Card className={`relative h-full overflow-hidden bg-gradient-to-br ${q.cls} to-transparent p-6`}>
              <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 select-none font-lp-display text-[120px] font-extrabold leading-none text-white/[0.04]">
                {q.letter}
              </span>
              <h3 className="mb-4 font-lp-display text-lg font-bold text-white">{q.k}</h3>
              <Bullets items={q.items} tone={q.tone} />
            </Card>
          </Item>
        ))}
      </div>
      {data.pestle.length > 0 && (
        <Item i={4} className="mt-4">
          <Panel title="PESTLE scan">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.pestle.map((p) => (
                <div key={p.factor} className="rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-lp-display text-sm font-bold text-white">{p.factor}</span>
                    <Badge tone={p.impact === "High" ? "violet" : p.impact === "Low" ? "gray" : "blue"}>{p.impact} impact</Badge>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/60">{p.insight}</p>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      )}
    </div>
  );
}

/* ── Business model ───────────────────────────────────────────────── */
const CANVAS: { k: keyof BusinessModelData["canvas"]; label: string; area: string }[] = [
  { k: "keyPartners", label: "Key partners", area: "lg:col-start-1 lg:row-start-1 lg:row-span-2" },
  { k: "keyActivities", label: "Key activities", area: "lg:col-start-2 lg:row-start-1" },
  { k: "keyResources", label: "Key resources", area: "lg:col-start-2 lg:row-start-2" },
  { k: "valuePropositions", label: "Value propositions", area: "lg:col-start-3 lg:row-start-1 lg:row-span-2" },
  { k: "customerRelationships", label: "Customer relationships", area: "lg:col-start-4 lg:row-start-1" },
  { k: "channels", label: "Channels", area: "lg:col-start-4 lg:row-start-2" },
  { k: "customerSegments", label: "Customer segments", area: "lg:col-start-5 lg:row-start-1 lg:row-span-2" },
];

export function BusinessModelSection({ data, ...rest }: { data: BusinessModelData } & Common) {
  return (
    <div>
      <SectionTitle icon={Layers} title="Business model" subtitle="How the business creates, delivers and captures value" {...rest} />
      {data.revenueModel && (
        <Item>
          <Card className="mb-4 flex flex-col gap-2 p-5 sm:flex-row sm:items-center">
            <Badge tone="green" className="self-start">Revenue model</Badge>
            <p className="text-[14.5px] text-white/75 sm:ml-2">{data.revenueModel}</p>
          </Card>
        </Item>
      )}
      <Item i={1}>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:grid-rows-[auto_auto_auto]">
          {CANVAS.map((c) => (
            <div
              key={c.k}
              className={clsx(
                "rounded-[16px] border border-white/[0.07] bg-white/[0.025] p-4",
                c.k === "valuePropositions" && "border-[#2EE59D]/30 bg-[#2EE59D]/[0.06]",
                c.area
              )}
            >
              <p className={clsx("mb-2.5 font-lp-mono text-[10px] uppercase tracking-wider", c.k === "valuePropositions" ? "text-[#2EE59D]" : "text-white/45")}>{c.label}</p>
              <ul className="space-y-1.5">
                {data.canvas[c.k].map((x, i) => (
                  <li key={i} className="text-[12.5px] leading-snug text-white/75">{x}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="rounded-[16px] border border-white/[0.07] bg-white/[0.025] p-4 sm:col-span-1 lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:col-end-3">
            <p className="mb-2.5 font-lp-mono text-[10px] uppercase tracking-wider text-rose-300/80">Cost structure</p>
            <ul className="space-y-1.5">{data.canvas.costStructure.map((x, i) => <li key={i} className="text-[12.5px] text-white/75">{x}</li>)}</ul>
          </div>
          <div className="rounded-[16px] border border-white/[0.07] bg-white/[0.025] p-4 lg:col-span-3 lg:col-start-3 lg:row-start-3">
            <p className="mb-2.5 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]/80">Revenue streams</p>
            <ul className="space-y-1.5">{data.canvas.revenueStreams.map((x, i) => <li key={i} className="text-[12.5px] text-white/75">{x}</li>)}</ul>
          </div>
        </div>
      </Item>

      {data.pricing.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {data.pricing.map((p, i) => (
            <Item key={p.tier + i} i={i + 2}>
              <Card className={clsx("h-full p-5", i === 1 && "border-[#2EE59D]/30")} glow={i === 1}>
                <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/45">{p.tier}</p>
                <p className="mt-1 font-lp-display text-2xl font-extrabold text-white">{/₹/.test(p.price) ? p.price : `₹${p.price}`}</p>
                <Bullets items={p.features} className="mt-4 [&_li]:text-[13px]" />
              </Card>
            </Item>
          ))}
        </div>
      )}

      {data.journey.length > 0 && (
        <Item i={5} className="mt-4">
          <Panel title="Customer journey">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
              {data.journey.map((j, i) => (
                <React.Fragment key={j.stage + i}>
                  <div className="flex-1 rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <p className="font-lp-mono text-[10px] uppercase tracking-wider" style={{ color: CHART_COLORS[i % CHART_COLORS.length] }}>
                      {String(i + 1).padStart(2, "0")} · {j.stage}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-snug text-white/80">{j.action}</p>
                    <p className="mt-1.5 text-[11px] text-white/40">via {j.touchpoint}</p>
                  </div>
                  {i < data.journey.length - 1 && <ArrowRight className="hidden h-4 w-4 shrink-0 self-center text-white/20 lg:block" />}
                </React.Fragment>
              ))}
            </div>
          </Panel>
        </Item>
      )}
    </div>
  );
}

/* ── Go-to-market ─────────────────────────────────────────────────── */
export function GtmSection({ data, ...rest }: { data: GtmData } & Common) {
  const [phase, setPhase] = useState(0);
  const p = data.phases[phase];
  return (
    <div>
      <SectionTitle icon={Megaphone} title="Go-to-market" subtitle="Positioning, channels and the first 90 days" {...rest} />
      <Item>
        <Card glow className="overflow-hidden p-6">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-[999px] bg-violet-500/20 blur-3xl" />
          {data.tagline && <p className="font-lp-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">&ldquo;{data.tagline}&rdquo;</p>}
          {data.positioning && <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-white/65">{data.positioning}</p>}
          {data.launchBudget > 0 && <Badge tone="violet" className="mt-4">Launch budget · {fmt.lakh(data.launchBudget)}</Badge>}
        </Card>
      </Item>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
        <Item i={1}>
          <Panel title="Channel budget mix" className="h-full">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.channels} layout="vertical" margin={{ left: 0, right: 16 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis type="category" dataKey="name" tick={axisTick} width={130} axisLine={false} tickLine={false} />
                  <Tooltip {...tooltipStyle} formatter={(v: number) => [`${v}%`, "Budget share"]} />
                  <Bar dataKey="budgetPct" radius={[0, 8, 8, 0]} maxBarSize={22}>
                    {data.channels.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </Item>
        <Item i={2}>
          <Panel title="Channel playbook" className="h-full">
            <div className="space-y-3">
              {data.channels.map((c, i) => (
                <div key={c.name} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-[999px]" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center justify-between gap-2 text-sm font-semibold text-white">
                      {c.name}
                      <span className="shrink-0 font-lp-mono text-[11px] font-normal text-white/45">CAC {c.cac}</span>
                    </p>
                    <p className="text-[12.5px] leading-snug text-white/50">{c.rationale}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>

      {p && (
        <Item i={3} className="mt-4">
          <Panel
            title="90-day launch plan"
            action={
              <div className="flex rounded-[10px] bg-white/[0.04] p-0.5">
                {data.phases.map((ph, i) => (
                  <button
                    key={ph.name}
                    onClick={() => setPhase(i)}
                    className={clsx("rounded-[8px] px-3 py-1 text-xs font-medium transition-colors", phase === i ? "bg-white text-black" : "text-white/55 hover:text-white")}
                  >
                    {ph.name}
                  </button>
                ))}
              </div>
            }
          >
            <div className="grid gap-5 md:grid-cols-[1fr_220px]">
              <div>
                <p className="font-lp-display text-lg font-bold text-white">{p.focus}</p>
                <Bullets items={p.actions} className="mt-3" />
              </div>
              <div className="rounded-[14px] border border-[#2EE59D]/20 bg-[#2EE59D]/[0.05] p-4">
                <p className="flex items-center gap-1.5 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">
                  <Flag className="h-3 w-3" /> Success metric
                </p>
                <p className="mt-1.5 text-sm font-medium text-white/85">{p.kpi}</p>
              </div>
            </div>
          </Panel>
        </Item>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Item i={4}>
          <Panel title="Launch campaigns" className="h-full">
            <div className="space-y-3">
              {data.campaigns.map((c) => (
                <div key={c.name} className="rounded-[12px] bg-white/[0.03] p-3.5">
                  <p className="text-sm font-semibold text-white">{c.name}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-white/55">{c.description}</p>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={5}>
          <Panel title="KPIs to track" className="h-full">
            <div className="divide-y divide-white/[0.06]">
              {data.kpis.map((k) => (
                <div key={k.metric} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="text-white/65">{k.metric}</span>
                  <span className="text-right font-semibold text-white">{k.target}</span>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>
    </div>
  );
}

/* ── Risks ────────────────────────────────────────────────────────── */
function heatSolid(l: number, i: number) {
  const s = l * i;
  return s >= 15 ? "bg-rose-400" : s >= 9 ? "bg-orange-300" : s >= 5 ? "bg-amber-200" : "bg-emerald-300";
}

function heat(l: number, i: number) {
  const s = l * i;
  return s >= 15 ? "bg-rose-500/70" : s >= 9 ? "bg-orange-400/55" : s >= 5 ? "bg-amber-300/40" : "bg-emerald-400/25";
}

export function RisksSection({ data, ...rest }: { data: RiskData } & Common) {
  const [hover, setHover] = useState<number | null>(null);
  const sorted = [...data.risks].sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact);
  return (
    <div>
      <SectionTitle icon={ShieldAlert} title="Risk analysis" subtitle="What could go wrong, how likely it is, and how to de-risk" {...rest} />
      <div className="grid gap-4 lg:grid-cols-[400px_1fr]">
        <Item>
          <Panel title="Risk heat matrix" action={<Badge tone={levelTone(data.overall)}>{data.overall} overall</Badge>} className="h-full">
            <div className="flex gap-2">
              <div className="flex flex-col justify-between py-1 text-[10px] text-white/35 [writing-mode:vertical-rl] rotate-180">Likelihood →</div>
              <div className="flex-1">
                <div className="grid grid-cols-5 gap-1.5">
                  {[5, 4, 3, 2, 1].map((l) =>
                    [1, 2, 3, 4, 5].map((im) => {
                      const here = sorted.map((r, idx) => ({ r, idx })).filter(({ r }) => r.likelihood === l && r.impact === im);
                      return (
                        <div key={`${l}-${im}`} className={clsx("relative grid aspect-square place-items-center rounded-[8px] transition-transform", heat(l, im), here.some((h) => h.idx === hover) && "scale-110 ring-2 ring-white")}>
                          {here.length > 0 && (
                            <span className="flex flex-wrap justify-center gap-0.5">
                              {here.map(({ idx }) => (
                                <span key={idx} className="grid h-5 w-5 place-items-center rounded-[999px] bg-black/60 font-lp-mono text-[10px] font-bold text-white">
                                  {idx + 1}
                                </span>
                              ))}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
                <p className="mt-2 text-center text-[10px] text-white/35">Impact →</p>
              </div>
            </div>
          </Panel>
        </Item>
        <Item i={1}>
          <Panel title="Risk register" className="h-full">
            <div className="space-y-2.5">
              {sorted.map((r, i) => {
                const sev = r.likelihood * r.impact;
                return (
                  <div
                    key={r.name + i}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    className="rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15"
                  >
                    <div className="flex items-start gap-3">
                      <span className={clsx("grid h-6 w-6 shrink-0 place-items-center rounded-[999px] font-lp-mono text-[11px] font-bold text-black", heatSolid(r.likelihood, r.impact))}>
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-white">{r.name}</p>
                          <Badge>{r.category}</Badge>
                          <span className="ml-auto font-lp-mono text-[11px] text-white/40">L{r.likelihood} × I{r.impact} = {sev}</span>
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-snug text-white/55">
                          <span className="font-semibold text-[#2EE59D]">Mitigation · </span>
                          {r.mitigation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </Item>
      </div>
    </div>
  );
}
