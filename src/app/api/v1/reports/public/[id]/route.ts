import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { notFound, route } from "@/lib/server/http";
import { SECTIONS } from "@/lib/report/schema";

export const dynamic = "force-dynamic";

/** Public, read-only view of a report the owner explicitly shared. `id` is the share token. */
export const GET = route<{ params: { id: string } }>(async (_req, { params }) => {
  if (!params.id || params.id.length < 16) throw notFound("This shared report doesn't exist or is no longer public");
  const report = await db.report.findFirst({
    where: { shareToken: params.id, isPublic: true, deletedAt: null, status: "DONE" },
    select: {
      id: true, createdAt: true, overallScore: true, marketScore: true, revenueScore: true, moatScore: true, riskScore: true,
      investorScore: true, verdict: true,
      idea: { select: { name: true, problem: true, industry: true, targetUsers: true, stage: true, budget: true, geography: true } },
      ...Object.fromEntries(SECTIONS.map((s) => [s.column, true])),
    },
  });
  if (!report) throw notFound("This shared report doesn't exist or is no longer public");
  return NextResponse.json(report);
});
