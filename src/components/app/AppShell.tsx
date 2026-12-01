"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import {
  ChevronUp,
  CreditCard,
  GitCompareArrows,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Radar,
  Settings,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { logout, useMe } from "@/hooks/useMe";
import { EASE } from "./ui";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/validate/new", label: "New report", icon: Plus },
  { href: "/compare", label: "Compare ideas", icon: GitCompareArrows },
  { href: "/competitors", label: "Competitor radar", icon: Radar },
  { href: "/billing", label: "Billing & credits", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];

function BrandMark() {
  return (
    <Link href="/dashboard" className="group flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-[#2EE59D] via-teal-400 to-violet-500 shadow-[0_0_24px_-6px_#2EE59D]">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#04130d] transition-transform duration-500 group-hover:rotate-180" fill="currentColor">
          <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
        </svg>
      </span>
      <span className="font-lp-display text-[16px] font-extrabold tracking-tight text-white">
        VentureForge<span className="text-[#2EE59D]">.ai</span>
      </span>
    </Link>
  );
}

function Avatar({ name, url, size = 32 }: { name?: string | null; url?: string | null; size?: number }) {
  const initials = (name || "?").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return url ? (
    <span className="relative shrink-0 overflow-hidden rounded-[999px] ring-1 ring-white/15" style={{ width: size, height: size }}>
      <Image src={url} alt="" fill sizes={`${size}px`} className="object-cover" unoptimized />
    </span>
  ) : (
    <span
      className="grid shrink-0 place-items-center rounded-[999px] bg-gradient-to-br from-[#2EE59D]/40 to-violet-500/40 font-lp-display text-xs font-bold text-white ring-1 ring-white/15"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { data: me } = useMe();
  const [menu, setMenu] = useState(false);
  const reportsLeft = me ? Math.floor(me.credits / 100) : 0;

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-6 pt-6">
        <BrandMark />
      </div>

      <nav className="flex-1 space-y-0.5 px-3">
        {NAV.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href)) || (item.href === "/dashboard" && pathname.startsWith("/report"));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={clsx(
                "group relative flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                active ? "text-white" : "text-white/55 hover:bg-white/[0.04] hover:text-white"
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-[12px] bg-white/[0.07] ring-1 ring-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <item.icon className={clsx("relative h-[18px] w-[18px]", active ? "text-[#2EE59D]" : "text-white/40 group-hover:text-white/70")} />
              <span className="relative">{item.label}</span>
              {item.href === "/validate/new" && (
                <span className="relative ml-auto rounded-[6px] bg-[#2EE59D]/15 px-1.5 py-0.5 font-lp-mono text-[9px] font-bold text-[#2EE59D]">AI</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* credits */}
      <div className="mx-3 mb-3 overflow-hidden rounded-[16px] border border-white/[0.08] bg-gradient-to-br from-[#2EE59D]/[0.12] via-transparent to-violet-500/[0.1] p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-lp-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
            <Zap className="h-3 w-3 text-[#2EE59D]" /> Credits
          </span>
          <Link href="/billing" onClick={onNavigate} className="text-[11px] font-semibold text-[#2EE59D] hover:underline">
            Top up
          </Link>
        </div>
        <p className="mt-2 font-lp-display text-2xl font-extrabold text-white">{me ? me.credits.toLocaleString("en-IN") : "—"}</p>
        <p className="text-[11px] text-white/45">
          ≈ {reportsLeft} report{reportsLeft === 1 ? "" : "s"} remaining
        </p>
        <div className="mt-3 h-1 overflow-hidden rounded-[999px] bg-white/10">
          <div className="h-full rounded-[999px] bg-[#2EE59D]" style={{ width: `${Math.min(100, ((me?.credits ?? 0) / 1000) * 100)}%` }} />
        </div>
      </div>

      {/* account */}
      <div className="relative border-t border-white/[0.06] p-3">
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute bottom-[calc(100%-4px)] left-3 right-3 z-10 overflow-hidden rounded-[14px] border border-white/10 bg-[#0c1211] p-1 shadow-2xl"
            >
              <Link href="/settings" onClick={() => { setMenu(false); onNavigate?.(); }} className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm text-white/75 hover:bg-white/[0.06] hover:text-white">
                <Settings className="h-4 w-4" /> Account settings
              </Link>
              <Link href="/" className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm text-white/75 hover:bg-white/[0.06] hover:text-white">
                <Sparkles className="h-4 w-4" /> Home page
              </Link>
              <button onClick={logout} className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <button onClick={() => setMenu((m) => !m)} className="flex w-full items-center gap-3 rounded-[12px] px-2 py-2 text-left hover:bg-white/[0.04]">
          <Avatar name={me?.name || me?.email} url={me?.avatarUrl} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-white">{me?.name || "Loading…"}</p>
            <p className="truncate text-[11px] text-white/40">{me?.email}</p>
          </div>
          <ChevronUp className={clsx("h-4 w-4 text-white/40 transition-transform", !menu && "rotate-180")} />
        </button>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="dark min-h-screen bg-[#050807] font-body text-white antialiased selection:bg-[#2EE59D] selection:text-black">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-[999px] bg-[#2EE59D]/[0.06] blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-[999px] bg-violet-600/[0.07] blur-[120px]" />
      </div>

      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-white/[0.06] bg-[#060a09]/80 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      {/* mobile top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-white/[0.06] bg-[#050807]/80 px-4 backdrop-blur-xl lg:hidden">
        <BrandMark />
        <button onClick={() => setOpen(true)} className="grid h-9 w-9 place-items-center rounded-[10px] text-white hover:bg-white/[0.06]" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-[#070b0a] lg:hidden"
            >
              <button onClick={() => setOpen(false)} className="absolute right-3 top-5 grid h-8 w-8 place-items-center rounded-[8px] text-white/60 hover:bg-white/[0.06]" aria-label="Close menu">
                <X className="h-4 w-4" />
              </button>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="relative lg:pl-[264px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  );
}

export { Avatar };
