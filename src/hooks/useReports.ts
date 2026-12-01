"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

export interface ReportListItem {
  id: string;
  status: "PENDING" | "PROCESSING" | "DONE" | "FAILED";
  createdAt: string;
  overallScore: number | null;
  marketScore: number | null;
  revenueScore: number | null;
  moatScore: number | null;
  riskScore: number | null;
  investorScore: number | null;
  verdict: "FUND" | "WATCH" | "PASS" | null;
  completedSections: number | null;
  totalSections: number | null;
  idea: { id: string; name: string; industry: string; problem: string; stage: string };
}

export function useReports(limit = 50) {
  return useQuery<{ items: ReportListItem[]; meta: { total: number } }>({
    queryKey: ["reports", limit],
    queryFn: () => apiClient(`/api/v1/reports?limit=${limit}`),
    refetchInterval: (q) => (q.state.data?.items.some((r) => r.status === "PENDING" || r.status === "PROCESSING") ? 4000 : false),
  });
}

