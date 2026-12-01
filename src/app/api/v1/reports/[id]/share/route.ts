import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db } from "@/lib/db";
import { env } from "@/lib/server/env";
import { HttpError, notFound, requireUser, route } from "@/lib/server/http";

type Ctx = { params: { id: string } };

function shareUrl(req: Request, token: string) {
  const origin = env.isProd ? env.appUrl : new URL(req.url).origin;
  return `${origin}/share/${token}`;
}

export const POST = route<Ctx>(async (req, { params }) => {
  const user = await requireUser(req);
  const report = await db.report.findFirst({ where: { id: params.id, userId: user.id, deletedAt: null } });
  if (!report) throw notFound("Report not found");
  if (report.status !== "DONE") throw new HttpError(409, "You can share a report once it has finished generating");

  const token = report.shareToken || randomBytes(18).toString("base64url");
  await db.report.update({ where: { id: report.id }, data: { shareToken: token, isPublic: true, sharedAt: new Date() } });
  return NextResponse.json({ shareUrl: shareUrl(req, token), isPublic: true });
});

export const DELETE = route<Ctx>(async (req, { params }) => {
  const user = await requireUser(req);
  const res = await db.report.updateMany({
    where: { id: params.id, userId: user.id },
    data: { isPublic: false, shareToken: null, sharedAt: null },
  });
  if (res.count === 0) throw notFound("Report not found");
  return NextResponse.json({ isPublic: false });
});
