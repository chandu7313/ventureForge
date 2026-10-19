"use client";

import React from "react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in-up">
      <div 
        className="relative w-full max-w-4xl bg-[#0b1411] border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-emerald-950/60 bg-[#08100e]">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-white font-bold text-sm sm:text-base font-headline">
              VentureForge AI Interactive Walkthrough
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Video / Interactive Player Simulator */}
        <div className="relative aspect-video bg-[#030806] flex flex-col items-center justify-center text-center p-6 sm:p-12 overflow-hidden">
          {/* Subtle Ambient Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
          
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-[#2EE59D] flex items-center justify-center mx-auto text-black text-2xl font-bold shadow-lg shadow-emerald-500/30 animate-bounce">
              ▶
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-white font-headline">
              See How Fast You Can Turn an Idea into a Business Plan
            </h4>
            <p className="text-sm text-emerald-100/70 leading-relaxed font-body">
              Watch how VentureForge validates market size, scans competitors, designs financial models, and checks legal compliance in less than 3 minutes.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/sign-up"
                className="bg-[#2EE59D] hover:bg-[#26d08c] text-[#052e16] font-bold text-sm px-6 py-2.5 rounded-lg shadow-lg shadow-emerald-500/20 transition-all"
              >
                Start Free Trial
              </a>
              <button
                onClick={onClose}
                className="bg-white/10 hover:bg-white/15 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors border border-white/10"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
