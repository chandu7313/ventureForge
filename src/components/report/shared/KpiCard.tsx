"use client";

import React from "react";

interface KpiCardProps {
  label: string;
  value: string;
  subtext?: string;
  badge?: string;
  badgeColor?: "green" | "blue" | "amber" | "rose" | "gray";
  icon: string;
  iconBgColor?: string; // e.g. "bg-blue-50 text-blue-600"
  score?: string;
}

export function KpiCard({
  label,
  value,
  subtext,
  badge,
  badgeColor = "green",
  icon,
  iconBgColor = "bg-emerald-50 text-emerald-600",
  score,
}: KpiCardProps) {
  const badgeClasses = {
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    rose: "bg-rose-50 text-rose-700 border-rose-200",
    gray: "bg-gray-50 text-gray-700 border-gray-200",
  }[badgeColor];

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-gray-150 shadow-sm hover:shadow-md transition-all flex items-start gap-3.5 group">
      {/* Icon Square */}
      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-xl flex-shrink-0 group-hover:scale-105 transition-transform ${iconBgColor}`}>
        <span className="material-symbols-outlined text-[22px]">{icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <span className="text-xs font-semibold text-gray-500 font-headline uppercase tracking-wider block truncate">
          {label}
        </span>

        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight font-headline">
            {value}
          </span>
          {badge && (
            <span className={`text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded border ${badgeClasses}`}>
              {badge}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
          {subtext && <span className="truncate">{subtext}</span>}
          {score && <span className="text-gray-400 font-mono text-[11px]">{score}</span>}
        </div>
      </div>
    </div>
  );
}
