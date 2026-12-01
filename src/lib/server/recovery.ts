import { db } from "@/lib/db";
import { REPORT_CREDIT_COST } from "./env";

/**
 * A report is "stale" when generation stopped making progress — e.g. the
 * serverless function hit its time limit mid-run. The orchestrator touches
 * `updatedAt` after every section, so a live run is never stale.
 */
export const STALE_MS = 6 * 60_000;

/** Fail stale reports and refund their credits exactly once. Safe to call on any request. */
export async function recoverStaleReports(filter: { userId?: string; reportId?: string }) {
  const cutoff = new Date(Date.now() - STALE_MS);
  const stale = await db.report.findMany({
    where: {
      ...(filter.reportId ? { id: filter.reportId } : {}),
      ...(filter.userId ? { userId: filter.userId } : {}),
      deletedAt: null,
      status: { in: ["PENDING", "PROCESSING"] },
      updatedAt: { lt: cutoff },
    },
    select: { id: true, userId: true },
    take: 20,
  });
  for (const r of stale) {
    await db.$transaction(async (tx) => {
      const claimed = await tx.report.updateMany({
        where: { id: r.id, status: { in: ["PENDING", "PROCESSING"] }, updatedAt: { lt: cutoff } },
        data: {
          status: "FAILED",
          errorMessage: "Generation took too long and was stopped. Your credits have been refunded — please try again.",
        },
      });
      if (claimed.count !== 1) return;
      await tx.user.update({ where: { id: r.userId }, data: { credits: { increment: REPORT_CREDIT_COST } } });
      await tx.usageLog.create({ data: { userId: r.userId, action: "credits.refund", metadata: { reportId: r.id, credits: REPORT_CREDIT_COST, reason: "stale" } } });
    });
  }
  return stale.length;
}
