"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Globe, RefreshCw } from "lucide-react";
import type { Source } from "@/lib/report/schema";
import { Card, EASE } from "@/components/app/ui";

export const CHART_COLORS = ["#2EE59D", "#A78BFA", "#5EEAD4", "#FBBF24", "#F472B6", "#60A5FA", "#FB923C"];

export const tooltipStyle = {
  contentStyle: {
    background: "#0c1211",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    color: "#fff",
    fontSize: 12,
    boxShadow: "0 20px 40px -20px rgba(0,0,0,0.8)",
  },
  itemStyle: { color: "#fff" },
  labelStyle: { color: "rgba(255,255,255,0.6)" },
  cursor: { fill: "rgba(255,255,255,0.04)" },
};

export const axisTick = { fill: "rgba(255,255,255,0.45)", fontSize: 11 };

/** Section title row with optional regenerate action. */
export function SectionTitle({
  icon: Icon,
  title,
  subtitle,
  onRegenerate,
  regenerating,
  sources,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  onRegenerate?: () => void;
  regenerating?: boolean;
  sources?: Source[];
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-3.5">
        <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-gradient-to-br from-[#2EE59D]/20 to-violet-500/10 text-[#2EE59D] ring-1 ring-white/10">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="flex flex-wrap items-center gap-2.5 font-lp-display text-2xl font-extrabold tracking-[-0.02em] text-white">
            {title}
            {!!sources?.length && (
              <a
                href="#sources"
                className="inline-flex items-center gap-1 rounded-[999px] bg-sky-400/10 px-2 py-0.5 font-body text-[11px] font-semibold tracking-normal text-sky-300 ring-1 ring-inset ring-sky-400/25 hover:bg-sky-400/20"
                title="Grounded in live web research"
              >
                <Globe className="h-3 w-3" /> Web-researched · {sources.length} source{sources.length === 1 ? "" : "s"}
              </a>
            )}
          </h2>
          {subtitle && <p className="mt-0.5 text-sm text-white/45">{subtitle}</p>}
        </div>
      </div>
      {onRegenerate && (
        <button
          onClick={onRegenerate}
          disabled={regenerating}
          className="inline-flex items-center gap-1.5 self-start rounded-[10px] border border-white/10 px-3 py-1.5 text-xs font-medium text-white/60 transition-colors hover:border-white/20 hover:text-white disabled:opacity-60 sm:self-auto print:hidden"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${regenerating ? "animate-spin" : ""}`} />
          {regenerating ? "Regenerating…" : "Regenerate"}
        </button>
      )}
    </div>
  );
}

/** Staggered grid item entrance. */
export function Item({ children, i = 0, className }: { children: React.ReactNode; i?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(i, 10) * 0.05, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Panel({ title, children, className, action }: { title?: React.ReactNode; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return (
    <Card className={`p-5 sm:p-6 ${className || ""}`}>
      {title && (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-lp-display text-[15px] font-bold text-white">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </Card>
  );
}

export function KV({ label, value, sub, accent }: { label: string; value: React.ReactNode; sub?: React.ReactNode; accent?: string }) {
  return (
    <Card className="p-4">
      <p className="font-lp-mono text-[10px] uppercase tracking-[0.14em] text-white/40">{label}</p>
      <p className="mt-1.5 font-lp-display text-xl font-extrabold tracking-tight text-white sm:text-2xl" style={accent ? { color: accent } : undefined}>
        {value}
      </p>
      {sub && <p className="mt-1 text-xs leading-snug text-white/45">{sub}</p>}
    </Card>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <p className="text-[14.5px] leading-relaxed text-white/70">{children}</p>;
}

export function MissingSection({ title, onRegenerate, regenerating }: { title: string; onRegenerate?: () => void; regenerating?: boolean }) {
  return (
    <Card className="p-10 text-center">
      <p className="font-lp-display text-lg font-bold text-white">{title} isn&apos;t available</p>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-white/50">This section couldn&apos;t be generated. Regenerating it is free.</p>
      {onRegenerate && (
        <button
          onClick={onRegenerate}
          disabled={regenerating}
          className="mt-5 inline-flex items-center gap-2 rounded-[12px] bg-[#2EE59D] px-4 py-2 text-sm font-semibold text-black disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${regenerating ? "animate-spin" : ""}`} /> {regenerating ? "Generating…" : "Generate section"}
        </button>
      )}
    </Card>
  );
}

/** Cited web sources for a researched section. Links are external, untrusted and open safely. */
export function SourcesList({ sources }: { sources?: Source[] }) {
  if (!sources?.length) return null;
  return (
    <Card id="sources" className="mt-4 scroll-mt-24 p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-lp-display text-[15px] font-bold text-white">
          <Globe className="h-4 w-4 text-sky-300" /> Sources
        </h3>
        <span className="text-[11px] text-white/35">Live web research · verify before relying on figures</span>
      </div>
      <ol className="grid gap-2 md:grid-cols-2">
        {sources.map((src, i) => {
          let host = "";
          try {
            host = new URL(src.url).hostname.replace(/^www\./, "");
          } catch {
            return null;
          }
          return (
            <li key={src.url}>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="group flex items-start gap-3 rounded-[12px] border border-white/[0.07] bg-white/[0.02] p-3 transition-colors hover:border-sky-400/30 hover:bg-sky-400/[0.04]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[7px] bg-white/[0.06] font-lp-mono text-[10px] font-bold text-white/60">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-[13px] font-medium leading-snug text-white/85 group-hover:text-white">{src.title}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-[11px] text-white/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://www.google.com/s2/favicons?domain=${host}&sz=32`} alt="" width={12} height={12} className="rounded-[3px]" loading="lazy" />
                    {host}
                  </span>
                </span>
                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/25 group-hover:text-sky-300" />
              </a>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
