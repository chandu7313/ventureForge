"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { BentoFeatures, ModulesMarquee } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { ReportPreview, Stats } from "./ReportPreview";
import { Personas, Testimonials } from "./Audience";
import { FAQ, FinalCTA, Footer, Pricing } from "./Closing";
import { DemoModal } from "./DemoModal";

interface LandingPageClientProps {
  isLoggedIn: boolean;
}

export function LandingPageClient({ isLoggedIn }: LandingPageClientProps) {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const ctaHref = isLoggedIn ? "/validate/new" : "/sign-up";
  const authHref = isLoggedIn ? "/dashboard" : "/sign-in";
  const openDemo = () => setIsDemoOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="dark min-h-screen overflow-x-clip bg-[#050807] font-body text-white antialiased selection:bg-[#2EE59D] selection:text-black">
        <Navbar ctaHref={ctaHref} authHref={authHref} isLoggedIn={isLoggedIn} />
        <main>
          <Hero ctaHref={ctaHref} onDemo={openDemo} />
          <ModulesMarquee />
          <BentoFeatures />
          <HowItWorks />
          <ReportPreview />
          <Stats />
          <Personas />
          <Testimonials />
          <Pricing ctaHref={ctaHref} />
          <FAQ />
          <FinalCTA ctaHref={ctaHref} onDemo={openDemo} />
        </main>
        <Footer />
        <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
