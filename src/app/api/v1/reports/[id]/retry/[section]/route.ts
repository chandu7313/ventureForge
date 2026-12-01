import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { REPORT_CREDIT_COST } from "@/lib/server/env";
import { HttpError, badRequest, notFound, rateLimit, requireUser, route } from "@/lib/server/http";
import { runInBackground } from "@/lib/server/background";
import { generateReport, regenerateSection } from "@/lib/ai/orchestrator";
import { SECTION_BY_KEY, type SectionKey } from "@/lib/report/schema";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * POST /reports/:id/retry/:section
 *  - section = a section key → regenerate that section (free, rate limited)
 *  - section = "all"         → re-run a FAILED report (charges credits again; they were refunded on failure)
 */
export const POST = route<{ params: { id: string; section: string } }>(async (req, { params }) => {
  const user = await requireUser(req);
  const report = await db.report.findFirst({ where: { id: params.id, userId: user.id, deletedAt: null } });
  if (!report) throw notFound("Report not found");
  if (report.status === "PROCESSING" || report.status === "PENDING") {
    throw new HttpError(409, "This report is still being generated");
  }

  if (params.section === "all") {
    if (report.status !== "FAILED") throw badRequest("Only failed reports can be fully re-run. Regenerate individual sections instead.");
    await rateLimit(`report:create:${user.id}`, 6, 60 * 60_000);
    const charged = await db.user.updateMany({
      where: { id: user.id, credits: { gte: REPORT_CREDIT_COST } },
      data: { credits: { decrement: REPORT_CREDIT_COST } },
    });
    if (charged.count === 0) throw new HttpError(402, `You need ${REPORT_CREDIT_COST} credits to re-run this report.`);
    runInBackground(() => generateReport(report.id));
    return NextResponse.json({ ok: true, mode: "full" }, { status: 202 });
  }

  const key = params.section as SectionKey;
  if (!SECTION_BY_KEY[key]) throw badRequest("Unknown section");
  await rateLimit(`section:${user.id}`, 12, 60 * 60_000);
  await regenerateSection(report.id, key);
  return NextResponse.json({ ok: true, mode: "section", section: key });
});
