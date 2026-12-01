import * as React from "react";
import { cookies } from "next/headers";
import { LandingPageClient } from "@/components/landing/LandingPageClient";

export const metadata = {
  title: "VentureForge AI — Turn Your Idea Into an Investor-Ready Business Plan",
};

export default function LandingPage() {
  const token = cookies().get("token")?.value;

  return <LandingPageClient isLoggedIn={!!token} />;
}
