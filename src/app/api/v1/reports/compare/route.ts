import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { HttpError, badRequest, notFound, rateLimit, requireUser, route } from "@/lib/server/http";
import { generateJSON } from "@/lib/ai/providers";
import { readSections } from "@/lib/report/schema";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

function brief(r: any) {
  const s = readSections(r);
  return {
    name: r.idea.name,
    industry: r.idea.industry,
    verdict: r.verdict,
    scores: s.summary?.scores,
    tamInrCr: s.market?.tam.inrCr,
    cagr: s.market?.cagr,
    startupCostLakh: s.financial?.startupCost.total,
    breakEvenMonth: s.financial?.breakEvenMonth,
    year3RevenueLakh: s.financial?.projections[2]?.revenue,
    ltvCac: s.financial?.unitEconomics.ltvCacRatio,
    overallRisk: s.risks?.overall,
    competitors: s.competitors?.competitors.length,
  };
}

export const GET = route(async (req) => {
  const user = await requireUser(req);
  const url = new URL(req.url);
  const a = url.searchParams.get("reportAId") || url.searchParams.get("a");
  const b = url.searchParams.get("reportBId") || url.searchParams.get("b");
  if (!a || !b || a === b) throw badRequest("Pick two different reports to compare");

  const reports = await db.report.findMany({
    where: { id: { in: [a, b] }, userId: user.id, deletedAt: null },
    include: { idea: true },
  });
  if (reports.length !== 2) throw notFound("One of those reports was not found");
  const [ra, rb] = [reports.find((r) => r.id === a)!, reports.find((r) => r.id === b)!];
  if (ra.status !== "DONE" || rb.status !== "DONE") throw new HttpError(409, "Both reports must be finished before comparing");

  const cached = await db.comparison.findFirst({
    where: { userId: user.id, OR: [{ reportAId: a, reportBId: b }, { reportAId: b, reportBId: a }], createdAt: { gt: ra.updatedAt > rb.updatedAt ? ra.updatedAt : rb.updatedAt } },
    orderBy: { createdAt: "desc" },
  });

  let analysis = cached?.analysis as any;
  if (!analysis) {
    await rateLimit(`compare:${user.id}`, 10, 60 * 60_000);
    const { data } = await generateJSON(
      "You are a pragmatic Indian early-stage VC comparing two startup ideas for the same founder.",
      `Idea A: ${JSON.stringify(brief(ra))}
Idea B: ${JSON.stringify(brief(rb))}

Return JSON: { "winner": "A"|"B", "confidence": number (0-100), "summary": string (3 sentences),
"dimensions": [{ "name": "Market"|"Revenue"|"Moat"|"Risk"|"Capital efficiency"|"Speed to market", "a": number (0-10), "b": number (0-10), "note": string }] (6),
"recommendation": string (2 sentences, what the founder should do next) }`
    );
    analysis = {
      winner: data?.winner === "B" ? "B" : "A",
      confidence: Math.max(0, Math.min(100, Number(data?.confidence) || 60)),
      summary: String(data?.summary || ""),
      dimensions: (Array.isArray(data?.dimensions) ? data.dimensions : []).slice(0, 6).map((d: any) => ({
        name: String(d?.name || ""), a: Math.max(0, Math.min(10, Number(d?.a) || 0)), b: Math.max(0, Math.min(10, Number(d?.b) || 0)), note: String(d?.note || ""),
      })),
      recommendation: String(data?.recommendation || ""),
    };
    await db.comparison.create({
      data: { userId: user.id, reportAId: a, reportBId: b, winner: analysis.winner === "A" ? a : b, analysis },
    });
  }

  return NextResponse.json({ a: { id: ra.id, ...brief(ra) }, b: { id: rb.id, ...brief(rb) }, analysis });
});
