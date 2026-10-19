"use client";

import React, { useState } from "react";
import Image from "next/image";

export function HeroLaptopMockup() {
  const [activeTab, setActiveTab] = useState<"overview" | "market" | "competitors" | "financials">("overview");

  return (
    <div className="relative w-full max-w-3xl mx-auto lg:max-w-none group select-none">
      {/* Background glow behind laptop */}
      <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-transparent blur-3xl -z-10 rounded-full pointer-events-none" />

      {/* Outer Scene Container */}
      <div className="relative perspective-[1400px]">
        {/* Plant on the right edge */}
        <div className="absolute -right-8 -top-12 z-30 w-36 sm:w-48 md:w-56 pointer-events-none drop-shadow-2xl opacity-95">
          <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            {/* Ceramic Pot */}
            <path d="M70 190 L60 235 Q60 240 70 240 L130 240 Q140 240 140 235 L130 190 Z" fill="#2d221c" />
            <ellipse cx="100" cy="190" rx="30" ry="8" fill="#1b1411" />
            <ellipse cx="100" cy="188" rx="28" ry="6" fill="#3e2e25" />
            {/* Plant Stems */}
            <path d="M100 188 Q95 140 85 90" stroke="#1b3820" strokeWidth="6" strokeLinecap="round" />
            <path d="M100 188 Q115 145 130 100" stroke="#1b3820" strokeWidth="5" strokeLinecap="round" />
            <path d="M100 188 Q100 130 105 70" stroke="#1b3820" strokeWidth="6" strokeLinecap="round" />
            {/* Lush Ficus Leaves with gradient shading */}
            <path d="M85 90 C60 70 30 95 40 120 C50 140 80 130 85 90 Z" fill="#14532d" />
            <path d="M85 90 C70 75 45 95 52 115 C60 130 80 125 85 90 Z" fill="#16a34a" opacity="0.6" />
            
            <path d="M105 70 C85 40 60 55 65 85 C70 105 95 95 105 70 Z" fill="#15803d" />
            
            <path d="M105 70 C115 35 150 45 145 75 C140 95 115 90 105 70 Z" fill="#166534" />
            <path d="M105 70 C120 45 145 55 140 75 C135 90 115 85 105 70 Z" fill="#22c55e" opacity="0.45" />

            <path d="M130 100 C155 85 180 110 170 135 C160 155 135 140 130 100 Z" fill="#14532d" />
            <path d="M130 100 C150 92 170 112 162 130 C155 145 135 132 130 100 Z" fill="#4ade80" opacity="0.35" />

            <path d="M95 140 C65 135 50 160 65 180 C80 195 100 175 95 140 Z" fill="#166534" />
            <path d="M115 145 C140 140 160 165 145 185 C130 200 110 178 115 145 Z" fill="#15803d" />
          </svg>
        </div>

        {/* 3D Angled Laptop Shell */}
        <div 
          className="relative transition-transform duration-500 ease-out transform lg:rotate-y-[-10deg] lg:rotate-x-[7deg] lg:rotate-z-[1deg] hover:rotate-y-[-4deg] hover:rotate-x-[3deg] shadow-2xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Laptop Lid / Bezel */}
          <div className="bg-[#141816] p-2.5 sm:p-3.5 rounded-t-2xl sm:rounded-t-3xl border border-emerald-900/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] relative overflow-hidden ring-1 ring-white/10">
            {/* Top Webcam Dot & Microphone */}
            <div className="flex items-center justify-center gap-1.5 pb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0a0d0c] ring-1 ring-white/20" />
              <div className="w-1 h-1 rounded-full bg-emerald-500/80 animate-pulse" />
            </div>

            {/* Laptop Screen Content: VentureForge AI Dashboard */}
            <div className="bg-[#F8F9FA] rounded-lg sm:rounded-xl overflow-hidden border border-gray-200/80 shadow-inner flex flex-col h-[340px] sm:h-[420px] md:h-[460px] text-gray-900 font-sans text-xs sm:text-sm">
              <div className="flex h-full w-full">
                
                {/* ── Left Sidebar (Dark Charcoal) ── */}
                <div className="w-16 sm:w-44 md:w-48 bg-[#0D1412] text-gray-300 flex flex-col justify-between p-2.5 sm:p-3.5 border-r border-emerald-950/60 flex-shrink-0">
                  <div>
                    {/* Brand in Sidebar */}
                    <div className="flex items-center gap-2 mb-4 px-1">
                      <div className="w-5 h-5 rounded-md bg-gradient-to-br from-[#2EE59D] to-teal-500 flex items-center justify-center flex-shrink-0 text-black font-bold text-[10px]">
                        ✦
                      </div>
                      <span className="font-bold text-white text-xs tracking-tight hidden sm:inline">VentureForge</span>
                      <span className="bg-[#2EE59D] text-[#052e16] text-[9px] font-extrabold px-1 rounded hidden sm:inline">AI</span>
                    </div>

                    {/* Nav Menu */}
                    <div className="space-y-1">
                      {[
                        { id: "overview", label: "Dashboard", icon: "⊞" },
                        { id: "reports", label: "Reports", icon: "📄" },
                        { id: "market", label: "Market Research", icon: "📈" },
                        { id: "competitors", label: "Competitors", icon: "👥" },
                        { id: "financials", label: "Projections", icon: "💰" },
                        { id: "compliance", label: "Compliance", icon: "⚖️" },
                        { id: "templates", label: "AI Templates", icon: "⚡" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (item.id === "overview" || item.id === "market" || item.id === "competitors" || item.id === "financials") {
                              setActiveTab(item.id as any);
                            }
                          }}
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors ${
                            activeTab === item.id
                              ? "bg-emerald-900/60 text-[#2EE59D] font-semibold"
                              : "text-gray-400 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          <span className="text-xs">{item.icon}</span>
                          <span className="hidden sm:inline truncate">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Settings at bottom */}
                  <div className="pt-2 border-t border-white/10 hidden sm:flex items-center justify-between text-[11px] text-gray-400 px-1">
                    <span className="flex items-center gap-1.5">⚙️ Settings</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                </div>

                {/* ── Main App Content ── */}
                <div className="flex-1 bg-white flex flex-col overflow-y-auto">
                  {/* Top Bar inside App */}
                  <div className="p-3 sm:p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2 bg-white sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 text-xs sm:text-sm">Organic Tomato Sauce</h3>
                      <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                        Food & Beverage
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        AI
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="text-[11px] font-medium text-gray-600 hover:text-gray-900 px-2 py-1 rounded border border-gray-200 flex items-center gap-1">
                        <span>↗</span> Share
                      </button>
                      <button className="text-[11px] font-medium bg-[#0f1715] text-white px-2.5 py-1 rounded flex items-center gap-1 shadow-sm">
                        <span>↓</span> Download PDF
                      </button>
                    </div>
                  </div>

                  {/* Horizontal Tabs Bar */}
                  <div className="px-3 sm:px-4 border-b border-gray-100 flex gap-4 text-[11px] font-medium text-gray-500 overflow-x-auto whitespace-nowrap bg-[#fafbfc]">
                    {[
                      { id: "overview", label: "Overview" },
                      { id: "market", label: "Market Analysis" },
                      { id: "competitors", label: "Competitors" },
                      { id: "financials", label: "Financials" },
                      { id: "risks", label: "Risks" },
                      { id: "checklist", label: "Action Checklist" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          if (tab.id === "overview" || tab.id === "market" || tab.id === "competitors" || tab.id === "financials") {
                            setActiveTab(tab.id as any);
                          }
                        }}
                        className={`py-2 border-b-2 transition-colors ${
                          activeTab === tab.id
                            ? "border-emerald-500 text-emerald-700 font-bold"
                            : "border-transparent hover:text-gray-900"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content Display */}
                  <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                    {/* 4 Stat Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                      <div className="bg-[#f8faf9] p-2.5 rounded-lg border border-gray-100 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-medium block">Market Size</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-bold text-gray-900 text-sm sm:text-base">$12.4B</span>
                          <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded">+8.2%</span>
                        </div>
                        <span className="text-[9px] text-gray-400 block mt-0.5">CAGR to 2030</span>
                      </div>

                      <div className="bg-[#f8faf9] p-2.5 rounded-lg border border-gray-100 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-medium block">Revenue Potential</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-bold text-gray-900 text-sm sm:text-base">₹1.2Cr</span>
                        </div>
                        <span className="text-[9px] text-gray-400 block mt-0.5">Year 1 Estimate</span>
                      </div>

                      <div className="bg-[#f8faf9] p-2.5 rounded-lg border border-gray-100 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-medium block">Risk Score</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-bold text-emerald-700 text-sm sm:text-base">Low</span>
                          <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1 rounded">32/100</span>
                        </div>
                        <span className="text-[9px] text-gray-400 block mt-0.5">Low barrier to entry</span>
                      </div>

                      <div className="bg-[#f8faf9] p-2.5 rounded-lg border border-gray-100 shadow-sm">
                        <span className="text-[10px] text-gray-500 font-medium block">Business Score</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-bold text-emerald-600 text-sm sm:text-base">8.2</span>
                          <span className="text-[10px] text-gray-400">/10</span>
                        </div>
                        <span className="text-[9px] text-emerald-600 font-medium block mt-0.5">High Viability</span>
                      </div>
                    </div>

                    {/* Bottom Split: Chart + Key Insights */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      {/* Left: Market Growth Bar Chart */}
                      <div className="sm:col-span-7 bg-[#f8faf9] p-3 rounded-lg border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-gray-800 text-[11px]">Market Growth</span>
                          <span className="text-[9px] text-emerald-600 font-semibold">14.2% CAGR</span>
                        </div>

                        {/* Bar chart with smooth trend curve */}
                        <div className="h-28 flex items-end justify-between gap-1 pt-2 pb-1 relative">
                          {/* SVG curve overlay */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                            <path
                              d="M 5 82 Q 35 60 50 45 T 95 18"
                              fill="none"
                              stroke="#10B981"
                              strokeWidth="2.5"
                              strokeDasharray="2 2"
                            />
                          </svg>

                          {[
                            { year: "2018", h: "35%", val: "$5.2B" },
                            { year: "2019", h: "44%", val: "$6.4B" },
                            { year: "2020", h: "52%", val: "$7.8B" },
                            { year: "2021", h: "64%", val: "$9.1B" },
                            { year: "2022", h: "75%", val: "$10.5B" },
                            { year: "2023", h: "88%", val: "$11.8B" },
                            { year: "2024", h: "100%", val: "$12.4B" },
                          ].map((b) => (
                            <div key={b.year} className="flex-1 flex flex-col items-center h-full justify-end group/bar">
                              <div
                                className="w-full max-w-[18px] bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-sm transition-all group-hover/bar:brightness-110"
                                style={{ height: b.h }}
                              />
                              <span className="text-[8px] text-gray-400 mt-1 font-mono">{b.year}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Key Insights */}
                      <div className="sm:col-span-5 bg-[#f8faf9] p-3 rounded-lg border border-gray-100 shadow-sm flex flex-col justify-between">
                        <span className="font-bold text-gray-800 text-[11px] mb-2">Key Insights</span>
                        <div className="space-y-2 text-[10px] text-gray-600">
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 flex-shrink-0" />
                            <span>High demand in urban Tier-1 markets</span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1 flex-shrink-0" />
                            <span>Growing health-conscious organic segment</span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 flex-shrink-0" />
                            <span>Low regulatory entry barriers with FSSAI</span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1 flex-shrink-0" />
                            <span>Strong export opportunities to GCC & SEA</span>
                          </div>
                        </div>

                        <div className="mt-2 pt-2 border-t border-gray-200/60 flex items-center justify-between text-[9px] text-gray-400">
                          <span>Updated just now</span>
                          <span className="text-emerald-600 font-semibold">Live Analysis</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Laptop Base / Keyboard deck reflection */}
          <div className="h-3.5 sm:h-5 bg-gradient-to-b from-[#252a28] to-[#121614] rounded-b-2xl sm:rounded-b-3xl border-t border-emerald-500/20 shadow-[0_20px_35px_rgba(0,0,0,0.8)] relative flex justify-center items-center">
            {/* Display opening notch */}
            <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-[#0a0d0c] rounded-full opacity-60" />
          </div>

          {/* Wooden Desk Surface Base */}
          <div className="w-[108%] -ml-[4%] h-5 sm:h-7 bg-gradient-to-r from-[#211710] via-[#3a281c] to-[#1e140d] rounded-b-xl border-t border-[#4d3525] shadow-2xl relative -mt-1 -z-10" />
        </div>
      </div>
    </div>
  );
}
