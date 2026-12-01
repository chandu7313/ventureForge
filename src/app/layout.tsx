import * as React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import { Providers } from "../components/providers";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const siteUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");
const description =
  "Validate any startup idea in about a minute. AI analysts build a web-researched, investor-grade report for Indian founders — market sizing, competitors, financials, compliance, funding and a launch roadmap.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "VentureForge AI — From Idea to Investor-Ready Business", template: "%s" },
  description,
  applicationName: "VentureForge AI",
  keywords: ["startup idea validation", "business plan generator", "AI business plan India", "market size calculator", "startup financial model", "pitch deck", "Indian startups"],
  openGraph: { type: "website", siteName: "VentureForge AI", title: "VentureForge AI — From Idea to Investor-Ready Business", description, url: siteUrl, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "VentureForge AI — From Idea to Investor-Ready Business", description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#050807", colorScheme: "dark" };

/** Vercel Web Analytics + Speed Insights (cookie-less). Only loaded on Vercel deployments. */
function VercelInsights() {
  if (process.env.VERCEL !== "1") return null;
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)};",
        }}
      />
      <script defer src="/_vercel/insights/script.js" />
      <script defer src="/_vercel/speed-insights/script.js" />
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <VercelInsights />
      </head>
      <body className={`${inter.variable} ${manrope.variable} ${spaceGrotesk.variable} font-body antialiased bg-background text-on-background min-h-screen`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
