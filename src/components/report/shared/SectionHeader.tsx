"use client";

import React from "react";

interface SectionHeaderProps {
  icon: string;
  title: string;
  subtitle?: string;
  sectionId?: string;
  onRegenerate?: (sectionId: string) => void;
  isRegenerating?: boolean;
  statusBadge?: string;
}

export function SectionHeader({
  icon,
  title,
  subtitle,
  sectionId,
  onRegenerate,
  isRegenerating = false,
  statusBadge = "AI Generated",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-150 mb-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xl flex-shrink-0">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-headline text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
              {title}
            </h2>
            {statusBadge && (
              <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                {statusBadge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="font-body text-xs sm:text-sm text-gray-500 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {onRegenerate && sectionId && (
        <button
          onClick={() => onRegenerate(sectionId)}
          disabled={isRegenerating}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-200 hover:border-gray-900 text-gray-700 hover:text-gray-900 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-white shadow-sm"
        >
          <span className={`material-symbols-outlined text-sm ${isRegenerating ? "animate-spin" : ""}`}>
            {isRegenerating ? "progress_activity" : "refresh"}
          </span>
          <span>{isRegenerating ? "Regenerating..." : "Regenerate Section"}</span>
        </button>
      )}
    </div>
  );
}
