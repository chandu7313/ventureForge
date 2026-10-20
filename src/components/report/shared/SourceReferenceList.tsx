"use client";

import React from "react";

export interface SourceItem {
  title: string;
  year?: string | number;
  url?: string;
  sourceType?: string;
}

interface SourceReferenceListProps {
  sources?: SourceItem[];
  title?: string;
}

export function SourceReferenceList({
  sources = [
    { title: "Grand View Research - Organic Sauces Market Report", year: "2024", url: "https://grandviewresearch.com" },
    { title: "Statista - Food & Beverage Industry Report", year: "2024", url: "https://statista.com" },
    { title: "IBISWorld - Sauce & Condiment Manufacturing Industry", year: "2024", url: "https://ibisworld.com" },
    { title: "FSSAI - Indian Food Processing Regulatory Handbook", year: "2024", url: "https://fssai.gov.in" },
  ],
  title = "Source & References",
}: SourceReferenceListProps) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-gray-500 text-base">library_books</span>
          {title}
        </h4>
        <span className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer">
          View All Sources
        </span>
      </div>

      <div className="space-y-2.5">
        {sources.map((item, index) => (
          <a
            key={index}
            href={item.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors text-xs text-gray-700 group border border-transparent hover:border-gray-150"
          >
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <span className="material-symbols-outlined text-gray-400 group-hover:text-emerald-600 text-base flex-shrink-0">
                description
              </span>
              <span className="truncate group-hover:text-gray-900 font-medium">
                {item.title} {item.year ? `(${item.year})` : ""}
              </span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-700 text-sm flex-shrink-0">
              open_in_new
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
