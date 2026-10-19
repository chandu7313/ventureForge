"use client";

import React, { useState } from "react";

export function DataInsightsCards() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  return (
    <div className="relative w-full space-y-4">
      {/* Top Row: Two Cards (Market Analysis & Competitor Landscape) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Card 1: Market Analysis with World Map */}
        <div className="md:col-span-5 bg-white rounded-2xl p-4 sm:p-5 border border-gray-150 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Market Analysis</h4>
            <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Global TAM
            </span>
          </div>

          {/* Stylized World Map Vector */}
          <div className="relative h-28 w-full my-2 bg-gradient-to-b from-gray-50/50 to-emerald-50/20 rounded-lg p-2 flex items-center justify-center">
            <svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-85">
              {/* North America */}
              <path
                d="M40 30 Q60 25 80 40 Q95 55 90 75 Q75 80 60 70 Q45 55 40 30 Z"
                fill={activeRegion === "na" ? "#10B981" : "#A7F3D0"}
                stroke="#059669"
                strokeWidth="1"
                className="transition-colors cursor-pointer"
                onMouseEnter={() => setActiveRegion("na")}
                onMouseLeave={() => setActiveRegion(null)}
              />
              {/* South America */}
              <path
                d="M75 90 Q95 95 90 120 Q80 145 65 135 Q60 110 75 90 Z"
                fill="#E2E8F0"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              {/* Europe */}
              <path
                d="M140 30 Q170 25 175 45 Q165 60 145 55 Q135 45 140 30 Z"
                fill={activeRegion === "eu" ? "#3B82F6" : "#BFDBFE"}
                stroke="#2563EB"
                strokeWidth="1"
                className="transition-colors cursor-pointer"
                onMouseEnter={() => setActiveRegion("eu")}
                onMouseLeave={() => setActiveRegion(null)}
              />
              {/* Africa */}
              <path
                d="M145 65 Q175 60 180 90 Q170 125 155 120 Q135 95 145 65 Z"
                fill="#E2E8F0"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              {/* Asia */}
              <path
                d="M185 30 Q240 20 260 55 Q245 85 200 75 Q180 55 185 30 Z"
                fill={activeRegion === "apac" ? "#F59E0B" : "#FDE68A"}
                stroke="#D97706"
                strokeWidth="1"
                className="transition-colors cursor-pointer"
                onMouseEnter={() => setActiveRegion("apac")}
                onMouseLeave={() => setActiveRegion(null)}
              />
              {/* Australia */}
              <path
                d="M245 105 Q270 100 275 120 Q260 135 240 125 Q235 110 245 105 Z"
                fill={activeRegion === "row" ? "#EC4899" : "#FBCFE8"}
                stroke="#DB2777"
                strokeWidth="1"
                className="transition-colors cursor-pointer"
                onMouseEnter={() => setActiveRegion("row")}
                onMouseLeave={() => setActiveRegion(null)}
              />

              {/* Pulsing Hotspots */}
              <circle cx="70" cy="50" r="3" fill="#059669" className="animate-ping" />
              <circle cx="155" cy="40" r="3" fill="#2563EB" />
              <circle cx="215" cy="50" r="3" fill="#D97706" className="animate-ping" />
            </svg>
          </div>

          {/* Region Percentages Legend */}
          <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
            <div className={`flex items-center justify-between p-1 rounded transition-colors ${activeRegion === "na" ? "bg-emerald-50" : ""}`}>
              <span className="flex items-center gap-1.5 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                North America
              </span>
              <span className="font-bold text-gray-900 font-mono">32%</span>
            </div>

            <div className={`flex items-center justify-between p-1 rounded transition-colors ${activeRegion === "eu" ? "bg-blue-50" : ""}`}>
              <span className="flex items-center gap-1.5 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Europe
              </span>
              <span className="font-bold text-gray-900 font-mono">28%</span>
            </div>

            <div className={`flex items-center justify-between p-1 rounded transition-colors ${activeRegion === "apac" ? "bg-amber-50" : ""}`}>
              <span className="flex items-center gap-1.5 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Asia-Pacific
              </span>
              <span className="font-bold text-gray-900 font-mono">24%</span>
            </div>

            <div className={`flex items-center justify-between p-1 rounded transition-colors ${activeRegion === "row" ? "bg-pink-50" : ""}`}>
              <span className="flex items-center gap-1.5 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                Rest of World
              </span>
              <span className="font-bold text-gray-900 font-mono">16%</span>
            </div>
          </div>
        </div>

        {/* Card 2: Competitor Landscape Table */}
        <div className="md:col-span-7 bg-white rounded-2xl p-4 sm:p-5 border border-gray-150 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Competitor Landscape</h4>
              <span className="text-[10px] text-gray-500 font-medium">3 Direct Competitors</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-semibold uppercase text-[9px] tracking-wider">
                    <th className="pb-2">Company</th>
                    <th className="pb-2">Market Share</th>
                    <th className="pb-2">Strength</th>
                    <th className="pb-2">Weakness</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-gray-700">
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-2.5 font-bold text-gray-900">FarmFresh</td>
                    <td className="py-2.5 font-mono font-semibold">38%</td>
                    <td className="py-2.5 text-emerald-600 font-medium">Strong brand</td>
                    <td className="py-2.5 text-rose-500">Higher pricing</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-2.5 font-bold text-gray-900">Nature&apos;s Best</td>
                    <td className="py-2.5 font-mono font-semibold">22%</td>
                    <td className="py-2.5 text-emerald-600 font-medium">Wide distribution</td>
                    <td className="py-2.5 text-rose-500">Limited organic</td>
                  </tr>
                  <tr className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-2.5 font-bold text-gray-900">Organic Life</td>
                    <td className="py-2.5 font-mono font-semibold">15%</td>
                    <td className="py-2.5 text-emerald-600 font-medium">Premium quality</td>
                    <td className="py-2.5 text-rose-500">Single reach</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
            <span>Market Opportunity:</span>
            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              High whitespace in mid-tier pricing
            </span>
          </div>
        </div>

      </div>

      {/* Card 3: Revenue Forecast Bar Chart (Full Width) */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-150 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-headline">Revenue Forecast</h4>
            <span className="text-[10px] text-gray-500">5-Year Multi-Scenario Modeling</span>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 text-[11px] text-gray-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
              Best Case
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
              Expected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-gray-300" />
              Worst Case
            </span>
          </div>
        </div>

        {/* Chart Area */}
        <div className="h-44 flex items-end justify-between gap-3 sm:gap-6 pt-4 pb-2 border-b border-gray-100 relative">
          {/* Y-axis guidelines */}
          <div className="absolute inset-x-0 top-2 border-b border-dashed border-gray-100 flex justify-end">
            <span className="text-[9px] text-gray-400 -mt-2.5 font-mono">$1.0M+</span>
          </div>
          <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-gray-100 flex justify-end">
            <span className="text-[9px] text-gray-400 -mt-2.5 font-mono">$500k</span>
          </div>
          <div className="absolute inset-x-0 bottom-6 border-b border-dashed border-gray-100 flex justify-end">
            <span className="text-[9px] text-gray-400 -mt-2.5 font-mono">$100k</span>
          </div>

          {/* Bars grouped by Year */}
          {[
            { year: "Y1", best: 30, exp: 20, worst: 12 },
            { year: "Y2", best: 50, exp: 35, worst: 22 },
            { year: "Y3", best: 75, exp: 55, worst: 35 },
            { year: "Y4", best: 90, exp: 70, worst: 48 },
            { year: "Y5", best: 100, exp: 85, worst: 58 },
          ].map((bar) => (
            <div key={bar.year} className="flex-1 flex flex-col items-center h-full justify-end z-10">
              <div className="flex items-end gap-1 sm:gap-1.5 h-full w-full justify-center">
                {/* Best Case Bar */}
                <div
                  className="w-2.5 sm:w-4 bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-sm shadow-sm hover:brightness-110 transition-all cursor-pointer"
                  style={{ height: `${bar.best}%` }}
                  title={`Best Case: ${bar.year}`}
                />
                {/* Expected Bar */}
                <div
                  className="w-2.5 sm:w-4 bg-gradient-to-t from-amber-500 to-amber-300 rounded-t-sm shadow-sm hover:brightness-110 transition-all cursor-pointer"
                  style={{ height: `${bar.exp}%` }}
                  title={`Expected: ${bar.year}`}
                />
                {/* Worst Case Bar */}
                <div
                  className="w-2.5 sm:w-4 bg-gray-300 hover:bg-gray-400 rounded-t-sm transition-all cursor-pointer"
                  style={{ height: `${bar.worst}%` }}
                  title={`Worst Case: ${bar.year}`}
                />
              </div>
              <span className="text-[10px] text-gray-500 font-bold mt-2 font-mono">{bar.year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
