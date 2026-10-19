"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HeroLaptopMockup } from "./HeroLaptopMockup";
import { FloatingQuestions } from "./FloatingQuestions";
import { DataInsightsCards } from "./DataInsightsCards";
import { TestimonialCarousel } from "./TestimonialCarousel";
import { DemoModal } from "./DemoModal";
import { FeaturesShowcase } from "./FeaturesShowcase";

interface LandingPageClientProps {
  isLoggedIn: boolean;
}

export function LandingPageClient({ isLoggedIn }: LandingPageClientProps) {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const ctaHref = isLoggedIn ? "/validate/new" : "/sign-up";
  const authHref = isLoggedIn ? "/dashboard" : "/sign-in";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <div className="bg-white text-gray-900 font-sans selection:bg-[#2EE59D] selection:text-[#052e16] min-h-screen">
      {/* ── 1. NAVBAR ────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#061A14]/95 backdrop-blur-md border-b border-emerald-950/60 text-white transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2EE59D] to-teal-500 flex items-center justify-center text-[#052e16] font-extrabold text-sm shadow-md group-hover:scale-105 transition-transform">
              ✦
            </div>
            <span className="font-extrabold text-lg sm:text-xl text-white font-headline tracking-tight">
              VentureForge
            </span>
            <span className="bg-[#2EE59D] text-[#052e16] font-bold text-[11px] px-1.5 py-0.5 rounded tracking-wide">
              AI
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-emerald-100/80">
            <a href="#product" className="hover:text-white transition-colors">Product</a>
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#resources" className="hover:text-white transition-colors">Resources</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              href={authHref}
              className="text-sm font-medium text-emerald-100/80 hover:text-white transition-colors"
            >
              {isLoggedIn ? "Dashboard" : "Sign In"}
            </Link>

            <Link
              href={ctaHref}
              className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98] inline-flex items-center gap-1.5"
            >
              <span>Get Started Free</span>
              <span className="text-base leading-none">→</span>
            </Link>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-emerald-100 hover:text-white"
            aria-label="Toggle navigation"
          >
            <span className="text-2xl">{mobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#071F18] border-b border-emerald-900/60 px-6 py-6 space-y-4 animate-fade-in-up">
            <nav className="flex flex-col space-y-3 text-base font-medium text-emerald-100/90">
              <a href="#product" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Product</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Solutions</a>
              <a href="#templates" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Templates</a>
              <a href="#resources" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Resources</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Pricing</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">About</a>
            </nav>
            <div className="pt-4 border-t border-emerald-900/60 flex flex-col gap-3">
              <Link
                href={authHref}
                className="text-emerald-100 hover:text-white text-sm font-medium"
              >
                {isLoggedIn ? "Dashboard" : "Sign In"}
              </Link>
              <Link
                href={ctaHref}
                className="bg-[#2EE59D] text-[#052e16] font-bold text-sm px-4 py-3 rounded-lg text-center shadow-md"
              >
                Get Started Free →
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ── 2. HERO SECTION ───────────────────────────────────────── */}
      <section 
        className="relative text-white pt-12 pb-28 lg:pt-16 lg:pb-36 overflow-hidden bg-[#061A14] bg-no-repeat bg-cover bg-[position:75%_center] lg:bg-center"
        style={{
          backgroundImage: `url('/images/hero-bg.png')`,
        }}
      >
        {/* Ambient Gradient Overlay for text contrast on left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A14] via-[#061A14]/85 to-transparent lg:via-[#061A14]/60 lg:to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[480px] lg:min-h-[540px]">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-6 xl:col-span-5 text-left py-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-semibold mb-6 shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#2EE59D] animate-ping" />
                <span>From Idea to Execution</span>
              </div>

              {/* H1 Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-tight font-headline drop-shadow-sm">
                Turn Your Idea Into a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2EE59D] via-[#34D399] to-[#10B981]">
                  Real Business Plan with AI
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-emerald-100/80 text-base sm:text-lg leading-relaxed mt-6 mb-8 max-w-xl font-body">
                Validate, plan, and launch your startup with market research, financial modeling, competitor analysis, and step-by-step guidance — all in one platform.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={ctaHref}
                  className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-xl shadow-emerald-500/25 transition-all active:scale-[0.98] inline-flex items-center gap-2"
                >
                  <span>Create Your Business Plan</span>
                  <span className="text-lg leading-none">→</span>
                </Link>

                <button
                  onClick={() => setIsDemoOpen(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/70 text-white font-medium text-sm sm:text-base border border-emerald-700/40 transition-all backdrop-blur-md active:scale-[0.98]"
                >
                  <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs text-emerald-300">
                    ▶
                  </span>
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Social Proof Avatars */}
              <div className="mt-10 flex items-center gap-3.5 pt-4 border-t border-emerald-950/80">
                <div className="flex -space-x-2">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#061A14]">
                    <Image src="/images/landing/avatar-priya.jpg" alt="Priya" fill className="object-cover" />
                  </div>
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#061A14]">
                    <Image src="/images/landing/avatar-rahul.jpg" alt="Rahul" fill className="object-cover" />
                  </div>
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#061A14]">
                    <Image src="/images/landing/avatar-sneha.jpg" alt="Sneha" fill className="object-cover" />
                  </div>
                </div>

                <div className="text-xs">
                  <p className="font-semibold text-white">Built by students, used by innovators</p>
                  <p className="text-emerald-100/60">Helping founders, researchers and professionals</p>
                </div>
              </div>
            </div>

            {/* Right Column Spacer - allows the background laptop and glowing HUD to showcase seamlessly */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7 min-h-[460px] pointer-events-none" />

          </div>
        </div>
      </section>

      {/* ── 3. FLOATING FEATURE PILLS / TICKER ─────────────────────── */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-4 sm:p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            
            {/* Feature 1 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                📊
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Market Research</h4>
                <p className="text-[11px] text-gray-500">Real data, real insights</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                👥
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Competitor Analysis</h4>
                <p className="text-[11px] text-gray-500">Understand your competition</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                💰
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Financial Modeling</h4>
                <p className="text-[11px] text-gray-500">Data-driven projections</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                🗺️
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Business Strategy</h4>
                <p className="text-[11px] text-gray-500">Step-by-step roadmap</p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-lg flex-shrink-0">
                ⚖️
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Compliance Guidance</h4>
                <p className="text-[11px] text-gray-500">Legal, tax and registration</p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="pt-2 lg:pt-0 lg:px-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
                📋
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">AI Templates</h4>
                <p className="text-[11px] text-gray-500">Ready-to-use canvases</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. COMPLETE BUSINESS PLANNING PLATFORM (FEATURES SHOWCASE) ── */}
      <FeaturesShowcase />

      {/* ── 5. TURN QUESTIONS INTO CLARITY ────────────────────────── */}
      <section className="py-20 bg-[#F9F9F8] border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Founder Photo with Floating Bubbles */}
            <div className="lg:col-span-6">
              <FloatingQuestions />
            </div>

            {/* Right: Pitch & Bullets */}
            <div className="lg:col-span-6">
              <span className="text-xs uppercase tracking-widest font-bold text-gray-400 block mb-3 font-mono">
                TURN QUESTIONS INTO CLARITY
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-headline tracking-tight leading-tight mb-4">
                From Questions to a Complete Business Plan
              </h2>

              <p className="text-gray-600 text-base leading-relaxed mb-6 font-body">
                Get AI-powered answers, detailed analysis, and actionable recommendations in minutes — so you can focus on building.
              </p>

              {/* Green Checkmarks List */}
              <div className="space-y-3.5 mb-8">
                {[
                  "Real market data from trusted sources",
                  "AI-powered analysis and recommendations",
                  "Export reports, presentations and financial models",
                  "Built for students, founders and professionals",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs flex-shrink-0 font-bold">
                      ✓
                    </div>
                    <span className="text-gray-800 text-sm sm:text-base font-medium font-body">{item}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Link
                href={ctaHref}
                className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm px-6 py-3.5 rounded-lg shadow-md transition-all inline-flex items-center gap-2 active:scale-95"
              >
                <span>Create Your Business Plan</span>
                <span>→</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. HOW IT WORKS ───────────────────────────────────────── */}
      <section id="solutions" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-gray-400 block mb-2 font-mono">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-headline tracking-tight">
            Get from Idea to Execution in 4 Simple Steps
          </h2>
        </div>

        {/* 4 Connected Steps Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm relative group hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-full bg-[#A7F3D0] text-[#065F46] font-extrabold flex items-center justify-center text-base mb-4 font-mono">
              1
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2 font-headline">Describe Your Idea</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body">
              Tell us about your business idea, industry and target market.
            </p>
            {/* Horizontal Arrow indicator for desktop */}
            <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold text-lg z-10">
              →
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm relative group hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-full bg-[#BFDBFE] text-[#1E40AF] font-extrabold flex items-center justify-center text-base mb-4 font-mono">
              2
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2 font-headline">AI Analysis</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body">
              Get market research, competitor analysis, financial projections and more.
            </p>
            <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold text-lg z-10">
              →
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm relative group hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-full bg-[#FDE68A] text-[#92400E] font-extrabold flex items-center justify-center text-base mb-4 font-mono">
              3
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2 font-headline">Review & Customize</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body">
              Refine the plan, explore insights and customize the strategy.
            </p>
            <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold text-lg z-10">
              →
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm relative group hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-full bg-[#E9D5FF] text-[#6B21A8] font-extrabold flex items-center justify-center text-base mb-4 font-mono">
              4
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2 font-headline">Download & Take Action</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body">
              Export your business plan, pitch deck and financial model.
            </p>
          </div>

        </div>
      </section>

      {/* ── 7. REAL INSIGHTS, NOT JUST IDEAS ──────────────────────── */}
      <section className="py-24 bg-[#F4F9F6] border-t border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-widest font-bold text-gray-400 block mb-3 font-mono">
                REAL INSIGHTS, NOT JUST IDEAS
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-headline tracking-tight leading-tight mb-4">
                Data-Driven Decisions for Real World Success
              </h2>

              <p className="text-gray-600 text-base leading-relaxed mb-6 font-body">
                VentureForge AI combines real market data, industry trends and AI analysis to give you actionable insights.
              </p>

              {/* Bullets */}
              <div className="space-y-3.5 mb-8">
                {[
                  "Live market data and industry trends",
                  "Competitor analysis with detailed insights",
                  "Financial modeling with multiple scenarios",
                  "Risk assessment and mitigation strategies",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs flex-shrink-0 font-bold">
                      ✓
                    </div>
                    <span className="text-gray-800 text-sm sm:text-base font-medium font-body">{item}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Link
                href={ctaHref}
                className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm px-6 py-3.5 rounded-lg shadow-md transition-all inline-flex items-center gap-2 active:scale-95"
              >
                <span>See Sample Report</span>
                <span>→</span>
              </Link>
            </div>

            {/* Right Interactive Visual Composition */}
            <div className="lg:col-span-7">
              <DataInsightsCards />
            </div>

          </div>
        </div>
      </section>

      {/* ── 8. BUILT FOR EVERY VISIONARY ──────────────────────────── */}
      <section id="templates" className="py-24 bg-[#EAF6F0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest font-bold text-emerald-800 block mb-2 font-mono">
              BUILT FOR EVERY VISIONARY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-headline tracking-tight mb-3">
              Who Can Use VentureForge AI?
            </h2>
            <p className="text-gray-600 text-base max-w-2xl mx-auto font-body">
              Whether you&apos;re a student working on a final year project, a startup founder, or a professional exploring a new venture — this platform is for you.
            </p>
          </div>

          {/* 5 Persona Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Persona 1: Students */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm mb-3">
                  🎓
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-headline">Students</h3>
                <p className="text-[11px] text-gray-500 mb-3 font-body">Final year projects and research</p>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-2 bg-gray-100">
                <Image
                  src="/images/landing/persona-students.jpg"
                  alt="Students"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Persona 2: Startup Founders */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-sm mb-3">
                  🚀
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-headline">Startup Founders</h3>
                <p className="text-[11px] text-gray-500 mb-3 font-body">Validate and plan your startup</p>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-2 bg-gray-100">
                <Image
                  src="/images/landing/persona-founders.jpg"
                  alt="Startup Founders"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Persona 3: Small Business Owners */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-sm mb-3">
                  🏪
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-headline">Small Business Owners</h3>
                <p className="text-[11px] text-gray-500 mb-3 font-body">Expand and optimize your business</p>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-2 bg-gray-100">
                <Image
                  src="/images/landing/persona-smallbiz.jpg"
                  alt="Small Business Owners"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Persona 4: Researchers */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center text-sm mb-3">
                  🔬
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-headline">Researchers</h3>
                <p className="text-[11px] text-gray-500 mb-3 font-body">Industry analysis and market insights</p>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-2 bg-gray-100">
                <Image
                  src="/images/landing/persona-researchers.jpg"
                  alt="Researchers"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Persona 5: Professionals */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center text-sm mb-3">
                  💼
                </div>
                <h3 className="font-bold text-gray-900 text-sm font-headline">Professionals</h3>
                <p className="text-[11px] text-gray-500 mb-3 font-body">Explore new business opportunities</p>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-2 bg-gray-100">
                <Image
                  src="/images/landing/persona-professionals.jpg"
                  alt="Professionals"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── 9. LOVED BY INNOVATORS (TESTIMONIALS) ─────────────────── */}
      <section className="bg-[#061A14] text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest font-bold text-emerald-400 block mb-3 font-mono">
                LOVED BY INNOVATORS
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-headline tracking-tight leading-tight mb-4">
                What Our Users Say
              </h2>

              <p className="text-emerald-100/70 text-base leading-relaxed mb-8 font-body">
                From students to startup founders, VentureForge AI is helping people turn their ideas into real businesses.
              </p>

              <Link
                href="/sign-up"
                className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm px-6 py-3 rounded-lg shadow-lg shadow-emerald-500/20 inline-flex items-center gap-2 transition-all active:scale-95"
              >
                <span>Read More Stories</span>
                <span>→</span>
              </Link>
            </div>

            {/* Right Carousel Column */}
            <div className="lg:col-span-8">
              <TestimonialCarousel />
            </div>

          </div>
        </div>
      </section>

      {/* ── 10. READY TO BUILD YOUR FUTURE? (CTA BANNER) ──────────── */}
      <section className="bg-[#FBFDFB] py-20 border-t border-b border-gray-100 relative overflow-hidden">
        {/* Decorative sketch doodle illustration */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-25 pointer-events-none hidden md:block">
          <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 80 L60 20 L110 50 L10 80 Z" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M60 20 L50 90 L75 60" stroke="#10B981" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest font-bold text-emerald-700 block mb-2 font-mono">
              READY TO BUILD YOUR FUTURE?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-headline tracking-tight mb-3">
              Turn Your Idea into a Real Business Plan
            </h2>
            <p className="text-gray-600 text-base font-body">
              Join thousands of students, founders and professionals using VentureForge AI to build with clarity and confidence.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 flex-shrink-0">
            <Link
              href={ctaHref}
              className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-lg shadow-emerald-500/20 inline-flex items-center gap-2 transition-all active:scale-95"
            >
              <span>Get Started Free</span>
              <span>→</span>
            </Link>

            <button
              onClick={() => setIsDemoOpen(true)}
              className="px-6 py-3.5 rounded-lg bg-white hover:bg-gray-50 text-gray-800 font-semibold text-sm sm:text-base border border-gray-200 shadow-sm transition-all inline-flex items-center gap-2 active:scale-95"
            >
              <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[9px] text-gray-700">
                ▶
              </span>
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── 11. FOOTER ────────────────────────────────────────────── */}
      <footer id="about" className="bg-[#060F0C] text-gray-400 py-16 border-t border-emerald-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            
            {/* Col 1: Brand & Bio */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2EE59D] to-teal-500 flex items-center justify-center text-[#052e16] font-extrabold text-xs">
                  ✦
                </div>
                <span className="font-extrabold text-lg text-white font-headline tracking-tight">
                  VentureForge
                </span>
                <span className="bg-[#2EE59D] text-[#052e16] font-bold text-[10px] px-1.5 py-0.5 rounded">
                  AI
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-body max-w-sm">
                AI-powered business planning platform for the next generation of innovators.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2">
                {[
                  { name: "in", href: "https://linkedin.com" },
                  { name: "𝕏", href: "https://twitter.com" },
                  { name: "gh", href: "https://github.com" },
                  { name: "yt", href: "https://youtube.com" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white flex items-center justify-center text-xs transition-colors border border-white/5"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Product */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-white font-bold text-xs sm:text-sm font-headline">Product</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#product" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#templates" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Sample Reports</a></li>
              </ul>
            </div>

            {/* Col 3: Resources */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-white font-bold text-xs sm:text-sm font-headline">Resources</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>

            {/* Col 4: Company */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-white font-bold text-xs sm:text-sm font-headline">Company</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Col 5: Stay Updated */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-white font-bold text-xs sm:text-sm font-headline">Stay Updated</h4>
              <p className="text-xs text-gray-400 font-body">
                Get the latest features and resources.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#111A16] border border-emerald-900/40 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#2EE59D]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-xs py-2 rounded-lg transition-all"
                >
                  {subscribed ? "Subscribed! ✓" : "Subscribe"}
                </button>
              </form>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
            <p>© {new Date().getFullYear()} VentureForge AI. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <span className="text-red-500">❤️</span> for Builders
            </p>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </div>
  );
}
