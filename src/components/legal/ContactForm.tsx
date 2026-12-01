"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { TURNSTILE_SITE_KEY, Turnstile, type TurnstileHandle } from "@/components/app/Turnstile";
import { inputCls } from "@/components/app/ui";

const SUBJECTS = ["General question", "Refund", "Payment issue", "Bug report", "Partnership", "Privacy / data request"];

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const ts = useRef<TurnstileHandle>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient("/api/contact", { method: "POST", data: { ...f, turnstileToken: captcha } });
      setSent(true);
    } catch (err: any) {
      toast.error(err.message);
      ts.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[20px] border border-[#2EE59D]/25 bg-[#2EE59D]/[0.05] p-10 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#2EE59D]" />
        <p className="mt-4 font-lp-display text-xl font-bold text-white">Message received</p>
        <p className="mt-1.5 text-sm text-white/55">Thanks, {f.name.split(" ")[0]}. We&apos;ll reply to {f.email} within 2 business days.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-[20px] border border-white/[0.07] bg-white/[0.025] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">Name</span>
          <input className={inputCls} required minLength={2} maxLength={80} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">Email</span>
          <input className={inputCls} type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-white/75">Topic</span>
        <select className={inputCls} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })}>
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="bg-[#0c1211]">{s}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 flex justify-between text-[13px] font-medium text-white/75">Message <span className="text-[11px] font-normal text-white/35">{f.message.length}/5000</span></span>
        <textarea className={`${inputCls} min-h-[140px] resize-y`} required minLength={10} maxLength={5000} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="How can we help? For payment issues, include your Razorpay payment ID." />
      </label>
      <Turnstile ref={ts} action="contact" onToken={setCaptcha} />
      <button type="submit" disabled={loading || (!!TURNSTILE_SITE_KEY && !captcha)} className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-[#2EE59D] px-6 text-sm font-bold text-[#03120c] disabled:opacity-60">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
      </button>
    </form>
  );
}
