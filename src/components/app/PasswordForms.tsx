"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff, Loader2, MailCheck } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { TURNSTILE_SITE_KEY, Turnstile, type TurnstileHandle } from "./Turnstile";
import { inputCls } from "./ui";

const enter = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } as const;

function SubmitButton({ loading, disabled, children }: { loading: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="lp-shimmer-btn mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[12px] text-sm font-bold text-[#03120c] shadow-[0_0_40px_-12px_#2EE59D] disabled:opacity-60"
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const ts = useRef<TurnstileHandle>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient("/api/auth/forgot-password", { method: "POST", data: { email, turnstileToken: captcha } });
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
      <motion.div {...enter} className="text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-[16px] bg-[#2EE59D]/10 text-[#2EE59D]">
          <MailCheck className="h-7 w-7" />
        </span>
        <h1 className="mt-5 font-lp-display text-[28px] font-extrabold tracking-tight text-white">Check your inbox</h1>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          If an account exists for <span className="font-semibold text-white">{email}</span>, we&apos;ve sent a link to reset your password. It expires in 30 minutes.
        </p>
        <p className="mt-6 text-xs text-white/40">Didn&apos;t get it? Check spam, or try again in a few minutes.</p>
        <Link href="/sign-in" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2EE59D] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div {...enter}>
      <h1 className="font-lp-display text-[32px] font-extrabold tracking-[-0.03em] text-white">Forgot your password?</h1>
      <p className="mt-2 text-sm text-white/50">Enter your account email and we&apos;ll send you a secure reset link.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">Email</span>
          <input className={inputCls} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@startup.in" autoFocus />
        </label>
        <Turnstile ref={ts} action="forgot" onToken={setCaptcha} />
        <SubmitButton loading={loading} disabled={!!TURNSTILE_SITE_KEY && !captcha}>Send reset link</SubmitButton>
      </form>
      <Link href="/sign-in" className="mt-8 inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Back to sign in
      </Link>
    </motion.div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const strength = Math.min(4, [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(password)).length);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return toast.error("Passwords don't match");
    setLoading(true);
    try {
      await apiClient("/api/auth/reset-password", { method: "POST", data: { token, password } });
      toast.success("Password updated — you're signed in");
      router.replace("/dashboard");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <motion.div {...enter}>
        <h1 className="font-lp-display text-[28px] font-extrabold text-white">Invalid reset link</h1>
        <p className="mt-2 text-sm text-white/55">This link is missing its token. Request a new one below.</p>
        <Link href="/forgot-password" className="mt-6 inline-flex font-semibold text-[#2EE59D] hover:underline">Request a new link →</Link>
      </motion.div>
    );
  }

  return (
    <motion.div {...enter}>
      <h1 className="font-lp-display text-[32px] font-extrabold tracking-[-0.03em] text-white">Choose a new password</h1>
      <p className="mt-2 text-sm text-white/50">You&apos;ll be signed out of every other device.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">New password</span>
          <div className="relative">
            <input className={`${inputCls} pr-10`} type={show ? "text" : "password"} autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" autoFocus />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {password && (
            <div className="mt-2 flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1 flex-1 rounded-[999px] ${i < strength ? (strength >= 3 ? "bg-[#2EE59D]" : "bg-amber-300") : "bg-white/10"}`} />
              ))}
            </div>
          )}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">Confirm password</span>
          <input className={inputCls} type={show ? "text" : "password"} autoComplete="new-password" required minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </label>
        <SubmitButton loading={loading}>Update password</SubmitButton>
      </form>
    </motion.div>
  );
}
