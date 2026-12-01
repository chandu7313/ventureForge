/**
 * Canonical report schema shared by the AI pipeline (server) and the report
 * workspace (client). Every section has: a type, a DB column, a prompt shape,
 * and a normalizer that turns arbitrary model output into safe, render-ready data.
 *
 * Units: market sizes in ₹ Crore, financial amounts in ₹ Lakh unless noted.
 */

/* ── Coercion helpers ─────────────────────────────────────────────── */
const s = (x: unknown, fb = ""): string =>
  typeof x === "string" ? x.trim() : typeof x === "number" ? String(x) : fb;
const n = (x: unknown, fb = 0): number => {
  if (typeof x === "number" && Number.isFinite(x)) return x;
  if (typeof x === "string") {
    const m = x.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
    if (m) return parseFloat(m[0]);
  }
  return fb;
};
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const arr = <T>(x: unknown, map: (v: any) => T, max = 12): T[] =>
  (Array.isArray(x) ? x : []).filter((v) => v !== null && v !== undefined).slice(0, max).map(map);
const strs = (x: unknown, max = 10) => arr(x, (v) => s(typeof v === "object" ? v?.text ?? v?.name ?? JSON.stringify(v) : v), max).filter(Boolean);
const level = (x: unknown): "High" | "Medium" | "Low" => {
  const t = s(x).toLowerCase();
  return t.startsWith("h") ? "High" : t.startsWith("l") ? "Low" : "Medium";
};

/* ── Types ────────────────────────────────────────────────────────── */
/** A web source retrieved by live research and cited by the model. */
export interface Source { title: string; url: string }
const sources = (x: unknown): Source[] =>
  arr(x, (v) => ({ title: s(v?.title), url: s(v?.url) }), 8).filter((v) => /^https:\/\//.test(v.url));

export interface MarketSize { inrCr: number; usdM: number; rationale: string }
export interface MarketData {
  tam: MarketSize; sam: MarketSize; som: MarketSize; cagr: number;
  analysis: string; icp: string;
  segments: { name: string; sharePct: number; description: string }[];
  growth: { year: number; valueInrCr: number }[];
  tailwinds: string[]; headwinds: string[];
  sources?: Source[];
}
export interface Competitor {
  name: string; type: "Direct" | "Indirect"; description: string; pricing: string; funding: string;
  strengths: string[]; weaknesses: string[]; priceScore: number; qualityScore: number; threat: "High" | "Medium" | "Low";
}
export interface CompetitorData { competitors: Competitor[]; positioning: string; differentiators: string[]; gaps: string[]; sources?: Source[] }
export interface Persona {
  name: string; age: string; occupation: string; location: string; income: string; bio: string;
  goals: string[]; painPoints: string[]; channels: string[]; buyingTriggers: string[]; quote: string; willingnessToPay: string;
}
export interface PersonaData { personas: Persona[] }
export interface FinancialData {
  startupCost: { total: number; breakdown: { item: string; amount: number }[] };
  monthlyBurn: number; breakEvenMonth: number;
  projections: { year: number; revenue: number; costs: number; profit: number }[];
  unitEconomics: { avgOrderValue: number; cac: number; ltv: number; ltvCacRatio: number; grossMarginPct: number; paybackMonths: number };
  scenarios: { name: string; year3Revenue: number; note: string }[];
  assumptions: string[];
}
export interface SwotData {
  strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[];
  pestle: { factor: string; impact: "High" | "Medium" | "Low"; insight: string }[];
}
export interface BusinessModelData {
  canvas: Record<"keyPartners" | "keyActivities" | "keyResources" | "valuePropositions" | "customerRelationships" | "channels" | "customerSegments" | "costStructure" | "revenueStreams", string[]>;
  revenueModel: string;
  pricing: { tier: string; price: string; features: string[] }[];
  journey: { stage: string; action: string; touchpoint: string }[];
}
export interface GtmData {
  positioning: string; tagline: string; launchBudget: number;
  channels: { name: string; budgetPct: number; cac: string; rationale: string }[];
  phases: { name: string; focus: string; actions: string[]; kpi: string }[];
  campaigns: { name: string; description: string }[];
  kpis: { metric: string; target: string }[];
}
export interface RiskData {
  overall: "High" | "Medium" | "Low";
  risks: { name: string; category: string; likelihood: number; impact: number; mitigation: string }[];
}
export interface ComplianceData {
  recommendedStructure: string; reasoning: string;
  structures: { type: string; recommended: boolean; setupCost: string; pros: string[]; cons: string[] }[];
  registrations: { name: string; authority: string; mandatory: boolean; cost: string; timeline: string; link: string }[];
  taxes: { name: string; rate: string; notes: string }[];
  ongoing: { task: string; frequency: string }[];
  sources?: Source[];
}
export interface TeamData {
  founders: { role: string; focus: string; responsibilities: string[] }[];
  hiring: { phase: string; role: string; monthlySalary: number; priority: "High" | "Medium" | "Low"; why: string }[];
  advisors: { type: string; why: string }[];
  culture: string[];
}
export interface OperationsData {
  workspace: { type: string; location: string; monthlyCost: number };
  equipment: { item: string; cost: number }[];
  techStack: { layer: string; tools: string[] }[];
  suppliers: { category: string; examples: string[]; notes: string }[];
  sops: { title: string; steps: string[] }[];
}
export interface FundingData {
  totalRequired: number; runwayMonths: number;
  options: { name: string; type: string; amount: string; suitability: "High" | "Medium" | "Low"; notes: string }[];
  useOfFunds: { category: string; pct: number }[];
  pitchDeck: { title: string; points: string[] }[];
  sources?: Source[];
}
export interface RoadmapData {
  phases: { name: string; timeline: string; goal: string; tasks: { task: string; category: string; owner: string }[] }[];
}
export interface SummaryData {
  headline: string; summary: string; verdict: "FUND" | "WATCH" | "PASS"; verdictReason: string;
  scores: { overall: number; market: number; revenue: number; moat: number; risk: number; investor: number };
  strengths: string[]; concerns: string[]; nextSteps: string[];
}

/* ── Normalizers ──────────────────────────────────────────────────── */
const size = (x: any): MarketSize => ({ inrCr: n(x?.inrCr ?? x?.inr ?? x), usdM: n(x?.usdM ?? x?.usd), rationale: s(x?.rationale ?? x?.method) });

export const normalize = {
  market: (d: any): MarketData => ({
    tam: size(d?.tam), sam: size(d?.sam), som: size(d?.som),
    cagr: clamp(n(d?.cagr ?? d?.tam?.cagr), 0, 200),
    analysis: s(d?.analysis), icp: s(d?.icp),
    segments: arr(d?.segments, (x) => ({ name: s(x?.name), sharePct: clamp(n(x?.sharePct ?? x?.share), 0, 100), description: s(x?.description) }), 6),
    growth: arr(d?.growth, (x) => ({ year: n(x?.year), valueInrCr: n(x?.valueInrCr ?? x?.value) }), 8).filter((g) => g.year > 0),
    tailwinds: strs(d?.tailwinds, 6), headwinds: strs(d?.headwinds, 6),
    sources: sources(d?.sources),
  }),
  competitors: (d: any): CompetitorData => ({
    competitors: arr(d?.competitors, (c) => ({
      name: s(c?.name, "Unknown"), type: s(c?.type).toLowerCase().startsWith("ind") ? "Indirect" : "Direct",
      description: s(c?.description), pricing: s(c?.pricing), funding: s(c?.funding ?? c?.fundingStage),
      strengths: strs(c?.strengths, 4), weaknesses: strs(c?.weaknesses, 4),
      priceScore: clamp(n(c?.priceScore, 5), 1, 10), qualityScore: clamp(n(c?.qualityScore, 5), 1, 10), threat: level(c?.threat),
    }) as Competitor, 8),
    positioning: s(d?.positioning), differentiators: strs(d?.differentiators, 6), gaps: strs(d?.gaps, 6),
    sources: sources(d?.sources),
  }),
  personas: (d: any): PersonaData => ({
    personas: arr(d?.personas, (p) => ({
      name: s(p?.name, "Persona"), age: s(p?.age), occupation: s(p?.occupation), location: s(p?.location), income: s(p?.income),
      bio: s(p?.bio), goals: strs(p?.goals, 5), painPoints: strs(p?.painPoints, 5), channels: strs(p?.channels, 5),
      buyingTriggers: strs(p?.buyingTriggers, 4), quote: s(p?.quote), willingnessToPay: s(p?.willingnessToPay),
    }), 4),
  }),
  financial: (d: any): FinancialData => ({
    startupCost: {
      total: n(d?.startupCost?.total),
      breakdown: arr(d?.startupCost?.breakdown, (x) => ({ item: s(x?.item), amount: n(x?.amount) }), 8),
    },
    monthlyBurn: n(d?.monthlyBurn), breakEvenMonth: clamp(n(d?.breakEvenMonth, 18), 1, 120),
    projections: arr(d?.projections, (x, ) => ({ year: n(x?.year), revenue: n(x?.revenue), costs: n(x?.costs), profit: n(x?.profit, n(x?.revenue) - n(x?.costs)) }), 5),
    unitEconomics: {
      avgOrderValue: n(d?.unitEconomics?.avgOrderValue), cac: n(d?.unitEconomics?.cac), ltv: n(d?.unitEconomics?.ltv),
      ltvCacRatio: n(d?.unitEconomics?.ltvCacRatio, n(d?.unitEconomics?.ltv) / Math.max(1, n(d?.unitEconomics?.cac, 1))),
      grossMarginPct: clamp(n(d?.unitEconomics?.grossMarginPct), -100, 100), paybackMonths: n(d?.unitEconomics?.paybackMonths),
    },
    scenarios: arr(d?.scenarios, (x) => ({ name: s(x?.name), year3Revenue: n(x?.year3Revenue), note: s(x?.note) }), 3),
    assumptions: strs(d?.assumptions, 8),
  }),
  swot: (d: any): SwotData => ({
    strengths: strs(d?.strengths, 6), weaknesses: strs(d?.weaknesses, 6), opportunities: strs(d?.opportunities, 6), threats: strs(d?.threats, 6),
    pestle: arr(d?.pestle, (x) => ({ factor: s(x?.factor), impact: level(x?.impact), insight: s(x?.insight) }), 6),
  }),
  business_model: (d: any): BusinessModelData => {
    const c = d?.canvas || {};
    const keys = ["keyPartners", "keyActivities", "keyResources", "valuePropositions", "customerRelationships", "channels", "customerSegments", "costStructure", "revenueStreams"] as const;
    return {
      canvas: Object.fromEntries(keys.map((k) => [k, strs(c[k], 5)])) as BusinessModelData["canvas"],
      revenueModel: s(d?.revenueModel),
      pricing: arr(d?.pricing, (x) => ({ tier: s(x?.tier), price: s(x?.price), features: strs(x?.features, 5) }), 4),
      journey: arr(d?.journey, (x) => ({ stage: s(x?.stage), action: s(x?.action), touchpoint: s(x?.touchpoint) }), 6),
    };
  },
  gtm: (d: any): GtmData => ({
    positioning: s(d?.positioning), tagline: s(d?.tagline), launchBudget: n(d?.launchBudget),
    channels: arr(d?.channels, (x) => ({ name: s(x?.name), budgetPct: clamp(n(x?.budgetPct), 0, 100), cac: s(x?.cac), rationale: s(x?.rationale) }), 6),
    phases: arr(d?.phases, (x) => ({ name: s(x?.name), focus: s(x?.focus), actions: strs(x?.actions, 5), kpi: s(x?.kpi) }), 4),
    campaigns: arr(d?.campaigns, (x) => ({ name: s(x?.name), description: s(x?.description) }), 4),
    kpis: arr(d?.kpis, (x) => ({ metric: s(x?.metric), target: s(x?.target) }), 6),
  }),
  risks: (d: any): RiskData => ({
    overall: level(d?.overall),
    risks: arr(d?.risks, (x) => ({
      name: s(x?.name), category: s(x?.category, "Business"), likelihood: clamp(Math.round(n(x?.likelihood, 3)), 1, 5),
      impact: clamp(Math.round(n(x?.impact, 3)), 1, 5), mitigation: s(x?.mitigation),
    }), 10),
  }),
  compliance: (d: any): ComplianceData => ({
    recommendedStructure: s(d?.recommendedStructure), reasoning: s(d?.reasoning),
    structures: arr(d?.structures, (x) => ({ type: s(x?.type), recommended: !!x?.recommended, setupCost: s(x?.setupCost), pros: strs(x?.pros, 4), cons: strs(x?.cons, 4) }), 4),
    registrations: arr(d?.registrations, (x) => ({
      name: s(x?.name), authority: s(x?.authority), mandatory: x?.mandatory !== false, cost: s(x?.cost), timeline: s(x?.timeline),
      link: /^https:\/\//.test(s(x?.link)) ? s(x?.link) : "",
    }), 10),
    taxes: arr(d?.taxes, (x) => ({ name: s(x?.name), rate: s(x?.rate), notes: s(x?.notes) }), 6),
    ongoing: arr(d?.ongoing, (x) => ({ task: s(x?.task), frequency: s(x?.frequency) }), 8),
    sources: sources(d?.sources),
  }),
  team: (d: any): TeamData => ({
    founders: arr(d?.founders, (x) => ({ role: s(x?.role), focus: s(x?.focus), responsibilities: strs(x?.responsibilities, 5) }), 4),
    hiring: arr(d?.hiring, (x) => ({ phase: s(x?.phase), role: s(x?.role), monthlySalary: n(x?.monthlySalary), priority: level(x?.priority), why: s(x?.why) }), 10),
    advisors: arr(d?.advisors, (x) => ({ type: s(x?.type), why: s(x?.why) }), 4),
    culture: strs(d?.culture, 5),
  }),
  operations: (d: any): OperationsData => ({
    workspace: { type: s(d?.workspace?.type), location: s(d?.workspace?.location), monthlyCost: n(d?.workspace?.monthlyCost) },
    equipment: arr(d?.equipment, (x) => ({ item: s(x?.item), cost: n(x?.cost) }), 8),
    techStack: arr(d?.techStack, (x) => ({ layer: s(x?.layer), tools: strs(x?.tools, 5) }), 6),
    suppliers: arr(d?.suppliers, (x) => ({ category: s(x?.category), examples: strs(x?.examples, 4), notes: s(x?.notes) }), 5),
    sops: arr(d?.sops, (x) => ({ title: s(x?.title), steps: strs(x?.steps, 6) }), 4),
  }),
  funding: (d: any): FundingData => ({
    totalRequired: n(d?.totalRequired), runwayMonths: n(d?.runwayMonths),
    options: arr(d?.options, (x) => ({ name: s(x?.name), type: s(x?.type), amount: s(x?.amount), suitability: level(x?.suitability), notes: s(x?.notes) }), 8),
    useOfFunds: arr(d?.useOfFunds, (x) => ({ category: s(x?.category), pct: clamp(n(x?.pct), 0, 100) }), 6),
    pitchDeck: arr(d?.pitchDeck, (x) => ({ title: s(x?.title), points: strs(x?.points, 4) }), 12),
    sources: sources(d?.sources),
  }),
  roadmap: (d: any): RoadmapData => ({
    phases: arr(d?.phases, (p) => ({
      name: s(p?.name), timeline: s(p?.timeline), goal: s(p?.goal),
      tasks: arr(p?.tasks, (t) => ({ task: s(t?.task ?? t), category: s(t?.category), owner: s(t?.owner) }), 8),
    }), 5),
  }),
  summary: (d: any): SummaryData => {
    const sc = d?.scores || {};
    const score = (x: unknown) => clamp(Math.round(n(x, 50)), 0, 100);
    const scores = { overall: score(sc.overall), market: score(sc.market), revenue: score(sc.revenue), moat: score(sc.moat), risk: score(sc.risk), investor: score(sc.investor) };
    const vRaw = s(d?.verdict).toUpperCase();
    const verdict = (["FUND", "WATCH", "PASS"].includes(vRaw) ? vRaw : scores.overall >= 72 ? "FUND" : scores.overall >= 50 ? "WATCH" : "PASS") as SummaryData["verdict"];
    return {
      headline: s(d?.headline), summary: s(d?.summary), verdict, verdictReason: s(d?.verdictReason), scores,
      strengths: strs(d?.strengths, 5), concerns: strs(d?.concerns, 5), nextSteps: strs(d?.nextSteps, 5),
    };
  },
};

/* ── Section registry ─────────────────────────────────────────────── */
export type SectionKey =
  | "market" | "competitors" | "personas" | "financial" | "swot" | "business_model" | "gtm"
  | "risks" | "compliance" | "team" | "operations" | "funding" | "roadmap" | "summary";

export type ReportColumn =
  | "marketData" | "competitorData" | "personaData" | "financialData" | "swotData" | "businessModelData" | "gtmData"
  | "riskData" | "complianceData" | "teamData" | "infrastructureData" | "fundingData" | "launchChecklistData" | "aiRecommendations";

export interface SectionDef { key: SectionKey; title: string; column: ReportColumn; shape: string; focus: string }

export const SECTIONS: SectionDef[] = [
  {
    key: "market", title: "Market Analysis", column: "marketData",
    focus: `Size the market for THIS product — what the target customers would spend on this kind of solution — not the size of the customers' whole industry.
Prefer bottom-up logic (number of target customers × realistic annual spend per customer) and sanity-check it top-down.
UNITS: inrCr is ₹ Crore. 1 lakh crore = 1,00,000 Cr. $1 million ≈ ₹8.3 Cr, $1 billion ≈ ₹8,300 Cr. India's entire GDP is only ~3,30,00,000 Cr,
so a startup's TAM is almost always far below that. usdM is US$ millions and must equal inrCr ÷ 8.3. Ensure SOM ≤ SAM ≤ TAM.`,
    shape: `{ "tam": { "inrCr": number, "usdM": number, "rationale": string }, "sam": {same}, "som": {same, realistic 3-year capture},
  "cagr": number (percent), "analysis": string (3-4 sentences), "icp": string,
  "segments": [{ "name": string, "sharePct": number, "description": string }] (3-4, shares sum to 100),
  "growth": [{ "year": number, "valueInrCr": number }] (6 points, current year to +5),
  "tailwinds": string[] (4), "headwinds": string[] (3) }`,
  },
  {
    key: "competitors", title: "Competitor Intelligence", column: "competitorData",
    focus: "Name REAL companies operating in India in this space where possible (mark smaller/unknown ones honestly).",
    shape: `{ "competitors": [{ "name": string, "type": "Direct"|"Indirect", "description": string, "pricing": string, "funding": string,
  "strengths": string[] (2-3), "weaknesses": string[] (2-3), "priceScore": number (1 cheap-10 premium), "qualityScore": number (1-10), "threat": "High"|"Medium"|"Low" }] (5-6),
  "positioning": string, "differentiators": string[] (3-4), "gaps": string[] (3) }`,
  },
  {
    key: "personas", title: "Customer Personas", column: "personaData",
    focus: "Create distinct, believable Indian customer personas for this exact idea.",
    shape: `{ "personas": [{ "name": string (Indian first name + short label), "age": string, "occupation": string, "location": string, "income": string,
  "bio": string (2 sentences), "goals": string[] (3), "painPoints": string[] (3), "channels": string[] (3), "buyingTriggers": string[] (2-3),
  "quote": string (first person), "willingnessToPay": string }] (3) }`,
  },
  {
    key: "financial", title: "Financial Model", column: "financialData",
    focus: "Build a realistic 5-year model consistent with the stated budget and team size. All money values in ₹ Lakh unless the field says ₹.",
    shape: `{ "startupCost": { "total": number (₹ Lakh), "breakdown": [{ "item": string, "amount": number (₹ Lakh) }] (4-6) },
  "monthlyBurn": number (₹ Lakh), "breakEvenMonth": number,
  "projections": [{ "year": 1..5, "revenue": number (₹ Lakh), "costs": number (₹ Lakh), "profit": number (₹ Lakh) }] (5),
  "unitEconomics": { "avgOrderValue": number (₹), "cac": number (₹), "ltv": number (₹), "ltvCacRatio": number, "grossMarginPct": number, "paybackMonths": number },
  "scenarios": [{ "name": "Conservative"|"Base"|"Optimistic", "year3Revenue": number (₹ Lakh), "note": string }],
  "assumptions": string[] (4-5) }`,
  },
  {
    key: "swot", title: "SWOT & PESTLE", column: "swotData",
    focus: "Be specific to this idea and the Indian operating environment.",
    shape: `{ "strengths": string[] (4), "weaknesses": string[] (4), "opportunities": string[] (4), "threats": string[] (4),
  "pestle": [{ "factor": "Political"|"Economic"|"Social"|"Technological"|"Legal"|"Environmental", "impact": "High"|"Medium"|"Low", "insight": string }] (6, one per factor) }`,
  },
  {
    key: "business_model", title: "Business Model", column: "businessModelData",
    focus: "Fill a Business Model Canvas, a pricing strategy in ₹, and the customer journey.",
    shape: `{ "canvas": { "keyPartners": string[], "keyActivities": string[], "keyResources": string[], "valuePropositions": string[], "customerRelationships": string[],
  "channels": string[], "customerSegments": string[], "costStructure": string[], "revenueStreams": string[] } (3-4 items each),
  "revenueModel": string, "pricing": [{ "tier": string, "price": string (₹), "features": string[] (3) }] (2-3),
  "journey": [{ "stage": "Awareness"|"Consideration"|"Purchase"|"Onboarding"|"Retention"|"Advocacy", "action": string, "touchpoint": string }] (5-6) }`,
  },
  {
    key: "gtm", title: "Go-to-Market", column: "gtmData",
    focus: "Practical 90-day go-to-market for India with channel-level CAC estimates.",
    shape: `{ "positioning": string, "tagline": string, "launchBudget": number (₹ Lakh),
  "channels": [{ "name": string, "budgetPct": number, "cac": string (₹), "rationale": string }] (4-5, budgetPct sums to 100),
  "phases": [{ "name": "Days 1-30"|"Days 31-60"|"Days 61-90", "focus": string, "actions": string[] (3-4), "kpi": string }] (3),
  "campaigns": [{ "name": string, "description": string }] (3), "kpis": [{ "metric": string, "target": string }] (4-5) }`,
  },
  {
    key: "risks", title: "Risk Analysis", column: "riskData",
    focus: "Cover market, financial, operational, regulatory and competitive risk. Score likelihood and impact honestly.",
    shape: `{ "overall": "High"|"Medium"|"Low", "risks": [{ "name": string, "category": "Market"|"Financial"|"Operational"|"Regulatory"|"Competitive"|"Technology",
  "likelihood": number (1-5), "impact": number (1-5), "mitigation": string }] (6-8) }`,
  },
  {
    key: "compliance", title: "Legal & Compliance", column: "complianceData",
    focus: "Indian legal structure, registrations and taxes that actually apply to this business. Only include official https links you are confident exist (e.g. gst.gov.in, mca.gov.in, udyamregistration.gov.in, foscos.fssai.gov.in), else empty string.",
    shape: `{ "recommendedStructure": string, "reasoning": string,
  "structures": [{ "type": string, "recommended": boolean, "setupCost": string (₹), "pros": string[] (2-3), "cons": string[] (2) }] (3),
  "registrations": [{ "name": string, "authority": string, "mandatory": boolean, "cost": string (₹), "timeline": string, "link": string }] (5-8),
  "taxes": [{ "name": string, "rate": string, "notes": string }] (3-4), "ongoing": [{ "task": string, "frequency": string }] (4-5) }`,
  },
  {
    key: "team", title: "Team & Hiring", column: "teamData",
    focus: "Founding roles and a phased hiring plan with Indian market salaries.",
    shape: `{ "founders": [{ "role": string, "focus": string, "responsibilities": string[] (3) }] (2-3),
  "hiring": [{ "phase": "0-6 months"|"6-12 months"|"Year 2", "role": string, "monthlySalary": number (₹), "priority": "High"|"Medium"|"Low", "why": string }] (5-7),
  "advisors": [{ "type": string, "why": string }] (2-3), "culture": string[] (3) }`,
  },
  {
    key: "operations", title: "Operations & Tech", column: "infrastructureData",
    focus: "Workspace, equipment, technology stack, suppliers and core SOPs needed to run this business day to day.",
    shape: `{ "workspace": { "type": string, "location": string, "monthlyCost": number (₹) },
  "equipment": [{ "item": string, "cost": number (₹) }] (4-6), "techStack": [{ "layer": string, "tools": string[] }] (4-5),
  "suppliers": [{ "category": string, "examples": string[], "notes": string }] (3-4), "sops": [{ "title": string, "steps": string[] (4-5) }] (3) }`,
  },
  {
    key: "funding", title: "Funding & Pitch", column: "fundingData",
    focus: "Funding options available in India (government schemes like Startup India Seed Fund, Mudra, PMEGP where relevant; angels; VCs) and a 10-slide pitch outline.",
    shape: `{ "totalRequired": number (₹ Lakh), "runwayMonths": number,
  "options": [{ "name": string, "type": "Grant"|"Loan"|"Equity"|"Bootstrap"|"Revenue", "amount": string (₹), "suitability": "High"|"Medium"|"Low", "notes": string }] (5-6),
  "useOfFunds": [{ "category": string, "pct": number }] (4-5, sums to 100),
  "pitchDeck": [{ "title": string, "points": string[] (2-3) }] (10) }`,
  },
  {
    key: "roadmap", title: "Launch Roadmap", column: "launchChecklistData",
    focus: "A dependency-ordered 6-month launch plan.",
    shape: `{ "phases": [{ "name": string, "timeline": string (e.g. "Weeks 1-4"), "goal": string,
  "tasks": [{ "task": string, "category": "Legal"|"Product"|"Marketing"|"Operations"|"Finance"|"Hiring", "owner": string }] (4-5) }] (4) }`,
  },
  {
    key: "summary", title: "Executive Summary", column: "aiRecommendations",
    focus: "Synthesize the analysis into an investor-style verdict. Be honest — weak ideas must get low scores. Scores are 0-100 where higher is better (for risk: higher = safer).",
    shape: `{ "headline": string (max 12 words), "summary": string (4-5 sentences), "verdict": "FUND"|"WATCH"|"PASS", "verdictReason": string,
  "scores": { "overall": number, "market": number, "revenue": number, "moat": number, "risk": number, "investor": number },
  "strengths": string[] (3), "concerns": string[] (3), "nextSteps": string[] (4) }`,
  },
];

export const SECTION_BY_KEY = Object.fromEntries(SECTIONS.map((x) => [x.key, x])) as Record<SectionKey, SectionDef>;
export const TOTAL_SECTIONS = SECTIONS.length;

/** Read every section from a report row into a typed bundle (client + server). */
export function readSections(report: any) {
  const pick = <K extends SectionKey>(k: K) => {
    const raw = report?.[SECTION_BY_KEY[k].column];
    if (!raw || typeof raw !== "object" || (raw as any).error) return null;
    return (normalize as any)[k](raw) as ReturnType<(typeof normalize)[K]>;
  };
  return {
    market: pick("market"), competitors: pick("competitors"), personas: pick("personas"), financial: pick("financial"),
    swot: pick("swot"), business_model: pick("business_model"), gtm: pick("gtm"), risks: pick("risks"),
    compliance: pick("compliance"), team: pick("team"), operations: pick("operations"), funding: pick("funding"),
    roadmap: pick("roadmap"), summary: pick("summary"),
  };
}
export type ReportSections = ReturnType<typeof readSections>;
