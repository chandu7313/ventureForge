"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

export interface Me {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  credits: number;
  plan: string;
  hasPassword: boolean;
  createdAt: string;
  stats: { reports: number; completedReports: number };
}

export function useMe() {
  return useQuery<Me>({ queryKey: ["me"], queryFn: () => apiClient("/api/v1/users/me"), staleTime: 30_000 });
}

export function useRefreshMe() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ["me"] });
}

export async function logout() {
  await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  window.location.href = "/sign-in";
}
