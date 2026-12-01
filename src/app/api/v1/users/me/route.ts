import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { publicUser, readJson, requireUser, route, v } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  const user = await requireUser(req);
  const [reports, done] = await Promise.all([
    db.report.count({ where: { userId: user.id, deletedAt: null } }),
    db.report.count({ where: { userId: user.id, deletedAt: null, status: "DONE" } }),
  ]);
  return NextResponse.json({ ...publicUser(user), stats: { reports, completedReports: done } });
});

export const PATCH = route(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req);
  const name = v.str(body.name, "Name", { min: 2, max: 80, optional: true });
  const updated = await db.user.update({ where: { id: user.id }, data: { ...(name ? { name } : {}) } });
  return NextResponse.json(publicUser(updated));
});

export const DELETE = route(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req);
  if (body.confirm !== user.email) {
    return NextResponse.json({ message: "Type your email address to confirm account deletion" }, { status: 400 });
  }
  await db.user.delete({ where: { id: user.id } });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("token", "", { path: "/", maxAge: 0 });
  return res;
});
