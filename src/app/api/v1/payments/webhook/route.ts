import { NextResponse } from "next/server";
import { fulfilPayment, verifyWebhookSignature } from "@/lib/server/payments";

export const dynamic = "force-dynamic";

/** Razorpay webhook (configure in dashboard → events: payment.captured, order.paid). */
export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") || "";
  if (!verifyWebhookSignature(raw, signature)) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  try {
    const event = JSON.parse(raw);
    const entity = event?.payload?.payment?.entity;
    if ((event?.event === "payment.captured" || event?.event === "order.paid") && entity?.order_id) {
      await fulfilPayment(entity.order_id, entity.id);
    }
  } catch (err) {
    console.error("[razorpay webhook]", err);
    // Respond 200 for unknown orders so Razorpay doesn't retry forever.
  }
  return NextResponse.json({ ok: true });
}
