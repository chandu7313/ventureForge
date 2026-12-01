import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { notFound, rateLimit, readJson, requireUser, route, v } from "@/lib/server/http";
import { generateText, type ChatMessage } from "@/lib/ai/providers";
import { ideaContext } from "@/lib/ai/orchestrator";
import { readSections } from "@/lib/report/schema";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
type Ctx = { params: { id: string } };

async function ownedReport(req: Request, id: string) {
  const user = await requireUser(req);
  const report = await db.report.findFirst({ where: { id, userId: user.id, deletedAt: null }, include: { idea: true } });
  if (!report) throw notFound("Report not found");
  return { user, report };
}

export const GET = route<Ctx>(async (req, { params }) => {
  const { report } = await ownedReport(req, params.id);
  const messages = await db.chatMessage.findMany({
    where: { reportId: report.id },
    orderBy: { createdAt: "asc" },
    take: 100,
    select: { id: true, role: true, content: true, createdAt: true },
  });
  return NextResponse.json({ messages });
});

export const POST = route<Ctx>(async (req, { params }) => {
  const { user, report } = await ownedReport(req, params.id);
  await rateLimit(`chat:${user.id}`, 30, 60 * 60_000);
  const { message } = await readJson(req);
  const content = v.str(message, "Message", { min: 1, max: 2000 })!;

  const s = readSections(report);
  const context = [
    ideaContext(report.idea),
    s.summary && `Verdict: ${s.summary.verdict} (overall ${s.summary.scores.overall}/100). ${s.summary.summary}`,
    s.market && `Market: TAM ₹${s.market.tam.inrCr} Cr, SAM ₹${s.market.sam.inrCr} Cr, SOM ₹${s.market.som.inrCr} Cr, CAGR ${s.market.cagr}%.`,
    s.competitors && `Competitors: ${s.competitors.competitors.map((c) => `${c.name} (${c.pricing})`).join("; ")}.`,
    s.financial &&
      `Financials (₹ Lakh): startup cost ${s.financial.startupCost.total}, burn ${s.financial.monthlyBurn}/mo, break-even month ${s.financial.breakEvenMonth}, revenue by year ${s.financial.projections.map((p) => p.revenue).join(" / ")}. CAC ₹${s.financial.unitEconomics.cac}, LTV ₹${s.financial.unitEconomics.ltv}.`,
    s.risks && `Top risks: ${s.risks.risks.slice(0, 4).map((r) => r.name).join("; ")}.`,
    s.gtm && `GTM channels: ${s.gtm.channels.map((c) => c.name).join(", ")}.`,
    s.funding && `Funding need ₹${s.funding.totalRequired} Lakh; options: ${s.funding.options.map((o) => o.name).join(", ")}.`,
  ]
    .filter(Boolean)
    .join("\n");

  const history = await db.chatMessage.findMany({
    where: { reportId: report.id },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  const messages: ChatMessage[] = [
    {
      role: "system",
      content: `You are the founder's AI Co-Founder inside VentureForge AI — sharp, practical, encouraging but honest.
Ground every answer in the report data below; when you go beyond it, say so. Use ₹ and Indian context.
Keep answers concise (under 180 words) and use short bullet points for action items. Use **bold** sparingly.

REPORT CONTEXT
${context}`,
    },
    ...history.reverse().map((m) => ({ role: (m.role === "assistant" ? "assistant" : "user") as ChatMessage["role"], content: m.content })),
    { role: "user", content },
  ];

  const { text } = await generateText(messages);
  const [, reply] = await db.$transaction([
    db.chatMessage.create({ data: { reportId: report.id, role: "user", content } }),
    db.chatMessage.create({ data: { reportId: report.id, role: "assistant", content: text } }),
  ]);
  return NextResponse.json({ message: { id: reply.id, role: "assistant", content: reply.content, createdAt: reply.createdAt } });
});

export const DELETE = route<Ctx>(async (req, { params }) => {
  const { report } = await ownedReport(req, params.id);
  await db.chatMessage.deleteMany({ where: { reportId: report.id } });
  return NextResponse.json({ ok: true });
});
