import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { notFound, requireUser, route } from "@/lib/server/http";

export const dynamic = "force-dynamic";
type Ctx = { params: { id: string } };

export const GET = route<Ctx>(async (req, { params }) => {
  const user = await requireUser(req);
  const report = await db.report.findFirst({
    where: { id: params.id, userId: user.id, deletedAt: null },
    include: { idea: true },
  });
  if (!report) throw notFound("Report not found");
  return NextResponse.json(report);
});

export const DELETE = route<Ctx>(async (req, { params }) => {
  const user = await requireUser(req);
  const res = await db.report.updateMany({
    where: { id: params.id, userId: user.id, deletedAt: null },
    data: { deletedAt: new Date(), isPublic: false, shareToken: null },
  });
  if (res.count === 0) throw notFound("Report not found");
  return NextResponse.json({ ok: true });
});
