import React from "react";
import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { LegalShell } from "@/components/legal/LegalPage";
import { ContactForm } from "@/components/legal/ContactForm";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Contact — VentureForge AI", description: "Get help with your account, payments or reports." };

export default function ContactPage() {
  const details = [
    { icon: Clock, label: "Response time", value: "Within 2 business days" },
    ...(LEGAL.email ? [{ icon: Mail, label: "Email", value: LEGAL.email }] : []),
    ...(LEGAL.address ? [{ icon: MapPin, label: "Address", value: LEGAL.address }] : []),
    { icon: ShieldCheck, label: "Payments", value: "Secured by Razorpay" },
  ];
  return (
    <LegalShell>
      <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE59D]/80">Support</p>
      <h1 className="mt-2 font-lp-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">Contact us</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-white/60">Questions about your account, a payment, a refund or a report? Send us a message and we&apos;ll get back to you.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {details.map((d) => (
          <div key={d.label} className="flex items-center gap-3 rounded-[16px] border border-white/[0.07] bg-white/[0.02] p-4">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#2EE59D]/10 text-[#2EE59D]">
              <d.icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-white/40">{d.label}</p>
              <p className="text-sm font-medium text-white">{d.value}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <ContactForm />
      </div>
    </LegalShell>
  );
}
