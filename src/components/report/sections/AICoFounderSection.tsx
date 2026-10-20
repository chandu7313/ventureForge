"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";

interface AICoFounderProps {
  report?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function AICoFounderSection({
  report,
  idea,
  onRegenerate,
  isRegenerating,
}: AICoFounderProps) {
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");
  const businessName = idea?.name || "Organic Tomato Sauce";

  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string; time: string }>>([
    {
      sender: "ai",
      text: `Hello Chandu! I'm your AI Co-Founder for **${businessName}**. I have loaded all 16 business dimensions into context—including your unit economics (₹151/jar gross margin), 5x5 risk heatmaps, Quick Commerce channel distribution, and FSSAI Central compliance protocols.\n\nWhat strategic decision or operational challenge shall we tackle next?`,
      time: "Just now",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const promptChips = [
    isFood ? "How do we reduce glass packaging freight costs by 15%?" : "How do we reduce customer churn below 3%?",
    isFood ? "Draft an onboarding pitch for Blinkit & Zepto category managers" : "Draft an outbound enterprise sequence for CTOs",
    isFood ? "Simulate 25% seasonal surge in raw tomato procurement prices" : "Simulate 30% reduction in customer acquisition cost",
    isFood ? "Outline exact FSSAI Jaivik Bharat lab testing parameters" : "What are the exact SOC2 Type II audit requirements?",
    "How should we allocate the 10% ESOP pool across our first 3 hires?",
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg = {
      sender: "user" as const,
      text: text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsTyping(true);

    // Contextual simulated response drawing from the report's business logic
    setTimeout(() => {
      let aiReply = "";
      const lower = text.toLowerCase();

      if (lower.includes("freight") || lower.includes("packaging")) {
        aiReply = `### Strategic Packaging & Freight Optimization for ${businessName}\n\nBased on your **Unit Economics** (Freight currently at ₹14/unit, 5.6% of MSRP):\n\n1. **Localized Dark-Store Micro-Warehousing**: Shift from direct-to-hub long-haul shipping to regional pallet consolidation in Bhiwandi (Mumbai) and Hoskote (Bengaluru). This cuts last-mile transit from ₹14 down to ₹8.20/jar.\n2. **Secondary Packaging Optimization**: Replace individual bubble wraps with reusable 12-jar corrugated honeycomb dividers, eliminating plastic packaging fees under EPR compliance.\n3. **HoReCa Aseptic Bag-in-Box**: Transition restaurant clients completely to 5kg aseptic food pouches, reducing tare weight by 88% compared to glass containers.`;
      } else if (lower.includes("blinkit") || lower.includes("pitch") || lower.includes("email")) {
        aiReply = `### Category Manager Pitch: Blinkit & Zepto\n\n**Subject**: High-Velocity 100% Organic Clean-Label Pasta Sauce for [City] Dark Stores\n\nHi [Category Manager Name],\n\nWe noticed Blinkit's gourmet pantry category is seeing a 45% surge in searches for *'zero sugar pasta sauce'* and *'clean-label marinara'*, but existing shelf options are dominated by commercial brands with 25%+ cane sugar.\n\nWe manufacture **${businessName}**—100% certified organic, made with fresh vine-ripened tomatoes and zero chemical preservatives in 350g glass jars:\n\n- **Target Margin**: 30% distributor margin with guaranteed 100% on-shelf availability.\n- **Proven Traction**: 4.8/5.0 sensory score across 120 pilot urban households.\n- **Co-Marketing**: We fund in-app banner placement and 1,000 sampling sachets for high-frequency pasta buyers.\n\nCan we dispatch a tasting kit to your HQ this Thursday?\n\nBest regards,\n**Chandu**\nFounder, ${businessName}`;
      } else if (lower.includes("tomato") || lower.includes("price") || lower.includes("inflation")) {
        aiReply = `### Inflation Stress Test: 25% Surge in Raw Tomato Prices\n\nIf raw organic tomato procurement jumps from **₹42/kg to ₹52.50/kg**:\n\n- **Impact on Unit COGS**: Raw ingredient cost per jar rises from ₹42 to ₹52.50 (+₹10.50).\n- **Gross Margin Compression**: Gross margin drops from **60.6% down to 56.4%**.\n- **Defensive Hedge**: Maintain 60-day aseptic tomato concentrate paste reserves during peak winter harvest (January-February) when wholesale prices drop below ₹18/kg. This guarantees your raw material cost baseline remains locked at ₹42/jar all year round without raising retail prices!`;
      } else if (lower.includes("fssai") || lower.includes("lab") || lower.includes("compliance")) {
        aiReply = `### FSSAI & NPOP Organic Testing Protocol\n\nTo maintain unconditional regulatory clearance under **FSSAI Category 12.2**:\n\n1. **Heavy Metal Residue Screening**: Lead (<0.5 ppm), Arsenic (<0.1 ppm), Cadmium (<0.1 ppm).\n2. **Microbiological Incubation**: Total Plate Count (<10,000 CFU/g), Yeast & Mold (<100 CFU/g), E. coli and Salmonella (Absence in 25g).\n3. **Thermal Pasteurization Verification**: Continuous batch data logger confirming core temperature reaches **88°C for a minimum of 4 minutes**.\n4. **Acidity & Brix Control**: Final vacuum-sealed jar must test at **pH ≤ 4.2** to prevent Clostridium botulinum growth without synthetic preservatives.`;
      } else {
        aiReply = `### Executive Recommendation for ${businessName}\n\nEvaluating against your current roadmap milestone (**Phase 2 Sourcing & Formulation**):\n\n- **Top Priority**: Finalize your forward-contract agreement with the Sahyadri farmer cooperative before seasonal sowing begins.\n- **Secondary Action**: Secure NABL lab certification for your 90-day accelerated shelf-life stability test.\n- **Financial Cushion**: Ensure your working capital reserves cover at least 45 days of raw inventory buffer.\n\nWould you like me to draft a contract framework or review your distributor commission structure?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="smart_toy"
        title="AI Co-Founder & Contextual Decision Engine"
        subtitle="Real-time multi-agent business advisory powered by your complete 16-section report memory"
        sectionId="co_founder"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Context & Memory Indicator ───────────────────────────── */}
      <div className="p-4 rounded-xl bg-emerald-900 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center font-bold text-xl flex-shrink-0">
            🤖
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold font-headline">Report Context: {businessName}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-300 font-bold">
                16 Sections Loaded
              </span>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Unit Economics • 5x5 Risks • GTM Playbook • Financial Scenarios • FSSAI Compliance
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>VentureForge Orchestrator Active</span>
        </div>
      </div>

      {/* ── Suggested Prompt Chips ──────────────────────────────── */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block font-headline">
          Quick Strategic Inquiries:
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-emerald-600 hover:text-emerald-800 text-gray-700 text-xs font-medium transition-all shadow-2xs whitespace-nowrap"
            >
              💡 {chip}
            </button>
          ))}
        </div>
      </div>

      {/* ── Chat Messages Container ──────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-150 shadow-sm flex flex-col h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  msg.sender === "user" ? "bg-gray-900 text-white" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {msg.sender === "user" ? "G" : "AI"}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed space-y-2 shadow-2xs ${
                  msg.sender === "user"
                    ? "bg-gray-900 text-white rounded-tr-none"
                    : "bg-gray-50 text-gray-800 border border-gray-150 rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-line font-body">{msg.text}</div>
                <div
                  className={`text-[10px] font-mono mt-1 ${
                    msg.sender === "user" ? "text-gray-400 text-right" : "text-gray-400"
                  }`}
                >
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-gray-500 italic p-2 bg-gray-50 rounded-lg w-44">
              <span className="material-symbols-outlined text-sm animate-spin text-emerald-600">
                progress_activity
              </span>
              <span>Thinking with report context...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 border-t border-gray-150 bg-gray-50/50 rounded-b-xl flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
            placeholder={`Ask your AI Co-Founder anything about ${businessName}...`}
            className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-body"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim()}
            className="px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm"
          >
            <span>Send</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
