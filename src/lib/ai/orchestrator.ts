import type { Idea, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { REPORT_CREDIT_COST } from "@/lib/server/env";
import { generateJSON } from "./providers";
import { researchFor, resolveCitations, sourcesBlock, type ResearchSource } from "./research";
import { SECTIONS, SECTION_BY_KEY, TOTAL_SECTIONS, normalize, type SectionKey } from "@/lib/report/schema";

const CONCURRENCY = 4;
import { STALE_MS } from "@/lib/server/recovery";
const MIN_SECTIONS_FOR_SUCCESS = 9;

const SYSTEM = `You are VentureForge AI — a senior startup analyst, ex-McKinsey and ex-VC, specialising in the Indian market.
Your analysis is specific to the idea in front of you, quantitatively grounded, and honest (you call out weak ideas).
Never use placeholder values, lorem ipsum, or generic filler. Use Indian context (₹, Indian cities, regulations, platforms) unless the geography says otherwise.`;

export function ideaContext(idea: Idea) {
  return [
    `Startup name: ${idea.name}`,
    `Problem / idea: ${idea.problem}`,
    `Target customers: ${idea.targetUsers}`,
    `Industry: ${idea.industry.replace(/_/g, " ")}`,
    `Geography: ${idea.geography.replace(/_/g, " ")}${idea.state ? ` (state: ${idea.state})` : ""}`,
    `Stage: ${idea.stage}`,
    `Team size: ${idea.teamSize}`,
    `Budget: ${idea.budget}`,
    idea.businessType ? `Business type: ${idea.businessType}` : "",
    idea.primarySkill ? `Founder's primary skill: ${idea.primarySkill}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function sectionPrompt(key: SectionKey, idea: Idea, digest?: string, sources: ResearchSource[] = []) {
  const def = SECTION_BY_KEY[key];
  const cite = sources.length
    ? `\nAlso include "sources": number[] — the numbers of the research sources your figures and claims rely on.`
    : "";
  return `${ideaContext(idea)}

TASK — ${def.title}: ${def.focus}
${digest ? `\nFindings from the other sections of this report:\n${digest}\n` : ""}${sourcesBlock(sources)}
Return JSON with exactly this shape (types and counts are instructions, not values to copy):
${def.shape}${cite}`;
}

/** Compact digest of finished sections, fed to the executive summary. */
function digestFrom(report: Record<string, any>) {
  const lines: string[] = [];
  const m = report.marketData ? normalize.market(report.marketData) : null;
  if (m) lines.push(`Market: TAM ₹${m.tam.inrCr} Cr, SAM ₹${m.sam.inrCr} Cr, SOM ₹${m.som.inrCr} Cr, CAGR ${m.cagr}%. ${m.analysis}`);
  const c = report.competitorData ? normalize.competitors(report.competitorData) : null;
  if (c) lines.push(`Competitors: ${c.competitors.map((x) => `${x.name} (${x.threat} threat)`).join(", ")}. Gaps: ${c.gaps.join("; ")}`);
  const f = report.financialData ? normalize.financial(report.financialData) : null;
  if (f) lines.push(`Financials: startup cost ₹${f.startupCost.total}L, burn ₹${f.monthlyBurn}L/mo, break-even month ${f.breakEvenMonth}, Y3 revenue ₹${f.projections[2]?.revenue ?? "?"}L, LTV:CAC ${f.unitEconomics.ltvCacRatio.toFixed?.(1)}`);
  const r = report.riskData ? normalize.risks(report.riskData) : null;
  if (r) lines.push(`Risks (${r.overall} overall): ${r.risks.slice(0, 4).map((x) => `${x.name} L${x.likelihood}/I${x.impact}`).join(", ")}`);
  const s = report.swotData ? normalize.swot(report.swotData) : null;
  if (s) lines.push(`SWOT — strengths: ${s.strengths.slice(0, 3).join("; ")}. Threats: ${s.threats.slice(0, 3).join("; ")}`);
  return lines.join("\n");
}

/* ── Self-correcting validation ─────────────────────────────────────
 * Grounded numbers often arrive in mixed units ("₹11.6 lakh crore", "$140B").
 * Implausible output is sent back to the model with the specific problems once,
 * then repaired deterministically as a last resort.                         */
const INR_CR_PER_USD_M = 8.3;
const MAX_TAM_CR = 2_00_00_000; // ₹200 lakh crore ≈ 60% of India's GDP — no startup TAM is bigger

type Market = ReturnType<typeof normalize.market>;

function marketIssues(m: Market): string[] {
  const issues: string[] = [];
  if (m.tam.inrCr > MAX_TAM_CR) {
    issues.push(`TAM of ₹${m.tam.inrCr.toLocaleString("en-IN")} Cr is implausibly large (India's GDP is ~₹3,30,00,000 Cr). Recheck unit conversion and size spend on THIS product only.`);
  }
  if (!(m.som.inrCr <= m.sam.inrCr && m.sam.inrCr <= m.tam.inrCr)) issues.push("SOM ≤ SAM ≤ TAM must hold.");
  const sizes: [string, Market["tam"]][] = [["TAM", m.tam], ["SAM", m.sam], ["SOM", m.som]];
  for (const [label, v] of sizes) {
    if (v.inrCr > 0 && v.usdM > 0) {
      const ratio = v.inrCr / v.usdM;
      if (ratio < 6 || ratio > 11) issues.push(`${label}: ₹${v.inrCr} Cr and $${v.usdM}M are inconsistent — usdM must equal inrCr ÷ 8.3.`);
    }
  }
  return issues;
}

function repairMarket(m: Market): Market {
  // The usual failure is a lakh/crore slip: scale down by powers of 10 until plausible.
  while (m.tam.inrCr > MAX_TAM_CR) {
    m.tam.inrCr = Math.round(m.tam.inrCr / 10);
    m.sam.inrCr = Math.round(m.sam.inrCr / 10);
    m.som.inrCr = Math.round(m.som.inrCr / 10);
    m.growth = m.growth.map((g) => ({ ...g, valueInrCr: Math.round(g.valueInrCr / 10) }));
  }
  const [tam, sam, som] = [m.tam.inrCr, m.sam.inrCr, m.som.inrCr].sort((a, b) => b - a);
  m.tam.inrCr = tam;
  m.sam.inrCr = sam;
  m.som.inrCr = som;
  for (const v of [m.tam, m.sam, m.som]) v.usdM = Math.round(v.inrCr / INR_CR_PER_USD_M);
  return m;
}

async function runSection(reportId: string, idea: Idea, key: SectionKey, digest?: string, sources: ResearchSource[] = []) {
  const def = SECTION_BY_KEY[key];
  const prompt = sectionPrompt(key, idea, digest, sources);
  let { data, tokens } = await generateJSON(SYSTEM, prompt);

  if (key === "market") {
    const issues = marketIssues(normalize.market(data));
    if (issues.length) {
      console.warn(`[report ${reportId}] market self-check failed, asking for a correction:`, issues);
      const feedback = [
        prompt,
        "",
        "Your previous answer was:",
        JSON.stringify(data).slice(0, 4000),
        "",
        "It has these problems:",
        ...issues.map((i) => `- ${i}`),
        "Return the corrected JSON.",
      ].join("\n");
      const retry = await generateJSON(SYSTEM, feedback).catch(() => null);
      if (retry) {
        tokens += retry.tokens;
        data = retry.data;
      }
    }
  }

  // Citations are resolved against what we actually retrieved — the model can't invent URLs.
  const withSources = sources.length ? { ...data, sources: resolveCitations(data?.sources, sources) } : { ...data, sources: [] };
  let clean = (normalize as any)[key](withSources);
  if (key === "market" && marketIssues(clean).length) clean = repairMarket(clean);
  const update: Prisma.ReportUpdateInput = {
    [def.column]: clean,
    completedSections: { increment: 1 },
    tokensUsed: { increment: tokens },
  };
  if (key === "summary") {
    Object.assign(update, {
      overallScore: clean.scores.overall,
      marketScore: clean.scores.market,
      revenueScore: clean.scores.revenue,
      moatScore: clean.scores.moat,
      riskScore: clean.scores.risk,
      investorScore: clean.scores.investor,
      ideaScore: clean.scores.overall,
      verdict: clean.verdict,
    });
  }
  await db.report.update({ where: { id: reportId }, data: update });
}

async function pool<T>(items: T[], limit: number, fn: (t: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(limit, queue.length) }, async () => {
      while (queue.length) await fn(queue.shift()!);
    })
  );
}

/** Atomically claim a report for generation so it never runs twice concurrently. */
async function claim(reportId: string) {
  const res = await db.report.updateMany({
    where: {
      id: reportId,
      OR: [
        { status: { in: ["PENDING", "FAILED"] } },
        { status: "PROCESSING", updatedAt: { lt: new Date(Date.now() - STALE_MS) } },
      ],
    },
    data: { status: "PROCESSING", completedSections: 0, failedSectionIds: [], totalSections: TOTAL_SECTIONS, errorMessage: null },
  });
  return res.count === 1;
}

export async function generateReport(reportId: string) {
  if (!(await claim(reportId))) return;
  const started = Date.now();
  const report = await db.report.findUnique({ where: { id: reportId }, include: { idea: true } });
  if (!report) return;

  const failed: SectionKey[] = [];
  const parallel = SECTIONS.filter((s) => s.key !== "summary").map((s) => s.key);
  const research = await researchFor(report.idea, parallel);
  const researched = Object.values(research).reduce((n, list) => n + (list?.length ?? 0), 0);

  await pool(parallel, CONCURRENCY, async (key) => {
    try {
      await runSection(reportId, report.idea, key, undefined, research[key] ?? []);
    } catch (err) {
      failed.push(key);
      console.error(`[report ${reportId}] section ${key} failed:`, err instanceof Error ? err.message : err);
      await db.report.update({ where: { id: reportId }, data: { failedSectionIds: { push: key } } }).catch(() => {});
    }
  });

  try {
    const fresh = await db.report.findUnique({ where: { id: reportId } });
    await runSection(reportId, report.idea, "summary", digestFrom(fresh || {}));
  } catch (err) {
    failed.push("summary");
    console.error(`[report ${reportId}] summary failed:`, err);
    await db.report.update({ where: { id: reportId }, data: { failedSectionIds: { push: "summary" } } }).catch(() => {});
  }

  const succeeded = TOTAL_SECTIONS - failed.length;
  const ok = succeeded >= MIN_SECTIONS_FOR_SUCCESS && !failed.includes("summary");

  await db.$transaction(async (tx) => {
    // Only finalise if we still own the run — stale-run recovery may already have failed + refunded it.
    const owned = await tx.report.updateMany({
      where: { id: reportId, status: "PROCESSING" },
      data: {
        status: ok ? "DONE" : "FAILED",
        generationTimeMs: Date.now() - started,
        errorMessage: ok ? null : "Our AI analysts couldn't finish this report. Your credits have been refunded — please try again.",
      },
    });
    if (owned.count === 0) return;
    if (!ok) {
      await tx.user.update({ where: { id: report.userId }, data: { credits: { increment: REPORT_CREDIT_COST } } });
      await tx.usageLog.create({ data: { userId: report.userId, action: "credits.refund", metadata: { reportId, credits: REPORT_CREDIT_COST } } });
    }
  });
  await db.usageLog.create({
    data: { userId: report.userId, action: ok ? "report.done" : "report.failed", metadata: { reportId, failed, ms: Date.now() - started, webSources: researched } },
  });
}

/** Regenerate a single section of an existing report in place. */
export async function regenerateSection(reportId: string, key: SectionKey) {
  const report = await db.report.findUnique({ where: { id: reportId }, include: { idea: true } });
  if (!report) return;
  const digest = key === "summary" ? digestFrom(report) : undefined;
  const research = await researchFor(report.idea, [key]);
  await runSection(reportId, report.idea, key, digest, research[key] ?? []);
  const wasFailed = report.failedSectionIds.includes(key);
  const remainingFailures = report.failedSectionIds.filter((k) => k !== key);
  await db.report.update({
    where: { id: reportId },
    data: {
      failedSectionIds: remainingFailures,
      completedSections: Math.min(TOTAL_SECTIONS, (report.completedSections ?? 0) + (wasFailed ? 1 : 0)),
      ...(report.status === "FAILED" && remainingFailures.length <= TOTAL_SECTIONS - MIN_SECTIONS_FOR_SUCCESS && !remainingFailures.includes("summary")
        ? { status: "DONE", errorMessage: null }
        : {}),
    },
  });
}
