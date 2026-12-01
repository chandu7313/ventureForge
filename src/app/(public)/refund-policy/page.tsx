import React from "react";
import { LegalDoc } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Refund & Cancellation Policy — VentureForge AI", description: "Refunds, cancellations and failed reports on VentureForge AI." };

export default function RefundPage() {
  return (
    <LegalDoc
      title="Refund & Cancellation Policy"
      intro={`${LEGAL.name} sells one-time credit packs — there are no subscriptions to cancel and no recurring charges.`}
      sections={[
        { h: "Failed reports are refunded automatically", body: <p>If a report fails to generate, or generation is interrupted, the credits used are <strong>returned to your balance automatically</strong>. You don't need to contact us.</p> },
        { h: "Unused credit packs", body: <p>You can request a full refund of a credit pack within <strong>7 days of purchase</strong> as long as no credits from that pack have been used. Partially used packs are not refundable.</p> },
        { h: "Payment problems", body: <p>If you were charged but did not receive credits, or were charged twice, contact us with your Razorpay payment ID (shown on the Billing page and in your receipt). We will credit your account or refund the duplicate charge.</p> },
        { h: "How refunds are paid", body: <p>Approved refunds are issued to the original payment method through Razorpay and typically reach you within <strong>5–7 business days</strong>, depending on your bank.</p> },
        { h: "Cancellation", body: <p>Because purchases are one-time and there is no subscription, there is nothing to cancel. You can stop using the service or delete your account at any time from Settings.</p> },
        { h: "How to request a refund", body: <p>Use the contact form with the subject “Refund” and include your account email and Razorpay payment ID. We respond within 2 business days.</p> },
      ]}
    />
  );
}
