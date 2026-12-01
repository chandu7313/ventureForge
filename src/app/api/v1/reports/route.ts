import { NextResponse } from "next/server";
import { Industry } from "@prisma/client";
import { db } from "@/lib/db";
import { REPORT_CREDIT_COST } from "@/lib/server/env";
import { HttpError, rateLimit, readJson, requireUser, route, v } from "@/lib/server/http";
import { runInBackground } from "@/lib/server/background";
import { generateReport } from "@/lib/ai/orchestrator";
import { aiConfigured } from "@/lib/ai/providers";
import { TOTAL_SECTIONS } from "@/lib/report/schema";
import { recoverStaleReports } from "@/lib/server/recovery";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

const INDUSTRIES = Object.values(Industry);
const GEOS = ["INDIA_TIER1", "INDIA_TIER2_3", "PAN_INDIA", "SOUTH_ASIA", "SOUTHEAST_ASIA", "GLOBAL"] as const;

export const GET = route(async (req) => {
  const user = await requireUser(req);
  const url = new URL(req.url);
  const page = v.int(url.searchParams.get("page"), "page", { min: 1, max: 1000, fallback: 1 });
  const limit = v.int(url.searchParams.get("limit"), "limit", { min: 1, max: 100, fallback: 20 });
  const where = { userId: user.id, deletedAt: null };
  await recoverStaleReports({ userId: user.id });

  const [items, total] = await Promise.all([
    db.report.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, status: true, createdAt: true, updatedAt: true, overallScore: true, marketScore: true, revenueScore: true,
        moatScore: true, riskScore: true, investorScore: true, verdict: true, completedSections: true, totalSections: true,
        isPublic: true, idea: { select: { id: true, name: true, industry: true, problem: true, stage: true, budget: true } },
      },
    }),
    db.report.count({ where }),
  ]);
  return NextResponse.json({ items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } });
});

export const POST = route(async (req) => {
  const user = await requireUser(req);
  await rateLimit(`report:create:${user.id}`, 6, 60 * 60_000);
  if (!aiConfigured()) throw new HttpError(503, "AI generation is temporarily unavailable. Please try again later.");

  const body = await readJson(req);
  const ideaInput = {
    name: v.str(body.name, "Startup name", { min: 2, max: 80 })!,
    problem: v.str(body.problem ?? body.description, "Idea description", { min: 30, max: 2000 })!,
    targetUsers: v.str(body.targetUsers ?? body.targetAudience, "Target customers", { min: 3, max: 300 })!,
    industry: v.oneOf(body.industry, INDUSTRIES, "OTHER") as Industry,
    geography: v.oneOf(body.geography, GEOS, "PAN_INDIA"),
    stage: v.oneOf(body.stage, ["IDEA", "MVP", "GROWTH"] as const, "IDEA").toLowerCase(),
    teamSize: v.int(body.teamSize, "Team size", { min: 1, max: 500, fallback: 1 }),
    budget: v.str(body.budget, "Budget", { max: 40, optional: true }) || "< ₹5L",
    state: v.str(body.state, "State", { max: 60, optional: true }),
    businessType: v.str(body.businessType, "Business type", { max: 40, optional: true }),
    primarySkill: v.str(body.primarySkill, "Primary skill", { max: 60, optional: true }),
  };

  const report = await db.$transaction(async (tx) => {
    const charged = await tx.user.updateMany({
      where: { id: user.id, credits: { gte: REPORT_CREDIT_COST } },
      data: { credits: { decrement: REPORT_CREDIT_COST }, reportsThisMonth: { increment: 1 } },
    });
    if (charged.count === 0) {
      throw new HttpError(402, `You need ${REPORT_CREDIT_COST} credits to generate a report. Top up on the Billing page.`);
    }
    const idea = await tx.idea.create({ data: { ...ideaInput, userId: user.id } });
    const created = await tx.report.create({
      data: { userId: user.id, ideaId: idea.id, status: "PENDING", reportType: "BUSINESS_DNA", totalSections: TOTAL_SECTIONS },
    });
    await tx.usageLog.create({ data: { userId: user.id, action: "report.create", metadata: { reportId: created.id, credits: REPORT_CREDIT_COST } } });
    return created;
  });

  runInBackground(() => generateReport(report.id));
  return NextResponse.json({ id: report.id, reportId: report.id }, { status: 201 });
});
