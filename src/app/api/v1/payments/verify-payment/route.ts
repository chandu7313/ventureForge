import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { HttpError, badRequest, readJson, requireUser, route } from "@/lib/server/http";
import { fulfilPayment, verifyCheckoutSignature } from "@/lib/server/payments";

export const POST = route(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req);
  const orderId = String(body.razorpay_order_id || "");
  const paymentId = String(body.razorpay_payment_id || "");
  const signature = String(body.razorpay_signature || "");
  if (!orderId || !paymentId || !signature) throw badRequest("Missing payment details");

  const payment = await db.payment.findUnique({ where: { razorpayOrderId: orderId } });
  if (!payment || payment.userId !== user.id) throw new HttpError(404, "Payment not found");
  if (!verifyCheckoutSignature(orderId, paymentId, signature)) {
    await db.payment.update({ where: { id: payment.id }, data: { status: "failed" } });
    throw new HttpError(400, "Payment verification failed. If money was debited, it will be refunded automatically.");
  }
  const result = await fulfilPayment(orderId, paymentId);
  const fresh = await db.user.findUnique({ where: { id: user.id }, select: { credits: true } });
  return NextResponse.json({ ok: true, creditsAdded: result.credits, credits: fresh?.credits ?? 0 });
});
