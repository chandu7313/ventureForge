import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUser, route } from "@/lib/server/http";
import { normalize } from "@/lib/report/schema";

export const dynamic = "force-dynamic";

/** Every competitor surfaced across the user's completed reports. */
export const GET = route(async (req) => {
  const user = await requireUser(req);
  const reports = await db.report.findMany({
    where: { userId: user.id, deletedAt: null, status: "DONE" },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, competitorData: true, idea: { select: { name: true, industry: true } } },
  });
  const items = reports.flatMap((r) =>
    r.competitorData
      ? normalize.competitors(r.competitorData).competitors.map((c) => ({ ...c, reportId: r.id, ideaName: r.idea.name, industry: r.idea.industry }))
      : []
  );
  return NextResponse.json({ items });
});
