"use client";

import React, { useState } from "react";
import Script from "next/script";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { clsx } from "clsx";
import { Check, CreditCard, Receipt, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { useMe } from "@/hooks/useMe";
import { CREDIT_PACKS, REPORT_COST, type PackId } from "@/lib/pricing";
import { Badge, Button, Card, CardHeader, EASE, EmptyState, PageHeader } from "@/components/app/ui";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

type Invoice = { id: string; razorpayOrderId: string; razorpayPaymentId: string | null; amount: number; pack: string | null; credits: number | null; status: string; createdAt: string };

export default function BillingPage() {
  const { data: me } = useMe();
  const qc = useQueryClient();
  const [busy, setBusy] = useState<PackId | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const invoices = useQuery<{ items: Invoice[] }>({ queryKey: ["invoices"], queryFn: () => apiClient("/api/v1/payments/invoices") });

  const buy = async (pack: PackId) => {
    if (!window.Razorpay) {
      toast.error("Payment window is still loading — try again in a second.");
      return;
    }
    setBusy(pack);
    try {
      const order = await apiClient<any>("/api/v1/payments/buy-credits", { method: "POST", data: { packType: pack } });
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "VentureForge AI",
        image: "/brand-logo.png",
        description: `${order.name} Pack · ${order.credits.toLocaleString("en-IN")} credits`,
        prefill: order.prefill,
        theme: { color: "#2EE59D" },
        handler: async (resp: any) => {
          const t = toast.loading("Confirming your payment…");
          try {
            const res = await apiClient<any>("/api/v1/payments/verify-payment", { method: "POST", data: resp });
            toast.success(`${res.creditsAdded.toLocaleString("en-IN")} credits added 🎉`, { id: t });
            qc.invalidateQueries({ queryKey: ["me"] });
            qc.invalidateQueries({ queryKey: ["invoices"] });
          } catch (e: any) {
            toast.error(e.message, { id: t });
          }
        },
        modal: { ondismiss: () => setBusy(null) },
      });
      rzp.on("payment.failed", (r: any) => toast.error(r?.error?.description || "Payment failed"));
      rzp.open();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const credits = me?.credits ?? 0;

  return (
    <div className="space-y-8">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onReady={() => setScriptReady(true)} />
      <PageHeader eyebrow="Billing" title="Credits & billing" subtitle={`Pay once, use whenever. Each full report costs ${REPORT_COST} credits — credits never expire.`} />

      <Card glow className="overflow-hidden p-6 sm:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="lp-aurora -left-10 -top-20 h-[260px] w-[260px] bg-[#2EE59D]/25" />
          <div className="lp-aurora -right-10 top-0 h-[240px] w-[320px] bg-violet-600/25 [animation-delay:-6s]" />
        </div>
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-1.5 font-lp-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              <Zap className="h-3.5 w-3.5 text-[#2EE59D]" /> Available balance
            </p>
            <p className="mt-2 font-lp-display text-6xl font-extrabold tracking-[-0.04em] text-white">{credits.toLocaleString("en-IN")}</p>
            <p className="mt-1 text-sm text-white/55">credits · enough for {Math.floor(credits / REPORT_COST)} full report{Math.floor(credits / REPORT_COST) === 1 ? "" : "s"}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-[16px] border border-white/10 bg-black/20 px-5 py-3">
              <p className="font-lp-display text-2xl font-bold text-white">{me?.stats.reports ?? "—"}</p>
              <p className="text-[11px] text-white/45">Reports created</p>
            </div>
            <div className="rounded-[16px] border border-white/10 bg-black/20 px-5 py-3">
              <p className="font-lp-display text-2xl font-bold text-white">{me?.stats.completedReports ?? "—"}</p>
              <p className="text-[11px] text-white/45">Completed</p>
            </div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="mb-4 font-lp-display text-lg font-bold text-white">Top up credits</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {(Object.keys(CREDIT_PACKS) as PackId[]).map((id, i) => {
            const p = CREDIT_PACKS[id];
            const popular = id === "PRO";
            const per = Math.round(p.amountPaise / 100 / p.reports);
            return (
              <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, ease: EASE, duration: 0.5 }}>
                <div className={clsx("h-full rounded-[22px]", popular && "lp-conic-border")}>
                  <Card className={clsx("flex h-full flex-col p-6", popular && "border-transparent bg-gradient-to-b from-[#2EE59D]/[0.08] to-white/[0.02]")}>
                    <div className="flex items-center justify-between">
                      <p className="font-lp-display text-lg font-bold text-white">{p.name}</p>
                      {popular && <Badge tone="green">Most popular</Badge>}
                    </div>
                    <p className="mt-4 font-lp-display text-4xl font-extrabold tracking-tight text-white">₹{(p.amountPaise / 100).toLocaleString("en-IN")}</p>
                    <p className="mt-1 text-xs text-white/45">
                      {p.credits.toLocaleString("en-IN")} credits · ₹{per}/report
                    </p>
                    <ul className="mt-6 flex-1 space-y-2.5">
                      {p.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5 text-sm text-white/70">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2EE59D]" /> {perk}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="mt-6 w-full"
                      variant={popular ? "primary" : "secondary"}
                      loading={busy === id}
                      disabled={!scriptReady && !busy}
                      onClick={() => buy(id)}
                    >
                      {busy !== id && <CreditCard className="h-4 w-4" />} Buy {p.name}
                    </Button>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-xs text-white/40">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2EE59D]" /> Secure payments by Razorpay — UPI, cards, netbanking & wallets.
        </p>
      </div>

      <Card className="p-6">
        <CardHeader icon={Receipt} title="Payment history" subtitle="Your recent credit purchases" />
        {invoices.data?.items.length ? (
          <div className="-mx-2 mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="font-lp-mono text-[10px] uppercase tracking-wider text-white/40">
                  <th className="px-2 pb-3 font-normal">Date</th>
                  <th className="px-2 pb-3 font-normal">Pack</th>
                  <th className="px-2 pb-3 font-normal">Credits</th>
                  <th className="px-2 pb-3 font-normal">Amount</th>
                  <th className="px-2 pb-3 font-normal">Status</th>
                  <th className="px-2 pb-3 font-normal">Payment ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {invoices.data.items.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-2 py-3 text-white/70">{new Date(inv.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                    <td className="px-2 py-3 font-medium text-white">{inv.pack ? CREDIT_PACKS[inv.pack as PackId]?.name ?? inv.pack : "—"}</td>
                    <td className="px-2 py-3 text-white/70">{inv.credits?.toLocaleString("en-IN") ?? "—"}</td>
                    <td className="px-2 py-3 text-white/70">₹{(inv.amount / 100).toLocaleString("en-IN")}</td>
                    <td className="px-2 py-3">
                      <Badge tone={inv.status === "captured" ? "green" : inv.status === "failed" ? "red" : "gray"}>{inv.status === "captured" ? "Paid" : inv.status}</Badge>
                    </td>
                    <td className="px-2 py-3 font-lp-mono text-xs text-white/40">{inv.razorpayPaymentId || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={Sparkles} title="No purchases yet" body="New accounts start with 1,000 free credits. Your payment receipts will appear here." />
        )}
      </Card>
    </div>
  );
}
