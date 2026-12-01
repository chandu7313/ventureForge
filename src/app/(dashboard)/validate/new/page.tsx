"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { clsx } from "clsx";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Brain,
  Building2,
  Check,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Leaf,
  Minus,
  Package,
  Plus,
  Rocket,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
  Users,
  UtensilsCrossed,
  Wand2,
  Zap,
} from "lucide-react";
import { apiClient, ApiError } from "@/lib/api-client";
import { useMe, useRefreshMe } from "@/hooks/useMe";
import { Badge, Button, Card, EASE, Field, PageHeader, inputCls } from "@/components/app/ui";

const INDUSTRIES = [
  { id: "SAAS", label: "SaaS", icon: Cpu },
  { id: "FINTECH", label: "Fintech", icon: Banknote },
  { id: "EDTECH", label: "Edtech", icon: GraduationCap },
  { id: "HEALTHTECH", label: "Healthtech", icon: HeartPulse },
  { id: "D2C", label: "D2C brand", icon: ShoppingBag },
  { id: "FOOD", label: "Food & beverage", icon: UtensilsCrossed },
  { id: "AGRITECH", label: "Agritech", icon: Sprout },
  { id: "LOGISTICS", label: "Logistics", icon: Truck },
  { id: "CLIMATETECH", label: "Climate", icon: Leaf },
  { id: "MANUFACTURING", label: "Manufacturing", icon: Factory },
  { id: "REAL_ESTATE", label: "Real estate", icon: Home },
  { id: "SERVICES", label: "Services", icon: Users },
  { id: "DEEPTECH", label: "Deep tech / AI", icon: Brain },
  { id: "ECOMMERCE", label: "E-commerce", icon: Package },
  { id: "OTHER", label: "Other", icon: Building2 },
];
const GEOS = [
  { id: "INDIA_TIER1", label: "Tier-1 cities" },
  { id: "INDIA_TIER2_3", label: "Tier-2/3 India" },
  { id: "PAN_INDIA", label: "Pan-India" },
  { id: "GLOBAL", label: "Global" },
];
const STAGES = [
  { id: "idea", label: "Just an idea", desc: "Exploring and validating" },
  { id: "mvp", label: "Building MVP", desc: "Product in progress or live beta" },
  { id: "growth", label: "Early traction", desc: "Paying customers, scaling up" },
];
const BUDGETS = ["< ₹5L", "₹5L – ₹25L", "₹25L – ₹1Cr", "₹1Cr – ₹5Cr", "> ₹5Cr"];
const TYPES = ["Product", "Service", "Marketplace", "Manufacturing", "Trading", "Export"];
const SKILLS = ["Engineering", "Sales", "Marketing", "Design", "Operations", "Finance", "Domain expert"];
const STATES = ["", "Karnataka", "Maharashtra", "Delhi", "Tamil Nadu", "Telangana", "Gujarat", "Uttar Pradesh", "West Bengal", "Rajasthan", "Kerala", "Haryana", "Punjab", "Madhya Pradesh", "Andhra Pradesh", "Odisha", "Bihar", "Assam", "Goa"];

const SAMPLES = [
  {
    name: "KrishiLens",
    problem: "Smallholder farmers lose 20–30% of their crop to diseases they spot too late. KrishiLens is a vernacular WhatsApp bot that diagnoses crop disease from a photo and recommends affordable treatments from nearby agri-input shops.",
    targetUsers: "Smallholder farmers in Maharashtra and Karnataka, and agri-input retailers",
    industry: "AGRITECH", geography: "INDIA_TIER2_3", stage: "mvp", budget: "₹5L – ₹25L", businessType: "Service", state: "Maharashtra",
  },
  {
    name: "ShiftKart",
    problem: "Small kirana stores can't predict demand, so they over-stock slow items and run out of fast movers. ShiftKart is an AI inventory and auto-reorder app that connects kiranas to distributors with credit.",
    targetUsers: "Kirana store owners in tier-2 cities",
    industry: "SAAS", geography: "INDIA_TIER2_3", stage: "idea", budget: "₹25L – ₹1Cr", businessType: "Marketplace", state: "Uttar Pradesh",
  },
  {
    name: "NeuroNest",
    problem: "Working parents in metros struggle to find trustworthy, structured after-school care. NeuroNest runs neighbourhood micro-centres with a learning curriculum, live CCTV for parents and healthy meals.",
    targetUsers: "Dual-income parents of children aged 4–12 in Bengaluru and Pune",
    industry: "EDTECH", geography: "INDIA_TIER1", stage: "idea", budget: "₹25L – ₹1Cr", businessType: "Service", state: "Karnataka",
  },
];

type Form = {
  name: string; problem: string; targetUsers: string; industry: string; geography: string; state: string;
  stage: string; teamSize: number; budget: string; businessType: string; primarySkill: string;
};

const STEPS = ["Your idea", "Market", "Context"];

export default function NewReportPage() {
  const router = useRouter();
  const { data: me } = useMe();
  const refreshMe = useRefreshMe();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [f, setF] = useState<Form>({
    name: "", problem: "", targetUsers: "", industry: "", geography: "PAN_INDIA", state: "",
    stage: "idea", teamSize: 1, budget: "< ₹5L", businessType: "", primarySkill: "",
  });
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));

  const errors = useMemo(() => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (f.name.trim().length < 2) e.name = "Give your idea a name";
    if (f.problem.trim().length < 30) e.problem = `Describe it in a bit more detail (${Math.max(0, 30 - f.problem.trim().length)} more characters)`;
    if (f.targetUsers.trim().length < 3) e.targetUsers = "Who is this for?";
    if (!f.industry) e.industry = "Pick an industry";
    return e;
  }, [f]);
  const stepValid = [!errors.name && !errors.problem, !errors.targetUsers && !errors.industry, true][step];
  const [touched, setTouched] = useState(false);
  const canAfford = (me?.credits ?? 0) >= 100;

  const go = (n: number) => {
    if (n > step && !stepValid) {
      setTouched(true);
      return;
    }
    setTouched(false);
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const submit = async () => {
    if (Object.keys(errors).length) {
      setTouched(true);
      toast.error("Please complete the required fields");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiClient<{ id: string }>("/api/v1/reports", { method: "POST", data: f });
      refreshMe();
      toast.success("Your AI analyst team is on it 🚀");
      router.push(`/report/${res.id}`);
    } catch (e) {
      const err = e as ApiError;
      if (err.status === 402) {
        toast.error(err.message, { action: { label: "Top up", onClick: () => router.push("/billing") } });
      } else toast.error(err.message || "Could not start the report");
      setSubmitting(false);
    }
  };

  const industry = INDUSTRIES.find((i) => i.id === f.industry);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="New report"
        title="Tell us about your idea"
        subtitle="The more specific you are, the sharper the analysis. Takes about 2 minutes to fill and ~1 minute to generate."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <Card className="overflow-hidden">
          {/* stepper */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-6 py-4">
            {STEPS.map((label, i) => (
              <React.Fragment key={label}>
                <button
                  onClick={() => (i < step ? go(i) : i === step + 1 ? go(i) : null)}
                  className={clsx("flex items-center gap-2 text-sm font-medium transition-colors", i <= step ? "text-white" : "text-white/35")}
                >
                  <span
                    className={clsx(
                      "grid h-7 w-7 place-items-center rounded-[999px] text-xs font-bold transition-all",
                      i < step ? "bg-[#2EE59D] text-black" : i === step ? "bg-white text-black" : "bg-white/[0.06] text-white/40"
                    )}
                  >
                    {i < step ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className="h-px flex-1 overflow-hidden bg-white/10">
                    <motion.div className="h-full bg-[#2EE59D]" animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: EASE }} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="relative min-h-[440px] overflow-hidden p-6 sm:p-8">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="space-y-6"
              >
                {step === 0 && (
                  <>
                    <div>
                      <p className="mb-2.5 flex items-center gap-1.5 text-xs text-white/45">
                        <Wand2 className="h-3.5 w-3.5 text-[#2EE59D]" /> Try a sample idea
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {SAMPLES.map((s) => (
                          <button
                            key={s.name}
                            onClick={() => setF((p) => ({ ...p, ...s }))}
                            className="rounded-[999px] border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 transition-colors hover:border-[#2EE59D]/40 hover:text-white"
                          >
                            {s.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Field label="Startup name" error={touched ? errors.name : undefined}>
                      <input className={inputCls} value={f.name} maxLength={80} onChange={(e) => set("name", e.target.value)} placeholder="e.g. KrishiLens" autoFocus />
                    </Field>
                    <Field label="What problem do you solve, and how?" hint={`${f.problem.length}/2000`} error={touched ? errors.problem : undefined}>
                      <textarea
                        className={clsx(inputCls, "min-h-[150px] resize-y leading-relaxed")}
                        value={f.problem}
                        maxLength={2000}
                        onChange={(e) => set("problem", e.target.value)}
                        placeholder="Describe the pain point, who feels it, and your solution. Mention anything unique about your approach."
                      />
                    </Field>
                  </>
                )}

                {step === 1 && (
                  <>
                    <Field label="Target customers" error={touched ? errors.targetUsers : undefined}>
                      <input className={inputCls} value={f.targetUsers} maxLength={300} onChange={(e) => set("targetUsers", e.target.value)} placeholder="e.g. Working parents in Pune with kids aged 4-12" />
                    </Field>
                    <div>
                      <p className="mb-2 text-[13px] font-medium text-white/75">Industry</p>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                        {INDUSTRIES.map((ind) => {
                          const on = f.industry === ind.id;
                          return (
                            <button
                              key={ind.id}
                              onClick={() => set("industry", ind.id)}
                              className={clsx(
                                "flex flex-col items-start gap-2 rounded-[14px] border p-3 text-left text-xs font-medium transition-all",
                                on ? "border-[#2EE59D]/60 bg-[#2EE59D]/10 text-white" : "border-white/[0.08] bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white"
                              )}
                            >
                              <ind.icon className={clsx("h-4 w-4", on ? "text-[#2EE59D]" : "text-white/40")} />
                              {ind.label}
                            </button>
                          );
                        })}
                      </div>
                      {touched && errors.industry && <p className="mt-1.5 text-xs text-rose-300">{errors.industry}</p>}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-[13px] font-medium text-white/75">Launch geography</p>
                        <div className="grid grid-cols-2 gap-1.5 rounded-[14px] bg-white/[0.03] p-1">
                          {GEOS.map((g) => (
                            <button
                              key={g.id}
                              onClick={() => set("geography", g.id)}
                              className={clsx("rounded-[10px] px-2 py-2 text-xs font-medium transition-colors", f.geography === g.id ? "bg-white text-black" : "text-white/55 hover:text-white")}
                            >
                              {g.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <Field label="Primary state" hint="optional — used for compliance">
                        <select className={inputCls} value={f.state} onChange={(e) => set("state", e.target.value)}>
                          {STATES.map((s) => (
                            <option key={s} value={s} className="bg-[#0c1211]">
                              {s || "Select a state"}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <p className="mb-2 text-[13px] font-medium text-white/75">Stage</p>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {STAGES.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => set("stage", s.id)}
                            className={clsx(
                              "rounded-[14px] border p-3.5 text-left transition-all",
                              f.stage === s.id ? "border-[#2EE59D]/60 bg-[#2EE59D]/10" : "border-white/[0.08] hover:border-white/20"
                            )}
                          >
                            <p className="text-sm font-semibold text-white">{s.label}</p>
                            <p className="mt-0.5 text-xs text-white/45">{s.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
                      <div>
                        <p className="mb-2 text-[13px] font-medium text-white/75">Team size</p>
                        <div className="flex items-center justify-between rounded-[12px] border border-white/10 bg-white/[0.03] p-1">
                          <button onClick={() => set("teamSize", Math.max(1, f.teamSize - 1))} className="grid h-8 w-8 place-items-center rounded-[8px] text-white/70 hover:bg-white/[0.08]" aria-label="Decrease team size">
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-lp-display text-lg font-bold text-white">{f.teamSize}</span>
                          <button onClick={() => set("teamSize", Math.min(500, f.teamSize + 1))} className="grid h-8 w-8 place-items-center rounded-[8px] text-white/70 hover:bg-white/[0.08]" aria-label="Increase team size">
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 text-[13px] font-medium text-white/75">Available budget</p>
                        <div className="flex flex-wrap gap-1.5">
                          {BUDGETS.map((b) => (
                            <button
                              key={b}
                              onClick={() => set("budget", b)}
                              className={clsx("rounded-[999px] border px-3 py-1.5 text-xs font-medium transition-colors", f.budget === b ? "border-[#2EE59D]/60 bg-[#2EE59D]/10 text-white" : "border-white/10 text-white/55 hover:text-white")}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-[13px] font-medium text-white/75">Business type <span className="font-normal text-white/35">· optional</span></p>
                        <div className="flex flex-wrap gap-1.5">
                          {TYPES.map((t) => (
                            <button key={t} onClick={() => set("businessType", f.businessType === t ? "" : t)} className={clsx("rounded-[999px] border px-3 py-1.5 text-xs font-medium transition-colors", f.businessType === t ? "border-violet-400/60 bg-violet-500/10 text-white" : "border-white/10 text-white/55 hover:text-white")}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 text-[13px] font-medium text-white/75">Your strongest skill <span className="font-normal text-white/35">· optional</span></p>
                        <div className="flex flex-wrap gap-1.5">
                          {SKILLS.map((t) => (
                            <button key={t} onClick={() => set("primarySkill", f.primarySkill === t ? "" : t)} className={clsx("rounded-[999px] border px-3 py-1.5 text-xs font-medium transition-colors", f.primarySkill === t ? "border-sky-400/60 bg-sky-500/10 text-white" : "border-white/10 text-white/55 hover:text-white")}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4">
            <Button variant="ghost" onClick={() => (step === 0 ? router.push("/dashboard") : go(step - 1))}>
              <ArrowLeft className="h-4 w-4" /> {step === 0 ? "Cancel" : "Back"}
            </Button>
            {step < 2 ? (
              <Button onClick={() => go(step + 1)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={submit} loading={submitting} disabled={!canAfford && !!me} className="min-w-[200px]">
                {!submitting && <Sparkles className="h-4 w-4" />} Generate report · 100 credits
              </Button>
            )}
          </div>
        </Card>

        {/* live preview */}
        <div className="space-y-4 lg:sticky lg:top-10 lg:self-start">
          <Card glow className="overflow-hidden p-5">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-[999px] bg-[#2EE59D]/20 blur-3xl" />
            <p className="font-lp-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Live preview</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-white/[0.06] text-[#2EE59D] ring-1 ring-white/10">
                {industry ? <industry.icon className="h-5 w-5" /> : <Rocket className="h-5 w-5" />}
              </span>
              <div className="min-w-0">
                <p className="truncate font-lp-display text-lg font-bold text-white">{f.name || "Your startup"}</p>
                <p className="text-xs text-white/45">{industry?.label || "Industry"} · {GEOS.find((g) => g.id === f.geography)?.label}</p>
              </div>
            </div>
            <p className="mt-4 line-clamp-4 text-[13px] leading-relaxed text-white/55">{f.problem || "Your idea description will appear here as you type…"}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge tone="green">{STAGES.find((s) => s.id === f.stage)?.label}</Badge>
              <Badge>{f.budget}</Badge>
              <Badge>{f.teamSize} {f.teamSize === 1 ? "founder" : "people"}</Badge>
              {f.businessType && <Badge tone="violet">{f.businessType}</Badge>}
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-semibold text-white">What you&apos;ll get</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-white/60">
              {["Viability score", "Market sizing", "Competitors", "Personas", "5-yr financials", "SWOT & PESTLE", "Business model", "Go-to-market", "Risk matrix", "Legal & tax", "Hiring plan", "Funding & pitch", "Launch roadmap", "AI Co-Founder"].map((x) => (
                <li key={x} className="flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#2EE59D]" /> {x}
                </li>
              ))}
            </ul>
            <div className={clsx("mt-4 flex items-center justify-between rounded-[12px] px-3 py-2.5 text-xs", canAfford || !me ? "bg-white/[0.04] text-white/60" : "bg-rose-500/10 text-rose-200")}>
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[#2EE59D]" /> Balance: {me ? me.credits.toLocaleString("en-IN") : "—"} credits
              </span>
              {!canAfford && me && (
                <a href="/billing" className="font-semibold underline">
                  Top up
                </a>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
