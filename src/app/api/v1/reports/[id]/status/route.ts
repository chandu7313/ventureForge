import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { notFound, requireUser, route } from "@/lib/server/http";
import { SECTIONS } from "@/lib/report/schema";
import { recoverStaleReports } from "@/lib/server/recovery";

export const dynamic = "force-dynamic";

/** Lightweight progress endpoint polled by the report workspace. */
export const GET = route<{ params: { id: string } }>(async (req, { params }) => {
  const user = await requireUser(req);
  await recoverStaleReports({ reportId: params.id, userId: user.id });
  const select = Object.fromEntries(SECTIONS.map((s) => [s.column, true]));
  const r = await db.report.findFirst({
    where: { id: params.id, userId: user.id, deletedAt: null },
    select: { status: true, completedSections: true, totalSections: true, failedSectionIds: true, errorMessage: true, updatedAt: true, ...select },
  });
  if (!r) throw notFound("Report not found");
  const done = SECTIONS.filter((s) => (r as any)[s.column] != null).map((s) => s.key);
  return NextResponse.json({
    status: r.status,
    completed: done.length,
    total: r.totalSections ?? SECTIONS.length,
    done,
    failed: r.failedSectionIds,
    error: r.errorMessage,
    updatedAt: r.updatedAt,
  });
});
