"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { Loader2 } from "lucide-react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Card ─────────────────────────────────────────────────────────── */
export function Card({
  className,
  children,
  glow,
  as: Tag = "div",
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean; as?: any }) {
  return (
    <Tag
      className={clsx(
        "relative rounded-[20px] border border-white/[0.07] bg-white/[0.025] backdrop-blur-sm",
        glow && "shadow-[0_0_0_1px_rgba(46,229,157,0.15),0_20px_60px_-30px_rgba(46,229,157,0.35)]",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({
  icon: Icon,
  title,
  subtitle,
  action,
  className,
}: {
  icon?: React.ElementType;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("flex items-start justify-between gap-4", className)}>
      <div className="flex items-start gap-3">
        {Icon && (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-white/[0.05] text-[#2EE59D] ring-1 ring-white/[0.08]">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div>
          <h3 className="font-lp-display text-[15px] font-bold tracking-tight text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[13px] leading-snug text-white/45">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ── Button ───────────────────────────────────────────────────────── */
type BtnVariant = "primary" | "secondary" | "ghost" | "danger";
const btn: Record<BtnVariant, string> = {
  primary: "bg-[#2EE59D] text-[#03120c] hover:bg-[#5df0b5] shadow-[0_0_30px_-10px_#2EE59D]",
  secondary: "border border-white/12 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:border-white/20",
  ghost: "text-white/70 hover:text-white hover:bg-white/[0.06]",
  danger: "border border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20",
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  className,
  children,
  href,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  href?: string;
}) {
  const cls = clsx(
    "inline-flex items-center justify-center gap-2 rounded-[12px] font-semibold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EE59D]/60",
    size === "sm" && "h-8 px-3 text-xs",
    size === "md" && "h-10 px-4 text-sm",
    size === "lg" && "h-12 px-6 text-[15px]",
    btn[variant],
    className
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

/* ── Badge ────────────────────────────────────────────────────────── */
const tones = {
  green: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  amber: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
  red: "bg-rose-500/10 text-rose-300 ring-rose-500/20",
  blue: "bg-sky-400/10 text-sky-300 ring-sky-400/20",
  violet: "bg-violet-400/10 text-violet-300 ring-violet-400/20",
  gray: "bg-white/[0.06] text-white/60 ring-white/10",
} as const;
export type Tone = keyof typeof tones;

export function Badge({ tone = "gray", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1 whitespace-nowrap rounded-[999px] px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset", tones[tone], className)}>
      {children}
    </span>
  );
}

export const levelTone = (l?: string): Tone => (l === "High" ? "red" : l === "Low" ? "green" : "amber");
export const goodLevelTone = (l?: string): Tone => (l === "High" ? "green" : l === "Low" ? "gray" : "amber");
export const verdictTone = (v?: string | null): Tone => (v === "FUND" ? "green" : v === "PASS" ? "red" : "amber");
export const scoreColor = (s: number) => (s >= 75 ? "#2EE59D" : s >= 55 ? "#FBBF24" : "#FB7185");

/* ── Score ring ───────────────────────────────────────────────────── */
export function ScoreRing({ value, size = 120, stroke = 10, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;
  const color = scoreColor(value);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: C * (1 - Math.max(0, Math.min(100, value)) / 100) }}
          transition={{ duration: 1.4, ease: EASE }}
          style={{ filter: `drop-shadow(0 0 10px ${color}55)` }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-lp-display font-extrabold leading-none text-white" style={{ fontSize: size * 0.28 }}>
            {Math.round(value)}
          </p>
          {label && <p className="mt-1 font-lp-mono text-[9px] uppercase tracking-[0.18em] text-white/40">{label}</p>}
        </div>
      </div>
    </div>
  );
}

/* ── Horizontal meter ─────────────────────────────────────────────── */
export function Meter({ value, max = 100, color, className }: { value: number; max?: number; color?: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={clsx("h-1.5 overflow-hidden rounded-[999px] bg-white/[0.07]", className)}>
      <motion.div
        className="h-full rounded-[999px]"
        style={{ background: color || scoreColor(pct) }}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1, ease: EASE }}
      />
    </div>
  );
}

/* ── Stat tile ────────────────────────────────────────────────────── */
export function Stat({
  label,
  value,
  hint,
  icon: Icon,
  accent = "#2EE59D",
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ElementType;
  accent?: string;
}) {
  return (
    <Card className="overflow-hidden p-5">
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-[999px] opacity-20 blur-2xl" style={{ background: accent }} />
      <div className="flex items-center justify-between">
        <p className="font-lp-mono text-[10px] uppercase tracking-[0.16em] text-white/40">{label}</p>
        {Icon && <Icon className="h-4 w-4" style={{ color: accent }} />}
      </div>
      <p className="mt-3 font-lp-display text-[26px] font-extrabold leading-none tracking-tight text-white">{value}</p>
      {hint && <p className="mt-2 text-xs text-white/45">{hint}</p>}
    </Card>
  );
}

/* ── Misc ─────────────────────────────────────────────────────────── */
export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx("animate-pulse rounded-[12px] bg-white/[0.05]", className)} />;
}

export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-[16px] bg-white/[0.04] text-[#2EE59D] ring-1 ring-white/10">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 font-lp-display text-lg font-bold text-white">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-white/50">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Bullets({ items, tone = "green", className }: { items: string[]; tone?: "green" | "red" | "amber" | "violet" | "blue"; className?: string }) {
  const dot = { green: "bg-[#2EE59D]", red: "bg-rose-400", amber: "bg-amber-300", violet: "bg-violet-400", blue: "bg-sky-400" }[tone];
  if (!items.length) return <p className="text-sm text-white/35">—</p>;
  return (
    <ul className={clsx("space-y-2.5", className)}>
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/70">
          <span className={clsx("mt-[7px] h-1.5 w-1.5 shrink-0 rounded-[999px]", dot)} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE59D]/80">{eyebrow}</p>}
        <h1 className="mt-1.5 font-lp-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-[34px]">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-white/50">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function FadeIn({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Formatting ───────────────────────────────────────────────────── */
export const fmt = {
  inr: (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`,
  lakh: (n: number) => (Math.abs(n) >= 100 ? `₹${(n / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Cr` : `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 1 })} L`),
  crore: (n: number) => `₹${Math.round(n).toLocaleString("en-IN")} Cr`,
  usdM: (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}B` : `$${Math.round(n)}M`),
  ago: (d: string | Date) => {
    const s = Math.max(1, Math.round((Date.now() - new Date(d).getTime()) / 1000));
    if (s < 60) return "just now";
    const m = Math.round(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h}h ago`;
    const days = Math.round(h / 24);
    return days < 30 ? `${days}d ago` : new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  },
  industry: (s?: string) => (s || "").replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
  geo: (s?: string) =>
    ({ INDIA_TIER1: "Tier-1 India", INDIA_TIER2_3: "Tier-2/3 India", PAN_INDIA: "Pan-India", SOUTH_ASIA: "South Asia", SOUTHEAST_ASIA: "SE Asia", GLOBAL: "Global" } as Record<string, string>)[s || ""] || "",
  stage: (s?: string) => ({ idea: "Idea stage", mvp: "MVP", growth: "Early traction" } as Record<string, string>)[(s || "").toLowerCase()] || s || "",
};

export const inputCls =
  "w-full rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#2EE59D]/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-[#2EE59D]/15";

export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-[13px] font-medium text-white/75">
        {label}
        {hint && <span className="text-[11px] font-normal text-white/35">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-300">{error}</span>}
    </label>
  );
}
