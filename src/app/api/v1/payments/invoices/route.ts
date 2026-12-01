import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUser, route } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  const user = await requireUser(req);
  const items = await db.payment.findMany({
    where: { userId: user.id, status: { in: ["captured", "failed", "refunded"] } },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, razorpayOrderId: true, razorpayPaymentId: true, amount: true, currency: true, pack: true, credits: true, status: true, createdAt: true },
  });
  return NextResponse.json({ items });
});
