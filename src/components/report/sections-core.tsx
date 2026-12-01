"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { AlertTriangle, Banknote, CheckCircle2, Crosshair, Globe2, Lightbulb, Quote, Radar as RadarIcon, Target, TrendingUp, Users } from "lucide-react";
import type { CompetitorData, FinancialData, MarketData, PersonaData, SummaryData } from "@/lib/report/schema";
import { Badge, Bullets, Card, Meter, ScoreRing, fmt, levelTone, scoreColor, verdictTone } from "@/components/app/ui";
import { CHART_COLORS, Item, KV, Panel, Prose, SectionTitle, SourcesList, axisTick, tooltipStyle } from "./kit";

type Common = { onRegenerate?: () => void; regenerating?: boolean };

/* ── Overview ─────────────────────────────────────────────────────── */
export function OverviewSection({ data, ...rest }: { data: SummaryData } & Common) {
  const dims = [
    { k: "Market", v: data.scores.market },
    { k: "Revenue", v: data.scores.revenue },
    { k: "Moat", v: data.scores.moat },
    { k: "Risk (safety)", v: data.scores.risk },
    { k: "Investor appeal", v: data.scores.investor },
  ];
  return (
    <div>
      <SectionTitle icon={Lightbulb} title="Executive summary" subtitle="The investor-style verdict on your idea" {...rest} />
      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <Item>
          <Card glow className="h-full overflow-hidden p-6 sm:p-7">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-[999px] blur-3xl" style={{ background: `${scoreColor(data.scores.overall)}22` }} />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <ScoreRing value={data.scores.overall} size={140} stroke={11} label="Viability" />
              <div>
                <Badge tone={verdictTone(data.verdict)} className="!text-xs">
                  Verdict · {data.verdict}
                </Badge>
                <h3 className="mt-3 font-lp-display text-2xl font-extrabold leading-tight tracking-tight text-white">{data.headline}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{data.verdictReason}</p>
              </div>
            </div>
            <div className="mt-6 border-t border-white/[0.06] pt-5">
              <Prose>{data.summary}</Prose>
            </div>
          </Card>
        </Item>
        <Item i={1}>
          <Panel title="Score breakdown" className="h-full">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={dims} outerRadius="72%">
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <PolarAngleAxis dataKey="k" tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 10 }} />
                  <Radar dataKey="v" stroke="#2EE59D" fill="#2EE59D" fillOpacity={0.22} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2.5">
              {dims.map((d) => (
                <div key={d.k} className="flex items-center gap-3">
                  <span className="w-28 text-xs text-white/55">{d.k}</span>
                  <Meter value={d.v} className="flex-1" />
                  <span className="w-8 text-right font-lp-mono text-xs font-semibold" style={{ color: scoreColor(d.v) }}>
                    {d.v}
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Item i={2}>
          <Panel title={<span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#2EE59D]" />Strengths</span>} className="h-full">
            <Bullets items={data.strengths} />
          </Panel>
        </Item>
        <Item i={3}>
          <Panel title={<span className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-300" />Concerns</span>} className="h-full">
            <Bullets items={data.concerns} tone="amber" />
          </Panel>
        </Item>
        <Item i={4}>
          <Panel title={<span className="flex items-center gap-2"><Target className="h-4 w-4 text-violet-300" />Next steps</span>} className="h-full">
            <ol className="space-y-2.5">
              {data.nextSteps.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/70">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[6px] bg-violet-500/15 font-lp-mono text-[10px] font-bold text-violet-300">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </Panel>
        </Item>
      </div>
    </div>
  );
}

/* ── Market ───────────────────────────────────────────────────────── */
export function MarketSection({ data, ...rest }: { data: MarketData } & Common) {
  const funnel = [
    { label: "TAM", note: "Total addressable", s: data.tam, w: 100 },
    { label: "SAM", note: "Serviceable", s: data.sam, w: 72 },
    { label: "SOM", note: "Obtainable (3 yrs)", s: data.som, w: 44 },
  ];
  return (
    <div>
      <SectionTitle icon={Globe2} title="Market analysis" subtitle="Market size, growth and the forces shaping demand" sources={data.sources} {...rest} />
      <div className="grid gap-3 sm:grid-cols-4">
        <KV label="TAM" value={fmt.crore(data.tam.inrCr)} sub={data.tam.usdM ? fmt.usdM(data.tam.usdM) : undefined} />
        <KV label="SAM" value={fmt.crore(data.sam.inrCr)} sub={data.sam.usdM ? fmt.usdM(data.sam.usdM) : undefined} />
        <KV label="SOM" value={fmt.crore(data.som.inrCr)} sub={data.som.usdM ? fmt.usdM(data.som.usdM) : undefined} accent="#2EE59D" />
        <KV label="Market CAGR" value={`${data.cagr}%`} sub="Projected annual growth" accent="#A78BFA" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Item>
          <Panel title="Market funnel" className="h-full">
            <div className="space-y-3">
              {funnel.map((f, i) => (
                <div key={f.label} className="flex flex-col items-center">
                  <div
                    className="rounded-[14px] border border-[#2EE59D]/25 px-4 py-3 text-center"
                    style={{ width: `${f.w}%`, background: `rgba(46,229,157,${0.06 + i * 0.1})` }}
                  >
                    <p className="font-lp-mono text-[10px] uppercase tracking-wider text-white/60">{f.label} · {f.note}</p>
                    <p className="font-lp-display text-lg font-extrabold text-white">{fmt.crore(f.s.inrCr)}</p>
                  </div>
                  {f.s.rationale && <p className="mt-1.5 max-w-md text-center text-[11.5px] leading-snug text-white/40">{f.s.rationale}</p>}
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={1}>
          <Panel title="Market growth (₹ Cr)" className="h-full">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.growth} margin={{ left: 0, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="mkt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2EE59D" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#2EE59D" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="year" tick={axisTick} axisLine={false} tickLine={false} />
                  <YAxis tick={axisTick} axisLine={false} tickLine={false} width={60} tickFormatter={(v) => v.toLocaleString("en-IN")} />
                  <Tooltip {...tooltipStyle} formatter={(v: number) => [fmt.crore(v), "Market size"]} />
                  <Area type="monotone" dataKey="valueInrCr" stroke="#2EE59D" strokeWidth={2.5} fill="url(#mkt)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </Item>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Item i={2}>
          <Panel title="Analysis" className="h-full">
            <Prose>{data.analysis}</Prose>
            {data.icp && (
              <div className="mt-5 rounded-[14px] border border-[#2EE59D]/20 bg-[#2EE59D]/[0.05] p-4">
                <p className="flex items-center gap-2 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">
                  <Crosshair className="h-3.5 w-3.5" /> Ideal customer profile
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{data.icp}</p>
              </div>
            )}
          </Panel>
        </Item>
        <Item i={3}>
          <Panel title="Segments" className="h-full">
            <div className="flex items-center gap-4">
              <div className="h-36 w-36 shrink-0">
                <PieChart width={144} height={144}>
                    <Pie data={data.segments} dataKey="sharePct" nameKey="name" innerRadius="58%" outerRadius="95%" paddingAngle={3} stroke="none">
                      {data.segments.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip {...tooltipStyle} formatter={(v: number) => `${v}%`} />
                  </PieChart>
              </div>
              <div className="min-w-0 space-y-2.5">
                {data.segments.map((s, i) => (
                  <div key={s.name}>
                    <p className="flex items-center gap-2 text-sm font-medium text-white">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                      <span className="truncate">{s.name}</span>
                      <span className="ml-auto font-lp-mono text-xs text-white/50">{s.sharePct}%</span>
                    </p>
                    {s.description && <p className="mt-0.5 pl-[18px] text-[11.5px] leading-snug text-white/40">{s.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        </Item>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Item i={4}>
          <Panel title={<span className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-[#2EE59D]" />Tailwinds</span>} className="h-full">
            <Bullets items={data.tailwinds} />
          </Panel>
        </Item>
        <Item i={5}>
          <Panel title={<span className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-rose-300" />Headwinds</span>} className="h-full">
            <Bullets items={data.headwinds} tone="red" />
          </Panel>
        </Item>
      </div>
      <SourcesList sources={data.sources} />
    </div>
  );
}

/* ── Competitors ──────────────────────────────────────────────────── */
export function CompetitorsSection({ data, ideaName, ...rest }: { data: CompetitorData; ideaName: string } & Common) {
  const points = data.competitors.map((c) => ({ x: c.priceScore, y: c.qualityScore, z: c.threat === "High" ? 400 : c.threat === "Medium" ? 250 : 140, name: c.name, threat: c.threat }));
  return (
    <div>
      <SectionTitle icon={RadarIcon} title="Competitor intelligence" subtitle={`Who ${ideaName} is up against, and where the gaps are`} sources={data.sources} {...rest} />
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Item>
          <Panel title="Positioning map" className="h-full">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" dataKey="x" domain={[0, 10]} tick={axisTick} name="Price" label={{ value: "Price →", position: "insideBottom", offset: -10, fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                  <YAxis type="number" dataKey="y" domain={[0, 10]} tick={axisTick} name="Quality" label={{ value: "Quality →", angle: -90, position: "insideLeft", fill: "rgba(255,255,255,0.4)", fontSize: 11 }} width={50} />
                  <ZAxis type="number" dataKey="z" range={[80, 420]} />
                  <Tooltip
                    {...tooltipStyle}
                    cursor={{ strokeDasharray: "3 3", stroke: "rgba(255,255,255,0.2)" }}
                    content={({ payload }) =>
                      payload?.[0] ? (
                        <div className="rounded-[10px] border border-white/10 bg-[#0c1211] px-3 py-2 text-xs text-white">
                          <p className="font-semibold">{(payload[0].payload as any).name}</p>
                          <p className="text-white/50">Price {(payload[0].payload as any).x}/10 · Quality {(payload[0].payload as any).y}/10</p>
                        </div>
                      ) : null
                    }
                  />
                  <Scatter data={points}>
                    {points.map((p, i) => (
                      <Cell key={i} fill={p.threat === "High" ? "#FB7185" : p.threat === "Medium" ? "#FBBF24" : "#5EEAD4"} fillOpacity={0.75} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-1 flex gap-4 text-[11px] text-white/45">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[999px] bg-rose-400" />High threat</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[999px] bg-amber-300" />Medium</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-[999px] bg-teal-300" />Low</span>
            </div>
          </Panel>
        </Item>
        <Item i={1}>
          <Panel title="Your edge" className="h-full">
            {data.positioning && <Prose>{data.positioning}</Prose>}
            <p className="mb-2 mt-5 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">Differentiators</p>
            <Bullets items={data.differentiators} />
            <p className="mb-2 mt-5 font-lp-mono text-[10px] uppercase tracking-wider text-violet-300">Market gaps</p>
            <Bullets items={data.gaps} tone="violet" />
          </Panel>
        </Item>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {data.competitors.map((c, i) => (
          <Item key={c.name + i} i={i + 2}>
            <Card className="h-full p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-lp-display text-[17px] font-bold text-white">{c.name}</p>
                  <p className="mt-0.5 text-xs text-white/45">{[c.type, c.funding, c.pricing].filter(Boolean).join(" · ")}</p>
                </div>
                <Badge tone={levelTone(c.threat)}>{c.threat} threat</Badge>
              </div>
              {c.description && <p className="mt-3 text-[13px] leading-relaxed text-white/60">{c.description}</p>}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1.5 font-lp-mono text-[10px] uppercase tracking-wider text-white/35">Strengths</p>
                  <Bullets items={c.strengths} className="[&_li]:text-[12.5px]" />
                </div>
                <div>
                  <p className="mb-1.5 font-lp-mono text-[10px] uppercase tracking-wider text-white/35">Weaknesses</p>
                  <Bullets items={c.weaknesses} tone="red" className="[&_li]:text-[12.5px]" />
                </div>
              </div>
            </Card>
          </Item>
        ))}
      </div>
      <SourcesList sources={data.sources} />
    </div>
  );
}

/* ── Personas ─────────────────────────────────────────────────────── */
const personaHues = ["from-[#2EE59D]/30 to-teal-500/10", "from-violet-500/30 to-fuchsia-500/10", "from-amber-400/30 to-orange-500/10", "from-sky-400/30 to-indigo-500/10"];

export function PersonasSection({ data, ...rest }: { data: PersonaData } & Common) {
  return (
    <div>
      <SectionTitle icon={Users} title="Customer personas" subtitle="The people who will actually pay for this" {...rest} />
      <div className="grid gap-4 lg:grid-cols-3">
        {data.personas.map((p, i) => (
          <Item key={p.name + i} i={i}>
            <Card className="h-full overflow-hidden">
              <div className={`bg-gradient-to-br ${personaHues[i % personaHues.length]} p-5`}>
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-black/30 font-lp-display text-lg font-extrabold text-white ring-1 ring-white/15">
                    {p.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-lp-display text-[16px] font-bold text-white">{p.name}</p>
                    <p className="truncate text-xs text-white/65">{[p.age && `${p.age} yrs`, p.occupation].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.location && <Badge>{p.location}</Badge>}
                  {p.income && <Badge>{p.income}</Badge>}
                </div>
              </div>
              <div className="space-y-4 p-5">
                {p.quote && (
                  <blockquote className="relative rounded-[12px] bg-white/[0.03] p-3 pl-9 text-[13px] italic leading-relaxed text-white/70">
                    <Quote className="absolute left-3 top-3 h-4 w-4 text-white/20" />
                    {p.quote}
                  </blockquote>
                )}
                {p.bio && <p className="text-[13px] leading-relaxed text-white/55">{p.bio}</p>}
                <div>
                  <p className="mb-1.5 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">Goals</p>
                  <Bullets items={p.goals} className="[&_li]:text-[12.5px]" />
                </div>
                <div>
                  <p className="mb-1.5 font-lp-mono text-[10px] uppercase tracking-wider text-rose-300">Pain points</p>
                  <Bullets items={p.painPoints} tone="red" className="[&_li]:text-[12.5px]" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.channels.map((c) => (
                    <Badge key={c} tone="blue">{c}</Badge>
                  ))}
                </div>
                {p.willingnessToPay && (
                  <div className="flex items-center justify-between rounded-[12px] border border-white/[0.07] px-3 py-2.5">
                    <span className="text-xs text-white/45">Willing to pay</span>
                    <span className="text-sm font-semibold text-[#2EE59D]">{p.willingnessToPay}</span>
                  </div>
                )}
              </div>
            </Card>
          </Item>
        ))}
      </div>
    </div>
  );
}

/* ── Financials ───────────────────────────────────────────────────── */
export function FinancialSection({ data, ...rest }: { data: FinancialData } & Common) {
  const u = data.unitEconomics;
  const chart = data.projections.map((p) => ({ ...p, name: `Y${p.year}` }));
  return (
    <div>
      <SectionTitle icon={Banknote} title="Financial model" subtitle="5-year projections, unit economics and capital needs (₹ Lakh unless noted)" {...rest} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KV label="Startup capital" value={fmt.lakh(data.startupCost.total)} sub="One-time setup" />
        <KV label="Monthly burn" value={fmt.lakh(data.monthlyBurn)} sub="Pre break-even" />
        <KV label="Break-even" value={`Month ${data.breakEvenMonth}`} accent="#2EE59D" sub={`~${(data.breakEvenMonth / 12).toFixed(1)} years`} />
        <KV label="Year-5 revenue" value={fmt.lakh(data.projections[data.projections.length - 1]?.revenue || 0)} accent="#A78BFA" />
      </div>

      <Item className="mt-4">
        <Panel title="Revenue, costs & profit">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chart} margin={{ left: 0, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2EE59D" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#2EE59D" stopOpacity={0.35} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" tick={axisTick} axisLine={false} tickLine={false} />
                <YAxis tick={axisTick} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => `${v}`} />
                <Tooltip {...tooltipStyle} formatter={(v: number, n: string) => [fmt.lakh(v), n]} />
                <Legend wrapperStyle={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }} />
                <Bar dataKey="revenue" name="Revenue" fill="url(#rev)" radius={[6, 6, 0, 0]} maxBarSize={42} />
                <Bar dataKey="costs" name="Costs" fill="rgba(255,255,255,0.18)" radius={[6, 6, 0, 0]} maxBarSize={42} />
                <Line dataKey="profit" name="Profit" stroke="#A78BFA" strokeWidth={2.5} dot={{ r: 4, fill: "#A78BFA" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </Item>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Item i={1}>
          <Panel title="Unit economics" className="h-full">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Avg. order", fmt.inr(u.avgOrderValue)],
                ["CAC", fmt.inr(u.cac)],
                ["LTV", fmt.inr(u.ltv)],
                ["LTV : CAC", `${u.ltvCacRatio.toFixed(1)}×`],
                ["Gross margin", `${u.grossMarginPct}%`],
                ["Payback", `${u.paybackMonths} mo`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[12px] bg-white/[0.03] p-3">
                  <p className="text-[11px] text-white/40">{k}</p>
                  <p className="mt-0.5 font-lp-display text-base font-bold text-white">{v}</p>
                </div>
              ))}
            </div>
            <p className={`mt-3 text-xs ${u.ltvCacRatio >= 3 ? "text-[#2EE59D]" : "text-amber-300"}`}>
              {u.ltvCacRatio >= 3 ? "Healthy — LTV:CAC above the 3× benchmark." : "Below the 3× LTV:CAC benchmark — watch acquisition costs."}
            </p>
          </Panel>
        </Item>
        <Item i={2}>
          <Panel title="Setup cost breakdown" className="h-full">
            <div className="space-y-3">
              {data.startupCost.breakdown.map((b, i) => (
                <div key={b.item}>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-white/65">{b.item}</span>
                    <span className="font-semibold text-white">{fmt.lakh(b.amount)}</span>
                  </div>
                  <Meter value={b.amount} max={Math.max(...data.startupCost.breakdown.map((x) => x.amount), 1)} color={CHART_COLORS[i % CHART_COLORS.length]} className="mt-1.5" />
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={3}>
          <Panel title="Year-3 scenarios" className="h-full">
            <div className="space-y-3">
              {data.scenarios.map((s, i) => (
                <div key={s.name} className="rounded-[12px] border border-white/[0.07] p-3">
                  <div className="flex items-center justify-between">
                    <Badge tone={i === 0 ? "amber" : i === 1 ? "green" : "violet"}>{s.name}</Badge>
                    <span className="font-lp-display text-base font-bold text-white">{fmt.lakh(s.year3Revenue)}</span>
                  </div>
                  {s.note && <p className="mt-1.5 text-xs leading-snug text-white/45">{s.note}</p>}
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>

      {data.assumptions.length > 0 && (
        <Item i={4} className="mt-4">
          <Panel title="Key assumptions">
            <Bullets items={data.assumptions} tone="blue" className="grid gap-x-8 sm:grid-cols-2 [&>li]:mb-0" />
          </Panel>
        </Item>
      )}
    </div>
  );
}
