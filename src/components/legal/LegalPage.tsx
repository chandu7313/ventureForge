import React from "react";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";

const LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund-policy", label: "Refunds" },
  { href: "/contact", label: "Contact" },
];

export function LegalShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark min-h-screen bg-[#050807] font-body text-white antialiased selection:bg-[#2EE59D] selection:text-black">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-[999px] bg-[#2EE59D]/[0.06] blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-[999px] bg-violet-600/[0.07] blur-[120px]" />
      </div>
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#050807]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <Link href="/" className="font-lp-display text-[16px] font-extrabold tracking-tight">
            VentureForge<span className="text-[#2EE59D]">.ai</span>
          </Link>
          <nav className="flex items-center gap-1 text-[13px]">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-[8px] px-2.5 py-1.5 text-white/55 hover:bg-white/[0.05] hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="relative mx-auto max-w-3xl px-5 py-14">{children}</main>
      <footer className="border-t border-white/[0.06] py-8 text-center text-xs text-white/35">
        © {new Date().getFullYear()} {LEGAL.name} · {LINKS.map((l, i) => (
          <React.Fragment key={l.href}>
            {i > 0 && " · "}
            <Link href={l.href} className="hover:text-white">{l.label}</Link>
          </React.Fragment>
        ))}
      </footer>
    </div>
  );
}

export function LegalDoc({ title, intro, sections }: { title: string; intro: string; sections: { h: string; body: React.ReactNode }[] }) {
  return (
    <LegalShell>
      <p className="font-lp-mono text-[11px] uppercase tracking-[0.2em] text-[#2EE59D]/80">Last updated {LEGAL.updated}</p>
      <h1 className="mt-2 font-lp-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">{title}</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-white/60">{intro}</p>
      <nav className="mt-8 rounded-[16px] border border-white/[0.07] bg-white/[0.02] p-5">
        <p className="mb-2 font-lp-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Contents</p>
        <ol className="grid gap-1 text-sm sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.h}>
              <a href={`#s${i + 1}`} className="text-white/60 hover:text-[#2EE59D]">{i + 1}. {s.h}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-10 space-y-10">
        {sections.map((s, i) => (
          <section key={s.h} id={`s${i + 1}`} className="scroll-mt-24">
            <h2 className="font-lp-display text-xl font-bold text-white">{i + 1}. {s.h}</h2>
            <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-white/65 [&_a]:text-[#2EE59D] [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-white">{s.body}</div>
          </section>
        ))}
      </div>
      <div className="mt-14 rounded-[16px] border border-white/[0.07] bg-white/[0.02] p-5 text-sm text-white/55">
        Questions about this policy? <Link href="/contact" className="font-semibold text-[#2EE59D] hover:underline">Contact us</Link>
        {LEGAL.email && <> or email <a href={`mailto:${LEGAL.email}`} className="font-semibold text-[#2EE59D] hover:underline">{LEGAL.email}</a></>}.
      </div>
    </LegalShell>
  );
}
