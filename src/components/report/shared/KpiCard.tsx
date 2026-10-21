"use client";

import React from "react";

interface KpiCardProps {
  label: string;
  value: string;
  subtext?: string;
  trend?: string;
  badge?: string;
  badgeColor?: "green" | "blue" | "amber" | "rose" | "gray";
  icon: string;
  iconBgColor?: string;
  score?: string;
}

export function KpiCard({
  label,
  value,
  subtext,
  trend,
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
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex items-start gap-3.5 group">
      {/* Icon Square */}
      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-xl flex-shrink-0 group-hover:scale-105 transition-transform ${iconBgColor}`}>
        <span className="material-symbols-outlined text-[22px]">{icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <span className="text-[11px] sm:text-xs font-medium text-slate-500 font-headline block truncate">
          {label}
        </span>

        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-headline">
            {value}
          </span>
          {badge && (
            <span className={`text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded border ${badgeClasses}`}>
              {badge}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs mt-1">
          {trend ? (
            <span className="text-emerald-600 font-semibold text-xs flex items-center gap-0.5">
              <span className="font-bold">↑</span> {trend}
            </span>
          ) : subtext ? (
            <span className="text-slate-400 text-xs truncate">{subtext}</span>
          ) : null}
          {score && <span className="text-slate-400 text-xs font-normal">{score}</span>}
        </div>
      </div>
    </div>
  );
}
