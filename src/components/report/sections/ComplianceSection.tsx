"use client";

import React, { useState } from "react";
import { KpiCard } from "../shared/KpiCard";
import { SectionHeader } from "../shared/SectionHeader";
import { SourceReferenceList } from "../shared/SourceReferenceList";

interface ComplianceSectionProps {
  data?: any;
  idea?: any;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function ComplianceSection({
  data,
  idea,
  onRegenerate,
  isRegenerating,
}: ComplianceSectionProps) {
  const [selectedEntity, setSelectedEntity] = useState<"pvt" | "llp" | "prop">("pvt");
  const isFood = idea?.industry?.toLowerCase?.().includes("food") || idea?.name?.toLowerCase?.().includes("sauce");

  const registrations = [
    {
      step: 1,
      title: "MCA Company Incorporation (SPICe+)",
      authority: "Ministry of Corporate Affairs (MCA)",
      cost: "₹7,500 - ₹12,000",
      timeline: "7 - 10 Days",
      mandatory: true,
      description: "Name reservation (RUN), Digital Signature Certificates (DSC), DIN for 2 directors, and MoA/AoA drafting.",
      link: "https://mca.gov.in",
    },
    {
      step: 2,
      title: "PAN & TAN Generation",
      authority: "Income Tax Department (CBDT)",
      cost: "Included in SPICe+",
      timeline: "1 Day (Instant)",
      mandatory: true,
      description: "Permanent Account Number and Tax Deduction Account Number issued automatically upon MCA certificate generation.",
      link: "https://incometax.gov.in",
    },
    {
      step: 3,
      title: "Goods & Services Tax (GST) Registration",
      authority: "GST Network (CBIC)",
      cost: "Govt: Nil (Pro: ₹1,500)",
      timeline: "3 - 5 Days",
      mandatory: true,
      description: "Mandatory for inter-state ecommerce supply and input tax credit on packaging & machinery procurement.",
      link: "https://gst.gov.in",
    },
    {
      step: 4,
      title: isFood ? "FSSAI Central Food Processing License" : "Software Technology Parks of India (STPI) / IEC",
      authority: isFood ? "Food Safety and Standards Authority of India" : "Directorate General of Foreign Trade (DGFT)",
      cost: isFood ? "₹7,500 / year" : "₹5,000",
      timeline: "15 - 20 Days",
      mandatory: true,
      description: isFood 
        ? "Category 12.2 (Sauces, Spreads & Condiments) manufacturing & packing endorsement with food safety supervisor certificate."
        : "Import Export Code (IEC) required for cross-border software licensing and foreign remittance receipt.",
      link: isFood ? "https://foscos.fssai.gov.in" : "https://dgft.gov.in",
    },
    {
      step: 5,
      title: "Udyam MSME Registration",
      authority: "Ministry of Micro, Small and Medium Enterprises",
      cost: "Free (Govt Portal)",
      timeline: "1 - 2 Days",
      mandatory: false,
      description: "Qualifies business for priority sector lending, CGTMSE collateral-free loans, and 50% trademark fee discount.",
      link: "https://udyamregistration.gov.in",
    },
    {
      step: 6,
      title: "Trademark & Intellectual Property (IP)",
      authority: "Controller General of Patents, Designs and Trademarks",
      cost: "₹4,500 (MSME fee)",
      timeline: "1 Day (Filing) / 6 Mos (Registration)",
      mandatory: false,
      description: isFood 
        ? "Class 29 (Preserved, dried and cooked fruits & vegetables) and Class 30 (Sauces & condiments) brand protection."
        : "Class 9 and Class 42 for proprietary software and cloud orchestration algorithms.",
      link: "https://ipindiaonline.gov.in",
    },
    {
      step: 7,
      title: isFood ? "State Pollution Control Board Consent (CTO)" : "Data Privacy & Information Security Audit",
      authority: isFood ? "State Pollution Control Board (SPCB)" : "CERT-In Accredited Auditor",
      cost: isFood ? "₹6,000" : "$1,500",
      timeline: "20 - 30 Days",
      mandatory: true,
      description: isFood 
        ? "Consent to Establish (CTE) and Consent to Operate (CTO) for food processing wash-water effluent treatment compliance."
        : "Annual ISO 27001 / SOC2 Type 1 readiness audit.",
      link: "https://cpcb.nic.in",
    },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        icon="gavel"
        title="Business Formation, Licensing & Compliance"
        subtitle="Recommended corporate legal structure, statutory registrations, licensing fee schedule, and tax calendar"
        sectionId="compliance"
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      {/* ── Top KPI Cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Recommended Structure"
          value="Private Limited"
          subtext="Limited Liability + Equity"
          badge="Optimal"
          badgeColor="green"
          icon="corporate_fare"
          iconBgColor="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          label="Total Formation Cost"
          value={isFood ? "₹24,500" : "$850"}
          subtext="Govt & Professional Fees"
          icon="receipt_long"
          iconBgColor="bg-blue-50 text-blue-600"
        />
        <KpiCard
          label="Time to Incorp"
          value="10 - 14 Days"
          subtext="Full Legal Readiness"
          icon="schedule"
          iconBgColor="bg-teal-50 text-teal-600"
        />
        <KpiCard
          label="Mandatory Licenses"
          value={isFood ? "5 Licenses" : "3 Accreditations"}
          subtext={isFood ? "FSSAI, GST, SPCB, Factory, Shop" : "GST, IEC, MSME"}
          badge="Required"
          badgeColor="amber"
          icon="verified"
          iconBgColor="bg-amber-50 text-amber-600"
        />
        <KpiCard
          label="Corporate Tax Rate"
          value="22% (Sec 115BAA)"
          subtext="New Domestic Co"
          icon="percent"
          iconBgColor="bg-purple-50 text-purple-600"
        />
      </div>

      {/* ── Entity Structure Comparison ─────────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-gray-900 text-sm font-headline">Corporate Entity Selection Matrix</h3>
            <p className="text-xs text-gray-500">Evaluating capital raising capability, personal asset liability, and compliance overhead</p>
          </div>
          <div className="flex bg-gray-100 p-0.5 rounded-lg text-xs font-semibold text-gray-600">
            <button
              onClick={() => setSelectedEntity("pvt")}
              className={`px-3 py-1 rounded-md transition-colors ${
                selectedEntity === "pvt" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"
              }`}
            >
              Private Limited (Recommended)
            </button>
            <button
              onClick={() => setSelectedEntity("llp")}
              className={`px-3 py-1 rounded-md transition-colors ${
                selectedEntity === "llp" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"
              }`}
            >
              LLP
            </button>
            <button
              onClick={() => setSelectedEntity("prop")}
              className={`px-3 py-1 rounded-md transition-colors ${
                selectedEntity === "prop" ? "bg-emerald-800 text-white font-bold" : "hover:text-gray-900"
              }`}
            >
              Sole Proprietorship
            </button>
          </div>
        </div>

        {/* Selected Entity Banner */}
        {selectedEntity === "pvt" ? (
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-gray-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">check_circle</span>
                Private Limited Company (Recommended Choice)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-200 text-emerald-900">
                VC / Equity Eligible
              </span>
            </div>
            <p className="leading-relaxed">
              Provides complete limited liability protection to founders, separating personal wealth from manufacturing operations. Essential for issuing ESOPs to key culinary and engineering talent and raising institutional venture capital or bank term debt.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono text-[11px]">
              <div className="bg-white p-2 rounded border border-emerald-200">
                <span className="text-gray-400 block text-[9px]">MIN DIRECTORS</span>
                <span className="font-bold text-gray-900">2 Directors</span>
              </div>
              <div className="bg-white p-2 rounded border border-emerald-200">
                <span className="text-gray-400 block text-[9px]">EQUITY FINANCING</span>
                <span className="font-bold text-emerald-700">100% Eligible</span>
              </div>
              <div className="bg-white p-2 rounded border border-emerald-200">
                <span className="text-gray-400 block text-[9px]">ANNUAL COMPLIANCE</span>
                <span className="font-bold text-gray-900">Statutory Audit + MCA</span>
              </div>
              <div className="bg-white p-2 rounded border border-emerald-200">
                <span className="text-gray-400 block text-[9px]">TAX BRACKET</span>
                <span className="font-bold text-emerald-700">22% Base Corporate</span>
              </div>
            </div>
          </div>
        ) : selectedEntity === "llp" ? (
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-gray-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-900 text-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">info</span>
                Limited Liability Partnership (LLP)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-900">
                Bootstrap / Services Only
              </span>
            </div>
            <p className="leading-relaxed">
              Lower compliance burden with no mandatory statutory audit below ₹40L turnover or ₹25L capital contribution. However, LLP cannot issue equity shares, making institutional VC fundraising or ESOP grants impossible.
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-gray-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-900 text-sm flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">warning</span>
                Sole Proprietorship (Not Recommended)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-200 text-rose-900">
                High Personal Liability
              </span>
            </div>
            <p className="leading-relaxed">
              Unrestricted personal liability means founder's personal savings, home, and assets can be attached in the event of consumer food safety litigation, supplier default, or debt claims. Not suitable for manufacturing or commercial ventures.
            </p>
          </div>
        )}
      </div>

      {/* ── Step-by-Step Registration Checklist ───────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm space-y-4">
        <h4 className="font-bold text-gray-900 text-sm font-headline flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">checklist</span>
          Official Regulatory Registration Roadmap & Fee Schedule
        </h4>
        <div className="space-y-3">
          {registrations.map((item) => (
            <div key={item.step} className="p-3.5 rounded-xl border border-gray-150 hover:border-gray-300 transition-all bg-gray-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  {item.step}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-bold text-gray-900 text-sm font-headline">{item.title}</h5>
                    {item.mandatory ? (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                        Mandatory
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                        Optional / Value-Add
                      </span>
                    )}
                  </div>
                  <span className="text-gray-500 block text-[11px] mt-0.5">{item.authority}</span>
                  <p className="text-gray-600 mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 sm:gap-1 text-right flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-200">
                <span className="font-mono font-bold text-gray-900 text-xs">{item.cost}</span>
                <span className="text-[11px] text-gray-500 font-mono">⏱️ {item.timeline}</span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-700 font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                >
                  Official Portal
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Annual Tax & Compliance Calendar ─────────────────────── */}
      <div className="bg-white rounded-xl p-5 border border-gray-150 shadow-sm">
        <h4 className="font-bold text-gray-900 text-sm font-headline mb-3 flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-600 text-base">calendar_month</span>
          Statutory Tax & Regulatory Filing Calendar
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-gray-50 border border-gray-150">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Monthly (11th & 20th)</span>
            <strong className="text-gray-900 block mt-1">GSTR-1 & GSTR-3B</strong>
            <p className="text-[11px] text-gray-600 mt-0.5">Outward supply declaration and monthly tax liability settlement with input credits.</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50 border border-gray-150">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Quarterly (15th of month)</span>
            <strong className="text-gray-900 block mt-1">Advance Tax & TDS (26Q)</strong>
            <p className="text-[11px] text-gray-600 mt-0.5">Payment of estimated quarterly corporate tax installments (15%, 45%, 75%, 100%).</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50 border border-gray-150">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Annually (May 31st)</span>
            <strong className="text-gray-900 block mt-1">FSSAI Annual Return</strong>
            <p className="text-[11px] text-gray-600 mt-0.5">Mandatory reporting of manufactured quantity, raw material procurement volume & distribution.</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50 border border-gray-150">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Annually (Oct 31st / Nov 29th)</span>
            <strong className="text-gray-900 block mt-1">ITR-6 & MCA (AOC-4 / MGT-7)</strong>
            <p className="text-[11px] text-gray-600 mt-0.5">Filing audited financial balance sheet, profit/loss account, and annual director return.</p>
          </div>
        </div>
      </div>

      {/* ── References ─────────────────────────────────────────── */}
      <SourceReferenceList
        title="Statutory Sources & Regulatory Links"
        sources={[
          { title: "Ministry of Corporate Affairs (MCA) SPICe+ Guidelines", year: "2024", url: "https://mca.gov.in" },
          { title: "FOSCOS FSSAI Food Safety Licensing Regulations", year: "2024", url: "https://foscos.fssai.gov.in" },
          { title: "Central Board of Direct Taxes (CBDT) Corporate Tax Guide", year: "2024", url: "https://incometax.gov.in" },
        ]}
      />
    </div>
  );
}
