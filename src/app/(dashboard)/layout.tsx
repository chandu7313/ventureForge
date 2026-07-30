import React from "react";
import { SideNavBar } from "@/components/layout/SideNavBar";

/**
 * Shared sidebar layout used across all (dashboard) routes.
 * Mirrors the Sovereign Analyst SideNav from the Stitch design system.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SideNavBar />
      {children}
    </>
  );
}
