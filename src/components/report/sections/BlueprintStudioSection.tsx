"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

const MermaidDiagram = dynamic(
  () => import("@/components/report/visualizations/MermaidDiagram").then((mod) => mod.MermaidDiagram),
  { ssr: false }
);

const BlueprintCanvas = dynamic(
  () => import("@/components/report/visualizations/BlueprintCanvas").then((mod) => mod.BlueprintCanvas),
  { ssr: false }
);

interface BlueprintStudioProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function BlueprintStudioSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: BlueprintStudioProps) {
  const [viewMode, setViewMode] = useState<"flow" | "mermaid">("flow");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  // React Flow nodes & edges for Business Architecture
  const flowNodes = [
    {
      id: "1",
      data: { label: isFood ? "🌱 Organic Farmer Federations (Nashik & Kolar)" : "🌐 User Demand & Web Traffic" },
      position: { x: 50, y: 150 },
      style: { background: "#ECFDF5", border: "2px solid #059669", borderRadius: "12px", padding: "12px", fontWeight: "bold", fontSize: "12px", color: "#065F46" },
    },
    {
      id: "2",
      data: { label: isFood ? "🏭 Small-Batch Thermal Kitchen & Aseptic Canning" : "⚙️ Core Platform Microservices & AI Routing" },
      position: { x: 380, y: 150 },
      style: { background: "#F0FDF4", border: "2px solid #10B981", borderRadius: "12px", padding: "12px", fontWeight: "bold", fontSize: "12px", color: "#064E3B" },
    },
    {
      id: "3",
      data: { label: isFood ? "🧪 NABL Lab QA Clearance (Brix & pH < 4.2)" : "🛡️ Security Sandbox & Compliance Guardrails" },
      position: { x: 380, y: 300 },
      style: { background: "#FEF3C7", border: "2px solid #D97706", borderRadius: "12px", padding: "12px", fontWeight: "bold", fontSize: "12px", color: "#92400E" },
    },
    {
      id: "4",
      data: { label: isFood ? "⚡ Quick-Commerce Dark Stores (Blinkit/Zepto)" : "💳 Enterprise Billing & Self-Serve Gateway" },
      position: { x: 720, y: 70 },
      style: { background: "#EFF6FF", border: "2px solid #2563EB", borderRadius: "12px", padding: "12px", fontWeight: "bold", fontSize: "12px", color: "#1E40AF" },
    },
    {
      id: "5",
      data: { label: isFood ? "🍕 HoReCa Pizzerias & Italian Cafes" : "🏢 Enterprise B2B Contracts" },
      position: { x: 720, y: 220 },
      style: { background: "#FAF5FF", border: "2px solid #9333EA", borderRadius: "12px", padding: "12px", fontWeight: "bold", fontSize: "12px", color: "#581C87" },
    },
    {
      id: "6",
      data: { label: isFood ? "💰 ₹1.2 Cr Year 1 Net Realized Revenue" : "💰 High-Margin ARR Stream" },
      position: { x: 1040, y: 150 },
      style: { background: "#064E3B", border: "2px solid #059669", borderRadius: "12px", padding: "14px", fontWeight: "bold", fontSize: "13px", color: "#FFFFFF" },
    },
  ];

  const flowEdges = [
    { id: "e1-2", source: "1", target: "2", animated: true, style: { stroke: "#059669", strokeWidth: 2 } },
    { id: "e2-3", source: "2", target: "3", animated: true, style: { stroke: "#D97706", strokeWidth: 2 } },
    { id: "e3-2", source: "3", target: "2", animated: true, style: { stroke: "#10B981", strokeWidth: 2 } },
    { id: "e2-4", source: "2", target: "4", animated: true, style: { stroke: "#2563EB", strokeWidth: 2 } },
    { id: "e2-5", source: "2", target: "5", animated: true, style: { stroke: "#9333EA", strokeWidth: 2 } },
    { id: "e4-6", source: "4", target: "6", animated: true, style: { stroke: "#059669", strokeWidth: 2 } },
    { id: "e5-6", source: "5", target: "6", animated: true, style: { stroke: "#059669", strokeWidth: 2 } },
  ];

  // Mermaid Process Flowchart
  const mermaidSop = isFood
    ? `graph TD
    A[Raw Organic Tomatoes Harvested] --> B[Sorting & Cold-Water Wash]
    B --> C[Steam Blanching & Pureeing]
    C --> D[Low-Temp Kettle Simmering with EVOO & Herbs]
    D --> E{pH & Brix Check}
    E -->|Brix < 6.8 or pH > 4.2| F[Formulation Adjustment Loop]
    F --> D
    E -->|Approved pH 4.1, Brix 7.0| G[Hot Fill at 88°C into Sterilized Jars]
    G --> H[Steam Vacuum Lug Capping]
    H --> I[Pasteurization Water Tunnel]
    I --> J[Automated Sticker Labeling & Date Coding]
    J --> K[Palletizing & Dispatch to 3PL Dark Stores]`
    : `graph TD
    A[Client Request Ingested] --> B[Authentication & Rate Limit]
    B --> C[Semantic Analysis & Routing]
    C --> D{Local SLM Available?}
    D -->|Yes| E[Quantized Local Model Inference]
    D -->|No| F[Failover to Cloud LLM Provider]
    E --> G[Post-Processing & Validation Guardrail]
    F --> G
    G --> H[BullMQ Job Persistence & DB Sync]
    H --> I[WebSocket Real-time Client Broadcast]`;

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="account_tree"
        title="Business Blueprint Studio & Architecture Canvas"
        subtitle="Interactive visual business architecture, system flowcharts, and operational SOP workflows"
        sectionId="blueprint"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Visual Architecture"
          value="6 Core Nodes"
          subtext="Interactive Graph"
          badge="End-to-End"
          badgeColor="green"
          icon="hub"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Process Bottlenecks"
          value="0 Single-Points"
          subtext="Quality Loop Built-in"
          icon="published_with_changes"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Automation Level"
          value="78%"
          subtext="Sensor Monitored"
          badge="High"
          badgeColor="green"
          icon="smart_toy"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="QA Gateways"
          value="2 Critical Gates"
          subtext="pH/Brix + Thermal Seal"
          icon="verified"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Export Formats"
          value="SVG / PNG / JSON"
          subtext="Full Schema Download"
          icon="download"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── View Mode Switcher ──────────────────────────────────── */}
      <div className="flex items-center justify-between border-b border-gray-150 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("flow")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
              viewMode === "flow" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
            }`}
          >
            Interactive Blueprint (React Flow Canvas)
          </button>
          <button
            onClick={() => setViewMode("mermaid")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
              viewMode === "mermaid" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
            }`}
          >
            Standard Operating Procedure (Mermaid Flowchart)
          </button>
        </div>
        <span className="text-xs text-gray-400 font-mono hidden sm:inline">
          Pan & Zoom Enabled
        </span>
      </div>

      {/* ── Canvas Display Container ─────────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">
              {viewMode === "flow" ? "schema" : "device_hub"}
            </span>
            {viewMode === "flow" ? "Interactive Value-Stream Architecture" : "End-to-End Operational Workflow"}
          </h4>
          <span className="text-xs text-gray-400 font-mono">
            {viewMode === "flow" ? "Drag nodes to rearrange" : "Rendered SVG flowchart"}
          </span>
        </div>

        {viewMode === "flow" ? (
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
            <BlueprintCanvas nodes={flowNodes} edges={flowEdges} />
          </div>
        ) : (
          <div className="border border-gray-200 rounded-xl overflow-hidden p-4 bg-gray-50/50">
            <MermaidDiagram chart={mermaidSop} id={`sop-flow-${idea?.id || 'sauce'}`} />
          </div>
        )}
      </div>

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Industrial Blueprint & Diagram Frameworks"
        sources={[
          { title: "Value Stream Mapping (VSM) in Lean Manufacturing", year: "2024" },
          { title: "Standard Operating Procedures (SOP) Guidelines in Agro-Processing", year: "2024" },
        ]}
      />
    </div>
  );
}
