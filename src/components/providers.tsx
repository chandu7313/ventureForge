"use client";

import * as React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { queryClient } from "../lib/query-client";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        theme="dark"
        richColors
        position="top-right"
        toastOptions={{ style: { background: "#0c1211", border: "1px solid rgba(255,255,255,0.1)", color: "#fff" } }}
      />
    </QueryClientProvider>
  );
}
