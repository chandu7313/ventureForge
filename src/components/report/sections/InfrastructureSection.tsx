"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface InfrastructureSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function InfrastructureSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: InfrastructureSectionProps) {
  const [activeTab, setActiveTab] = useState<"equipment" | "suppliers" | "facility">("equipment");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const equipmentList = [
    {
      name: isFood ? "Steam Jacketed Cooking Kettles (300L SS316)" : "Dedicated High-Throughput Inference Cluster",
      specs: isFood ? "Double jacketed, motorized PTFE scrapers, 0-120°C" : "4x NVIDIA L40S 48GB, PCIe Gen 5, NVLink",
      vendor: isFood ? "SSP Pvt Ltd / Food Fab Engineers" : "Lambda Labs / CoreWeave Cloud",
      cost: isFood ? "₹7,20,000 ($8,600)" : "$18,500 / yr",
      leadTime: "25 Days",
      power: isFood ? "15 kW / 3-Phase 415V" : "1.8 kW Redundant PDU",
      status: "Verified Quotation",
    },
    {
      name: isFood ? "Semi-Automatic Piston Filling & Vacuum Capper" : "Production PostgreSQL Sharded Cluster",
      specs: isFood ? "2-nozzle volumetric piston, steam vacuum cap seal" : "Multi-AZ AWS Aurora with read replicas & pgvector",
      vendor: isFood ? "Packwell Machines India" : "AWS RDS / Supabase Enterprise",
      cost: isFood ? "₹5,80,000 ($7,000)" : "$7,200 / yr",
      leadTime: "18 Days",
      power: isFood ? "5.5 kW / Compressed Air 6 Bar" : "Cloud Managed",
      status: "Ready for PO",
    },
    {
      name: isFood ? "Continuous Hot Water Pasteurizing Tunnel" : "Redis BullMQ Job Queue & Cache Engine",
      specs: isFood ? "Stainless steel mesh belt, thermostatic heating" : "Redis Enterprise Cloud 64GB in-memory cluster",
      vendor: isFood ? "Techno-Therm Process Systems" : "Redis Cloud / Upstash Enterprise",
      cost: isFood ? "₹4,40,000 ($5,300)" : "$3,600 / yr",
      leadTime: "30 Days",
      power: isFood ? "22 kW Steam + 3 kW Motor" : "Cloud Managed",
      status: "Under Review",
    },
    {
      name: isFood ? "Automatic Sticker Labeler & Inkjet Date Coder" : "Edge CDN & DDoS Protection Shield",
      specs: isFood ? "Self-adhesive wrap-around labeler, CIJ 3-line print" : "Cloudflare Enterprise with Zero-Trust Access",
      vendor: isFood ? "Videojet Technologies / Markem" : "Cloudflare Enterprise",
      cost: isFood ? "₹3,10,000 ($3,700)" : "$2,400 / yr",
      leadTime: "12 Days",
      power: isFood ? "2.2 kW / Single Phase" : "Cloud Managed",
      status: "Verified Quotation",
    },
    {
      name: isFood ? "Food Quality Analytical Testing Bench" : "Observability, Telemetry & Tracing Suite",
      specs: isFood ? "Digital Brix refractometer, pH meter, moisture meter" : "Datadog / OpenTelemetry APM & Log ingestion",
      vendor: isFood ? "Atago Japan / Hanna Instruments" : "Datadog / Grafana Cloud",
      cost: isFood ? "₹1,45,000 ($1,750)" : "$4,800 / yr",
      leadTime: "5 Days",
      power: isFood ? "Standard Benchtop AC" : "Cloud Managed",
      status: "Off-the-shelf",
    },
  ];

  const suppliersList = [
    {
      category: isFood ? "Raw Organic Tomatoes" : "Compute & Hosting",
      primary: isFood ? "Sahyadri Farmers Producer Co. (Nashik)" : "Hetzner Dedicated / AWS",
      backup: isFood ? "Organic Mandya Farmers Fed (Karnataka)" : "CoreWeave Cloud",
      moq: isFood ? "2,000 kg / shipment" : "1 Node Minimum",
      payment: "Net-15 Days",
      leadTime: "48 Hours",
      risk: "Low",
    },
    {
      category: isFood ? "350g Flint Glass Jars & Lug Caps" : "Database & Storage",
      primary: isFood ? "Piramal Glass Ltd (Gujarat)" : "AWS Aurora / S3",
      backup: isFood ? "Hindusthan National Glass (HNG)" : "Cloudflare R2",
      moq: isFood ? "5,000 Units (1 Pallet)" : "Pay-as-you-go",
      payment: "50% Advance / 50% Dispatch",
      leadTime: "10 Days",
      risk: "Low",
    },
    {
      category: isFood ? "Cold-Pressed Extra Virgin Olive Oil" : "LLM Inference API",
      primary: isFood ? "Borges India / Leonardo Agro" : "Ollama Local + OpenRouter",
      backup: isFood ? "Figaro Olive Co." : "Together.ai",
      moq: isFood ? "200 Liters (1 Drum)" : "Pay-as-you-go",
      payment: "Net-30 Days",
      leadTime: "4 Days",
      risk: "Very Low",
    },
    {
      category: isFood ? "Self-Adhesive Waterproof Labels" : "Logging & Security",
      primary: isFood ? "Avery Dennison Partner (Pune)" : "Datadog / Snyk",
      backup: isFood ? "Pragati Pack India" : "BetterStack",
      moq: isFood ? "10,000 Labels / Roll" : "Monthly SaaS",
      payment: "Net-21 Days",
      leadTime: "7 Days",
      risk: "Low",
    },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="precision_manufacturing"
        title="Infrastructure, Machinery & Supplier Ecosystem"
        subtitle="Processing facility specifications, capital equipment list, approved supplier directory, and supply chain redundancy"
        sectionId="infrastructure"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label={isFood ? "Facility Footprint" : "Cloud Fleet"}
          value={isFood ? "2,400 sq.ft" : "8 Nodes"}
          subtext={isFood ? "Food Grade Cleanroom" : "High Availability"}
          badge="Optimal"
          badgeColor="green"
          icon="factory"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Equipment Investment"
          value={isFood ? "₹21.95 Lakhs" : "$36,500"}
          subtext="Full Processing Line"
          icon="hardware"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Production Capacity"
          value={isFood ? "1,200 jars / day" : "50k ops / sec"}
          subtext="Single 8-Hour Shift"
          icon="speed"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Supplier Redundancy"
          value="100% Dual-Sourced"
          subtext="Zero Single-Point Failures"
          badge="Resilient"
          badgeColor="green"
          icon="verified_user"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Avg Spares Lead Time"
          value="48 - 72 Hours"
          subtext="Domestic OEM Supply"
          icon="schedule"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Sub-tabs ────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
        <button
          onClick={() => setActiveTab("equipment")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "equipment" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          Machinery & Equipment List
        </button>
        <button
          onClick={() => setActiveTab("suppliers")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "suppliers" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          Approved Supplier Directory
        </button>
        <button
          onClick={() => setActiveTab("facility")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold font-headline transition-colors ${
            activeTab === "facility" ? "bg-emerald-900 text-white font-bold" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-150"
          }`}
        >
          Facility Specs & Layout
        </button>
      </div>

      {/* ── Tab 1: Equipment List ───────────────────────────────── */}
      {activeTab === "equipment" && (
        <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
          <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">build</span>
            Core Capital Equipment & Procurement Schedule
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-headline uppercase tracking-wider">
                  <th className="py-2.5 px-3">Equipment Name</th>
                  <th className="py-2.5 px-3">Engineering Specifications</th>
                  <th className="py-2.5 px-3">Approved OEM Vendor</th>
                  <th className="py-2.5 px-3">Lead Time</th>
                  <th className="py-2.5 px-3">Power / Utilities</th>
                  <th className="py-2.5 px-3 text-right">Est. Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 text-gray-700">
                {equipmentList.map((eq, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-3 font-bold text-gray-900">{eq.name}</td>
                    <td className="py-3 px-3 text-gray-600">{eq.specs}</td>
                    <td className="py-3 px-3 font-medium text-emerald-800">{eq.vendor}</td>
                    <td className="py-3 px-3 font-mono text-gray-600">{eq.leadTime}</td>
                    <td className="py-3 px-3 text-gray-600 text-[11px]">{eq.power}</td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-gray-900">{eq.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab 2: Supplier Directory ───────────────────────────── */}
      {activeTab === "suppliers" && (
        <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
          <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600 text-base">local_shipping</span>
            Supply Chain & Raw Material Sourcing Redundancy
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-headline uppercase tracking-wider">
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Primary Supplier</th>
                  <th className="py-2.5 px-3">Backup Supplier</th>
                  <th className="py-2.5 px-3">Minimum Order (MOQ)</th>
                  <th className="py-2.5 px-3">Credit Terms</th>
                  <th className="py-2.5 px-3">Fulfillment SLA</th>
                  <th className="py-2.5 px-3 text-right">Risk Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 text-gray-700">
                {suppliersList.map((sup, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-3 font-bold text-gray-900">{sup.category}</td>
                    <td className="py-3 px-3 font-semibold text-emerald-700">{sup.primary}</td>
                    <td className="py-3 px-3 text-gray-600">{sup.backup}</td>
                    <td className="py-3 px-3 font-mono">{sup.moq}</td>
                    <td className="py-3 px-3">{sup.payment}</td>
                    <td className="py-3 px-3 font-mono text-gray-600">{sup.leadTime}</td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {sup.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tab 3: Facility Specs ───────────────────────────────── */}
      {activeTab === "facility" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
            <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-600 text-base">architecture</span>
              Plant Layout & Zoning Specifications
            </h4>
            <div className="space-y-2 text-xs text-gray-700">
              <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-150">
                <strong className="text-gray-900 block">Raw Material Receiving & De-stemming (400 sq.ft)</strong>
                <p className="text-[11px] text-gray-600 mt-0.5">Heavy wash-down floor drains, stainless steel sorting tables, crate storage.</p>
              </div>
              <div className="p-2.5 bg-emerald-50/50 rounded-lg border border-emerald-100">
                <strong className="text-emerald-950 block">Thermal Processing & Cooking Suite (600 sq.ft)</strong>
                <p className="text-[11px] text-gray-600 mt-0.5">Exhaust hood with 4,000 CFM blower, steam line supply, clean CIP drain.</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-150">
                <strong className="text-gray-900 block">Cleanroom Bottling, Vacuum Capping & Coding (500 sq.ft)</strong>
                <p className="text-[11px] text-gray-600 mt-0.5">Positive HEPA filtered air pressure, UV air sterilization, washable walls.</p>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg border border-gray-150">
                <strong className="text-gray-900 block">Finished Goods Warehouse & Cold Buffer (900 sq.ft)</strong>
                <p className="text-[11px] text-gray-600 mt-0.5">Heavy-duty pallet racking, ambient temperature control (18-22°C), loading bay.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-3">
            <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-600 text-base">bolt</span>
              Utility & Compliance Prerequisites
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-700">
              <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg border border-gray-150">
                <span className="material-symbols-outlined text-emerald-600 text-sm mt-0.5">check_circle</span>
                <div>
                  <strong className="text-gray-900">Commercial Electrical Power Load:</strong> 45 kW, 3-Phase 415V with automatic 62.5 kVA diesel generator backup for zero boil-loss.
                </div>
              </li>
              <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg border border-gray-150">
                <span className="material-symbols-outlined text-emerald-600 text-sm mt-0.5">check_circle</span>
                <div>
                  <strong className="text-gray-900">Potable RO Process Water:</strong> 2,000 LPH commercial Reverse Osmosis system ensuring TDS &lt; 50 ppm for batch consistency.
                </div>
              </li>
              <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg border border-gray-150">
                <span className="material-symbols-outlined text-emerald-600 text-sm mt-0.5">check_circle</span>
                <div>
                  <strong className="text-gray-900">Effluent Treatment (ETP):</strong> 5 KLD biological treatment plant compliant with State Pollution Control Board BOD/COD discharge norms.
                </div>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Industrial Engineering & Equipment Standards"
        sources={[
          { title: isFood ? "National Institute of Food Technology (NIFTEM) Processing Manual" : "Cloud Native Computing Foundation (CNCF) Cloud Architecture", year: "2024" },
          { title: isFood ? "Bureau of Indian Standards (BIS) - Food Machinery SS316 Specs" : "Open Compute Project Enterprise Hardware Guidelines", year: "2024" },
        ]}
      />
    </div>
  );
}
