import { createHmac, timingSafeEqual } from "crypto";
import { db } from "@/lib/db";
import { env } from "./env";
import { HttpError } from "./http";

import { CREDIT_PACKS, type PackId } from "@/lib/pricing";
export { CREDIT_PACKS, type PackId };

function creds() {
  const keyId = env.razorpayKeyId();
  const secret = env.razorpayKeySecret();
  if (!keyId || !secret) throw new HttpError(503, "Payments are not configured yet");
  return { keyId, secret };
}

export async function createOrder(userId: string, pack: PackId) {
  const { keyId, secret } = creds();
  const p = CREDIT_PACKS[pack];
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: p.amountPaise,
      currency: "INR",
      receipt: `vf_${userId.slice(-8)}_${Date.now()}`,
      notes: { userId, pack, credits: String(p.credits) },
    }),
  });
  if (!res.ok) {
    console.error("[razorpay] order create failed", res.status, (await res.text()).slice(0, 200));
    throw new HttpError(502, "Could not start the payment. Please try again.");
  }
  const order = await res.json();
  await db.payment.create({
    data: { userId, razorpayOrderId: order.id, amount: p.amountPaise, currency: "INR", pack, credits: p.credits, status: "created" },
  });
  return { orderId: order.id as string, amount: p.amountPaise, currency: "INR", keyId, pack, credits: p.credits, name: p.name };
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function verifyCheckoutSignature(orderId: string, paymentId: string, signature: string) {
  const { secret } = creds();
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqual(expected, signature);
}

export function verifyWebhookSignature(rawBody: string, signature: string) {
  const secret = env.razorpayWebhookSecret();
  if (!secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqual(expected, signature);
}

/** Idempotently mark a payment captured and grant its credits exactly once. */
export async function fulfilPayment(orderId: string, paymentId: string) {
  return db.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { razorpayOrderId: orderId } });
    if (!payment) throw new HttpError(404, "Payment not found");
    const claimed = await tx.payment.updateMany({
      where: { id: payment.id, status: { not: "captured" } },
      data: { status: "captured", razorpayPaymentId: paymentId },
    });
    if (claimed.count === 0) return { alreadyProcessed: true, credits: payment.credits ?? 0, userId: payment.userId };
    const credits = payment.credits ?? 0;
    await tx.user.update({ where: { id: payment.userId }, data: { credits: { increment: credits } } });
    await tx.usageLog.create({
      data: { userId: payment.userId, action: "payment.success", metadata: { orderId, paymentId, credits, pack: payment.pack } },
    });
    return { alreadyProcessed: false, credits, userId: payment.userId };
  });
}
