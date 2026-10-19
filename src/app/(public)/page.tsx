import * as React from "react";
import { cookies } from "next/headers";
import { LandingPageClient } from "@/components/landing/LandingPageClient";

export const metadata = {
  title: "VentureForge AI — Turn Your Idea Into a Real Business Plan with AI",
  description:
    "Validate, plan, and launch your startup with market research, financial modeling, competitor analysis, and step-by-step guidance — all in one platform.",
};

export default function LandingPage() {
  const token = cookies().get("token")?.value;

  return <LandingPageClient isLoggedIn={!!token} />;
}
