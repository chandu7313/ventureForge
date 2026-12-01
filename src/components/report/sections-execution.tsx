"use client";

import React, { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { clsx } from "clsx";
import { motion } from "framer-motion";
import { Briefcase, CalendarClock, ChevronLeft, ChevronRight, ExternalLink, Gavel, Landmark, Presentation, Rocket, Server, Star, Wrench } from "lucide-react";
import type { ComplianceData, FundingData, OperationsData, RoadmapData, TeamData } from "@/lib/report/schema";
import { Badge, Bullets, Card, EASE, fmt, goodLevelTone } from "@/components/app/ui";
import { CHART_COLORS, Item, KV, Panel, Prose, SectionTitle, SourcesList, tooltipStyle } from "./kit";

type Common = { onRegenerate?: () => void; regenerating?: boolean };

/* ── Legal & compliance ───────────────────────────────────────────── */
export function ComplianceSection({ data, ...rest }: { data: ComplianceData } & Common) {
  return (
    <div>
      <SectionTitle icon={Gavel} title="Legal & compliance" subtitle="Entity structure, registrations and taxes for India" sources={data.sources} {...rest} />
      <Item>
        <Card glow className="p-6">
          <Badge tone="green">Recommended structure</Badge>
          <p className="mt-3 font-lp-display text-2xl font-extrabold text-white">{data.recommendedStructure}</p>
          {data.reasoning && <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-white/60">{data.reasoning}</p>}
        </Card>
      </Item>

      {data.structures.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {data.structures.map((s, i) => (
            <Item key={s.type + i} i={i + 1}>
              <Card className={clsx("h-full p-5", s.recommended && "border-[#2EE59D]/35")}>
                <div className="flex items-start justify-between gap-2">
                  <p className="font-lp-display text-[15px] font-bold text-white">{s.type}</p>
                  {s.recommended && <Star className="h-4 w-4 fill-[#2EE59D] text-[#2EE59D]" />}
                </div>
                {s.setupCost && <p className="mt-0.5 text-xs text-white/45">Setup · {s.setupCost}</p>}
                <p className="mb-1.5 mt-4 font-lp-mono text-[10px] uppercase tracking-wider text-[#2EE59D]">Pros</p>
                <Bullets items={s.pros} className="[&_li]:text-[12.5px]" />
                <p className="mb-1.5 mt-3 font-lp-mono text-[10px] uppercase tracking-wider text-rose-300">Cons</p>
                <Bullets items={s.cons} tone="red" className="[&_li]:text-[12.5px]" />
              </Card>
            </Item>
          ))}
        </div>
      )}

      <Item i={4} className="mt-4">
        <Panel title="Registrations & licences checklist">
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">
                  <th className="px-2 pb-3 font-normal">Registration</th>
                  <th className="px-2 pb-3 font-normal">Authority</th>
                  <th className="px-2 pb-3 font-normal">Cost</th>
                  <th className="px-2 pb-3 font-normal">Timeline</th>
                  <th className="px-2 pb-3 font-normal" />
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {data.registrations.map((r, i) => (
                  <tr key={r.name + i} className="align-top">
                    <td className="px-2 py-3">
                      <p className="font-medium text-white">{r.name}</p>
                      <Badge tone={r.mandatory ? "amber" : "gray"} className="mt-1">{r.mandatory ? "Mandatory" : "Optional"}</Badge>
                    </td>
                    <td className="px-2 py-3 text-white/60">{r.authority}</td>
                    <td className="px-2 py-3 text-white/60">{r.cost}</td>
                    <td className="px-2 py-3 text-white/60">{r.timeline}</td>
                    <td className="px-2 py-3 text-right">
                      {r.link && (
                        <a href={r.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#2EE59D] hover:underline">
                          Portal <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </Item>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Item i={5}>
          <Panel title="Taxes" className="h-full">
            <div className="space-y-3">
              {data.taxes.map((t) => (
                <div key={t.name} className="flex items-start justify-between gap-4 rounded-[12px] bg-white/[0.03] p-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    {t.notes && <p className="mt-0.5 text-[12px] leading-snug text-white/45">{t.notes}</p>}
                  </div>
                  <span className="shrink-0 font-lp-display text-base font-bold text-[#2EE59D]">{t.rate}</span>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={6}>
          <Panel title="Ongoing compliance calendar" className="h-full">
            <div className="divide-y divide-white/[0.06]">
              {data.ongoing.map((o) => (
                <div key={o.task} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="text-white/70">{o.task}</span>
                  <Badge tone="blue">{o.frequency}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>
      <SourcesList sources={data.sources} />
    </div>
  );
}

/* ── Team ─────────────────────────────────────────────────────────── */
export function TeamSection({ data, ...rest }: { data: TeamData } & Common) {
  const phases = Array.from(new Set(data.hiring.map((h) => h.phase)));
  const monthly = data.hiring.reduce((s, h) => s + h.monthlySalary, 0);
  return (
    <div>
      <SectionTitle icon={Briefcase} title="Team & hiring" subtitle="Founding roles and a phased hiring roadmap" {...rest} />
      <div className="grid gap-4 md:grid-cols-3">
        {data.founders.map((f, i) => (
          <Item key={f.role + i} i={i}>
            <Card className="h-full p-5">
              <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-gradient-to-br from-[#2EE59D]/30 to-violet-500/20 font-lp-display text-sm font-extrabold text-white">
                {f.role.split(/\s|\//).map((w) => w[0]).join("").slice(0, 3).toUpperCase()}
              </span>
              <p className="mt-3 font-lp-display text-[16px] font-bold text-white">{f.role}</p>
              {f.focus && <p className="mt-0.5 text-xs text-white/45">{f.focus}</p>}
              <Bullets items={f.responsibilities} className="mt-3 [&_li]:text-[12.5px]" />
            </Card>
          </Item>
        ))}
      </div>

      <Item i={3} className="mt-4">
        <Panel title="Hiring roadmap" action={monthly > 0 ? <Badge tone="violet">Full-team payroll ≈ {fmt.inr(monthly)}/mo</Badge> : undefined}>
          <div className="grid gap-4 lg:grid-cols-3">
            {phases.map((ph, pi) => (
              <div key={ph}>
                <p className="mb-3 flex items-center gap-2 font-lp-mono text-[11px] uppercase tracking-wider text-white/50">
                  <span className="h-2 w-2 rounded-[999px]" style={{ background: CHART_COLORS[pi] }} /> {ph}
                </p>
                <div className="space-y-2.5">
                  {data.hiring.filter((h) => h.phase === ph).map((h, i) => (
                    <div key={h.role + i} className="rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">{h.role}</p>
                        <Badge tone={h.priority === "High" ? "violet" : h.priority === "Medium" ? "blue" : "gray"}>{h.priority} priority</Badge>
                      </div>
                      <p className="mt-1 text-xs text-[#2EE59D]">{fmt.inr(h.monthlySalary)}/month</p>
                      {h.why && <p className="mt-1.5 text-[12px] leading-snug text-white/45">{h.why}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </Item>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Item i={4}>
          <Panel title="Advisors to recruit" className="h-full">
            <div className="space-y-3">
              {data.advisors.map((a) => (
                <div key={a.type} className="rounded-[12px] bg-white/[0.03] p-3">
                  <p className="text-sm font-semibold text-white">{a.type}</p>
                  <p className="mt-0.5 text-[12.5px] text-white/50">{a.why}</p>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={5}>
          <Panel title="Culture principles" className="h-full">
            <Bullets items={data.culture} tone="violet" />
          </Panel>
        </Item>
      </div>
    </div>
  );
}

/* ── Operations & tech ────────────────────────────────────────────── */
export function OperationsSection({ data, ...rest }: { data: OperationsData } & Common) {
  const equipmentTotal = data.equipment.reduce((s, e) => s + e.cost, 0);
  return (
    <div>
      <SectionTitle icon={Server} title="Operations & technology" subtitle="What it takes to run the business day to day" {...rest} />
      <div className="grid gap-3 sm:grid-cols-3">
        <KV label="Workspace" value={data.workspace.type || "—"} sub={data.workspace.location} />
        <KV label="Workspace cost" value={data.workspace.monthlyCost ? `${fmt.inr(data.workspace.monthlyCost)}/mo` : "—"} />
        <KV label="Equipment budget" value={equipmentTotal ? fmt.inr(equipmentTotal) : "—"} accent="#2EE59D" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Item>
          <Panel title="Technology stack" className="h-full">
            <div className="space-y-3">
              {data.techStack.map((t) => (
                <div key={t.layer} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <span className="w-32 shrink-0 font-lp-mono text-[11px] uppercase tracking-wider text-white/45">{t.layer}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {t.tools.map((tool) => (
                      <span key={tool} className="rounded-[8px] border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-white/80">{tool}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
        <Item i={1}>
          <Panel title="Equipment & setup" className="h-full">
            <div className="divide-y divide-white/[0.06]">
              {data.equipment.map((e) => (
                <div key={e.item} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                  <span className="flex items-center gap-2 text-white/70"><Wrench className="h-3.5 w-3.5 text-white/30" />{e.item}</span>
                  <span className="font-semibold text-white">{fmt.inr(e.cost)}</span>
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>

      <Item i={2} className="mt-4">
        <Panel title="Suppliers & vendors">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {data.suppliers.map((s) => (
              <div key={s.category} className="rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-sm font-semibold text-white">{s.category}</p>
                <div className="mt-2 flex flex-wrap gap-1">{s.examples.map((x) => <Badge key={x} tone="blue">{x}</Badge>)}</div>
                {s.notes && <p className="mt-2 text-[12px] leading-snug text-white/45">{s.notes}</p>}
              </div>
            ))}
          </div>
        </Panel>
      </Item>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {data.sops.map((sop, i) => (
          <Item key={sop.title} i={i + 3}>
            <Panel title={sop.title} className="h-full">
              <ol className="space-y-2">
                {sop.steps.map((st, j) => (
                  <li key={j} className="flex gap-2.5 text-[12.5px] leading-snug text-white/65">
                    <span className="font-lp-mono text-[11px] text-[#2EE59D]">{String(j + 1).padStart(2, "0")}</span>
                    {st}
                  </li>
                ))}
              </ol>
            </Panel>
          </Item>
        ))}
      </div>
    </div>
  );
}

/* ── Funding & pitch ──────────────────────────────────────────────── */
export function FundingSection({ data, ...rest }: { data: FundingData } & Common) {
  const [slide, setSlide] = useState(0);
  const s = data.pitchDeck[slide];
  return (
    <div>
      <SectionTitle icon={Landmark} title="Funding & pitch" subtitle="How much to raise, from whom, and how to tell the story" sources={data.sources} {...rest} />
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Item>
          <Panel title="Capital plan" className="h-full">
            <div className="flex items-center gap-5">
              <div className="relative h-40 w-40 shrink-0">
                <PieChart width={160} height={160}>
                    <Pie data={data.useOfFunds} dataKey="pct" nameKey="category" innerRadius="62%" outerRadius="95%" paddingAngle={3} stroke="none">
                      {data.useOfFunds.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip {...tooltipStyle} formatter={(v: number) => `${v}%`} />
                  </PieChart>
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                  <div>
                    <p className="font-lp-display text-lg font-extrabold text-white">{fmt.lakh(data.totalRequired)}</p>
                    <p className="text-[10px] text-white/40">to raise</p>
                  </div>
                </div>
              </div>
              <div className="min-w-0 space-y-2">
                {data.useOfFunds.map((u, i) => (
                  <p key={u.category} className="flex items-center gap-2 text-[13px] text-white/70">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                    <span className="truncate">{u.category}</span>
                    <span className="ml-auto font-lp-mono text-xs text-white/45">{u.pct}%</span>
                  </p>
                ))}
              </div>
            </div>
            {data.runwayMonths > 0 && <p className="mt-4 rounded-[12px] bg-white/[0.03] px-3 py-2 text-xs text-white/55">Buys roughly <span className="font-semibold text-white">{data.runwayMonths} months</span> of runway.</p>}
          </Panel>
        </Item>
        <Item i={1}>
          <Panel title="Funding options" className="h-full">
            <div className="space-y-2.5">
              {data.options.map((o) => (
                <div key={o.name} className="rounded-[14px] border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white">{o.name}</p>
                    <Badge tone="blue">{o.type}</Badge>
                    <Badge tone={goodLevelTone(o.suitability)}>{o.suitability} fit</Badge>
                    <span className="ml-auto text-xs font-semibold text-[#2EE59D]">{o.amount}</span>
                  </div>
                  {o.notes && <p className="mt-1.5 text-[12.5px] leading-snug text-white/50">{o.notes}</p>}
                </div>
              ))}
            </div>
          </Panel>
        </Item>
      </div>

      {s && (
        <Item i={2} className="mt-4">
          <Panel
            title={<span className="flex items-center gap-2"><Presentation className="h-4 w-4 text-violet-300" />Pitch deck outline</span>}
            action={<span className="font-lp-mono text-xs text-white/40">{slide + 1} / {data.pitchDeck.length}</span>}
          >
            <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-br from-[#0d1a16] via-[#0a0f0e] to-[#14102a] p-8 sm:p-12">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-[999px] bg-[#2EE59D]/15 blur-3xl" />
              <motion.div key={slide} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE59D]">Slide {String(slide + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-lp-display text-3xl font-extrabold tracking-tight text-white">{s.title}</h3>
                <Bullets items={s.points} className="mt-5 max-w-2xl [&_li]:text-[15px]" />
              </motion.div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button onClick={() => setSlide((x) => Math.max(0, x - 1))} disabled={slide === 0} className="grid h-9 w-9 place-items-center rounded-[10px] border border-white/10 text-white/70 disabled:opacity-30 hover:bg-white/[0.06]" aria-label="Previous slide">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {data.pitchDeck.map((_, i) => (
                  <button key={i} onClick={() => setSlide(i)} className={clsx("h-1.5 rounded-[999px] transition-all", i === slide ? "w-6 bg-[#2EE59D]" : "w-1.5 bg-white/20 hover:bg-white/40")} aria-label={`Slide ${i + 1}`} />
                ))}
              </div>
              <button onClick={() => setSlide((x) => Math.min(data.pitchDeck.length - 1, x + 1))} disabled={slide === data.pitchDeck.length - 1} className="grid h-9 w-9 place-items-center rounded-[10px] border border-white/10 text-white/70 disabled:opacity-30 hover:bg-white/[0.06]" aria-label="Next slide">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </Panel>
        </Item>
      )}
      <SourcesList sources={data.sources} />
    </div>
  );
}

/* ── Launch roadmap ───────────────────────────────────────────────── */
const catTone: Record<string, "green" | "violet" | "blue" | "amber" | "red" | "gray"> = {
  Legal: "amber", Product: "violet", Marketing: "blue", Operations: "green", Finance: "red", Hiring: "gray",
};

export function RoadmapSection({ data, ...rest }: { data: RoadmapData } & Common) {
  return (
    <div>
      <SectionTitle icon={Rocket} title="Launch roadmap" subtitle="A dependency-ordered plan for your first six months" {...rest} />
      <div className="relative">
        <div aria-hidden className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-[#2EE59D] via-violet-400 to-transparent" />
        <div className="space-y-5">
          {data.phases.map((p, i) => (
            <Item key={p.name + i} i={i} className="relative pl-14">
              <span className="absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-[999px] border border-white/10 bg-[#0b1110] font-lp-display text-sm font-extrabold text-[#2EE59D] shadow-[0_0_20px_-4px_#2EE59D]">
                {i + 1}
              </span>
              <Card className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-lp-display text-lg font-bold text-white">{p.name}</p>
                  <Badge tone="green"><CalendarClock className="h-3 w-3" />{p.timeline}</Badge>
                </div>
                {p.goal && <Prose>{p.goal}</Prose>}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {p.tasks.map((t, j) => (
                    <div key={j} className="flex items-start gap-2.5 rounded-[12px] bg-white/[0.03] p-3">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-[5px] border border-white/20" />
                      <div className="min-w-0">
                        <p className="text-[13px] leading-snug text-white/80">{t.task}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {t.category && <Badge tone={catTone[t.category] || "gray"}>{t.category}</Badge>}
                          {t.owner && <span className="text-[11px] text-white/40">· {t.owner}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Item>
          ))}
        </div>
      </div>
    </div>
  );
}
