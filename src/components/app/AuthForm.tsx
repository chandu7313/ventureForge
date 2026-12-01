"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useGoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { googleEnabled } from "./AuthShell";
import { TURNSTILE_SITE_KEY, Turnstile, type TurnstileHandle } from "./Turnstile";
import { inputCls } from "./ui";

function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

function GoogleButton({ onToken, disabled }: { onToken: (t: string) => void; disabled?: boolean }) {
  const login = useGoogleLogin({
    onSuccess: (r) => onToken(r.access_token),
    onError: () => toast.error("Google sign-in was cancelled or failed"),
  });
  return (
    <button
      type="button"
      onClick={() => login()}
      disabled={disabled}
      className="flex h-11 w-full items-center justify-center gap-3 rounded-[12px] border border-white/12 bg-white/[0.04] text-sm font-semibold text-white transition-colors hover:bg-white/[0.08] disabled:opacity-50"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
        <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.3-1.6 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
      </svg>
      Continue with Google
    </button>
  );
}

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const turnstile = useRef<TurnstileHandle>(null);
  const isUp = mode === "sign-up";

  const done = (msg: string) => {
    toast.success(msg);
    router.replace(next);
    router.refresh();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isUp) {
        await apiClient("/api/auth/signup", { method: "POST", data: { ...form, turnstileToken: captcha } });
        done("Welcome aboard! You have 1,000 free credits 🎉");
      } else {
        await apiClient("/api/auth/login", { method: "POST", data: { email: form.email, password: form.password, turnstileToken: captcha } });
        done("Welcome back!");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
      turnstile.current?.reset(); // tokens are single-use
      setLoading(false);
    }
  };

  const google = async (credential: string) => {
    setLoading(true);
    try {
      await apiClient("/api/auth/google", { method: "POST", data: { credential } });
      done("Signed in with Google");
    } catch (err: any) {
      toast.error(err.message || "Google sign-in failed");
      setLoading(false);
    }
  };

  const strength = Math.min(4, [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(form.password)).length);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
      <Link href="/" className="mb-10 inline-flex items-center gap-2 font-lp-display text-lg font-extrabold lg:hidden">
        <span>VentureForge<span className="text-[#2EE59D]">.ai</span></span>
      </Link>
      <h1 className="font-lp-display text-[32px] font-extrabold tracking-[-0.03em] text-white">{isUp ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-white/50">
        {isUp ? "Start with 1,000 free credits — that's 10 full reports." : "Sign in to continue validating your ideas."}
      </p>

      {googleEnabled && (
        <>
          <div className="mt-8">
            <GoogleButton onToken={google} disabled={loading} />
          </div>
          <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-white/30">
            <span className="h-px flex-1 bg-white/10" /> or with email <span className="h-px flex-1 bg-white/10" />
          </div>
        </>
      )}

      <form onSubmit={submit} className={`space-y-4 ${googleEnabled ? "" : "mt-8"}`}>
        {isUp && (
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-white/75">Full name</span>
            <input className={inputCls} autoComplete="name" required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ananya Rao" />
          </label>
        )}
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-white/75">Email</span>
          <input className={inputCls} type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@startup.in" />
        </label>
        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-[13px] font-medium text-white/75">
            Password
            {!isUp && (
              <Link href="/forgot-password" className="text-xs font-medium text-[#2EE59D] hover:underline">
                Forgot password?
              </Link>
            )}
          </span>
          <div className="relative">
            <input
              className={`${inputCls} pr-10`}
              type={show ? "text" : "password"}
              autoComplete={isUp ? "new-password" : "current-password"}
              required
              minLength={isUp ? 8 : 1}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder={isUp ? "At least 8 characters" : "••••••••"}
            />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {isUp && form.password && (
            <div className="mt-2 flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1 flex-1 rounded-[999px] transition-colors ${i < strength ? (strength >= 3 ? "bg-[#2EE59D]" : "bg-amber-300") : "bg-white/10"}`} />
              ))}
            </div>
          )}
        </label>

        <Turnstile ref={turnstile} action={isUp ? "signup" : "login"} onToken={setCaptcha} />

        <button
          type="submit"
          disabled={loading || (!!TURNSTILE_SITE_KEY && !captcha)}
          className="lp-shimmer-btn group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[12px] text-sm font-bold text-[#03120c] shadow-[0_0_40px_-12px_#2EE59D] disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {isUp ? "Create account" : "Sign in"}
          {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-white/50">
        {isUp ? "Already have an account? " : "New to VentureForge? "}
        <Link href={`${isUp ? "/sign-in" : "/sign-up"}${next !== "/dashboard" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-[#2EE59D] hover:underline">
          {isUp ? "Sign in" : "Create a free account"}
        </Link>
      </p>
      {isUp && <p className="mt-4 text-center text-[11px] leading-relaxed text-white/30">By creating an account you agree to our{" "}
          <Link href="/terms" className="underline hover:text-white/60">Terms of Service</Link> and{" "}
          <Link href="/privacy" className="underline hover:text-white/60">Privacy Policy</Link>.
        </p>}
    </motion.div>
  );
}
