/** Credit packs — shared by the billing UI and the payments API. */
export const CREDIT_PACKS = {
  STARTER: { name: "Starter", amountPaise: 49_900, credits: 500, reports: 5, perks: ["5 full startup reports", "All 14 analysis sections", "PDF export & share links", "Credits never expire"] },
  PRO: { name: "Pro", amountPaise: 149_900, credits: 2_000, reports: 20, perks: ["20 full startup reports", "25% cheaper per report", "Unlimited AI Co-Founder chat", "Side-by-side idea comparison"] },
  AGENCY: { name: "Agency", amountPaise: 299_900, credits: 5_000, reports: 50, perks: ["50 full startup reports", "40% cheaper per report", "Ideal for incubators & classrooms", "Priority generation"] },
} as const;
export type PackId = keyof typeof CREDIT_PACKS;
export const REPORT_COST = 100;
