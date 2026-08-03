"use client";

import React, { useState } from 'react';
import { apiClient } from '@/lib/api-client';
import * as pdfMakeModule from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';

const pdfMake: any = (pdfMakeModule as any).default || pdfMakeModule;
pdfMake.vfs = (pdfFonts as any).pdfMake ? (pdfFonts as any).pdfMake.vfs : (pdfFonts as any).vfs;

interface DownloadReportBtnProps {
  reportId: string;
}

export const DownloadReportBtn: React.FC<DownloadReportBtnProps> = ({ reportId }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buildPdfDefinition = (report: any): any => {
    const docDefinition: any = {
      content: [],
      styles: {
        header: { fontSize: 22, bold: true, margin: [0, 0, 0, 10], color: '#166534' }, // Emerald 800
        subheader: { fontSize: 16, bold: true, margin: [0, 15, 0, 5], color: '#064e3b' }, // Emerald 900
        sectionHeader: { fontSize: 14, bold: true, margin: [0, 15, 0, 8], color: '#047857' }, // Emerald 600
        bodyText: { fontSize: 11, margin: [0, 0, 0, 8], lineHeight: 1.4 },
        metricTitle: { fontSize: 10, bold: true, color: '#475569' }, // Slate 600
        metricValue: { fontSize: 14, bold: true, color: '#0f172a' }, // Slate 900
        tableHeader: { bold: true, fontSize: 11, color: '#ffffff', fillColor: '#047857', margin: [4, 4, 4, 4] },
        tableCell: { fontSize: 10, margin: [4, 4, 4, 4] }
      },
      defaultStyle: {
        font: 'Roboto'
      }
    };

    const addHeading = (text: string, style = 'subheader') => {
      docDefinition.content.push({ text, style });
    };

    const addText = (text: string) => {
      docDefinition.content.push({ text: text || 'N/A', style: 'bodyText' });
    };

    // 1. Cover / Executive Summary
    const name = report.idea?.name || 'VentureForge AI Report';
    docDefinition.content.push({ text: name, style: 'header' });
    docDefinition.content.push({ text: `Industry: ${report.idea?.industry || 'N/A'} | Stage: ${report.idea?.stage || 'N/A'}`, style: 'bodyText', bold: true });
    
    if (report.idea?.problem) {
      docDefinition.content.push({ text: 'Idea Context', style: 'sectionHeader' });
      addText(report.idea.problem);
    }

    if (report.verdict) {
      addHeading('Executive Verdict');
      docDefinition.content.push({
        text: `Verdict: ${report.verdict}`,
        style: 'bodyText',
        bold: true,
        color: report.verdict === 'FUND' ? '#15803d' : report.verdict === 'PASS' ? '#b91c1c' : '#b45309'
      });
      addText(`Overall Score: ${report.overallScore || 'N/A'}/100`);
    }

    // Scores
    addHeading('Core Viability Scores');
    docDefinition.content.push({
      columns: [
        { text: [ { text: 'Market Potential\n', style: 'metricTitle' }, { text: report.marketScore?.toString() || 'N/A', style: 'metricValue' } ] },
        { text: [ { text: 'Revenue Feasibility\n', style: 'metricTitle' }, { text: report.revenueScore?.toString() || 'N/A', style: 'metricValue' } ] },
        { text: [ { text: 'Competitive Advantage\n', style: 'metricTitle' }, { text: (report.moatScore || report.competitorScore)?.toString() || 'N/A', style: 'metricValue' } ] },
      ],
      columnGap: 10,
      margin: [0, 0, 0, 10]
    });
    docDefinition.content.push({
      columns: [
        { text: [ { text: 'Investor Attractiveness\n', style: 'metricTitle' }, { text: report.investorScore?.toString() || 'N/A', style: 'metricValue' } ] },
        { text: [ { text: 'Risk Score\n', style: 'metricTitle' }, { text: report.riskScore?.toString() || 'N/A', style: 'metricValue' } ] },
        { text: [ { text: 'Overall Score\n', style: 'metricTitle' }, { text: report.overallScore?.toString() || 'N/A', style: 'metricValue' } ] },
      ],
      columnGap: 10,
      margin: [0, 0, 0, 20]
    });

    // 2. Market Analysis
    if (report.marketData) {
      addHeading('Market Analysis');
      addText(`TAM (Total Addressable Market): ${report.marketData.tam || 'N/A'}`);
      addText(`SAM (Serviceable Available Market): ${report.marketData.sam || 'N/A'}`);
      addText(`SOM (Serviceable Obtainable Market): ${report.marketData.som || 'N/A'}`);
      if (report.marketData.growthRate) addText(`Growth Rate: ${report.marketData.growthRate}`);
      if (report.marketData.trends?.length) {
        addText('Market Trends:');
        docDefinition.content.push({ ul: report.marketData.trends, margin: [10, 0, 0, 10], fontSize: 10 });
      }
    }

    // 3. Financial Plan
    if (report.financialData) {
      addHeading('Financial Projections & Strategy');
      const fin = report.financialData;
      if (fin.revenueStreams) {
        addText('Revenue Streams:');
        docDefinition.content.push({ ul: fin.revenueStreams, margin: [10, 0, 0, 10], fontSize: 10 });
      }
      if (fin.costStructure) addText(`Cost Structure: ${fin.costStructure}`);
      if (fin.breakEven) addText(`Break-even Analysis: ${fin.breakEven}`);
    }

    // 4. Competitors
    if (report.competitorData?.competitors?.length) {
      addHeading('Competitor Intelligence');
      const tableBody = [
        [
          { text: 'Name', style: 'tableHeader' },
          { text: 'Type', style: 'tableHeader' },
          { text: 'Funding', style: 'tableHeader' },
          { text: 'Weakness', style: 'tableHeader' }
        ]
      ];
      report.competitorData.competitors.forEach((c: any) => {
        tableBody.push([
          { text: c.name || '', style: 'tableCell' },
          { text: c.type || '', style: 'tableCell' },
          { text: c.totalFunding || '', style: 'tableCell' },
          { text: c.weakness || '', style: 'tableCell' }
        ]);
      });
      docDefinition.content.push({
        table: {
          headerRows: 1,
          widths: ['*', 'auto', 'auto', '*'],
          body: tableBody
        },
        layout: 'lightHorizontalLines',
        margin: [0, 0, 0, 15]
      });
    }

    // 5. Go-To-Market
    if (report.gtmData) {
      addHeading('Go-To-Market Strategy');
      addText(report.gtmData.strategy || report.gtmData.marketingStrategy);
      if (report.gtmData.channels?.length) {
        docDefinition.content.push({ ul: report.gtmData.channels.map((c: any) => c.name || c.channel || c), margin: [10, 0, 0, 10], fontSize: 10 });
      }
    }

    // 6. Risk Analysis
    if (report.riskData?.risks?.length) {
      addHeading('Risk Analysis');
      const riskBody = [
        [
          { text: 'Risk', style: 'tableHeader' },
          { text: 'Impact', style: 'tableHeader' },
          { text: 'Mitigation', style: 'tableHeader' }
        ]
      ];
      report.riskData.risks.forEach((r: any) => {
        riskBody.push([
          { text: r.type || r.risk || '', style: 'tableCell' },
          { text: r.impact || r.severity || '', style: 'tableCell' },
          { text: r.mitigation || '', style: 'tableCell' }
        ]);
      });
      docDefinition.content.push({
        table: {
          headerRows: 1,
          widths: ['25%', '15%', '*'],
          body: riskBody
        },
        layout: 'lightHorizontalLines',
        margin: [0, 0, 0, 15]
      });
    }

    // 7. Operations & SOPs
    if (report.sopData?.sops?.length) {
      addHeading('Operations & SOPs');
      report.sopData.sops.forEach((sop: any) => {
        addText(`• ${sop.department}: ${sop.process} (${sop.tool})`);
      });
    }

    // 8. Pitch Deck Content
    if (report.pitchDeckData?.length) {
      addHeading('Pitch Deck Synthesis');
      report.pitchDeckData.forEach((slide: any, idx: number) => {
        docDefinition.content.push({ text: `Slide ${idx + 1}: ${slide.title}`, style: 'sectionHeader' });
        addText(slide.content);
        if (slide.dataPoints?.length) {
          docDefinition.content.push({ ul: slide.dataPoints, margin: [10, 0, 0, 10], fontSize: 10 });
        }
      });
    }

    // 9. Launch Checklist
    if (report.launchChecklistData?.phases?.length) {
      addHeading('Launch Checklist');
      report.launchChecklistData.phases.forEach((phase: any) => {
        docDefinition.content.push({ text: phase.phase || phase.name, style: 'sectionHeader', margin: [0, 5, 0, 5] });
        if (phase.tasks) {
          docDefinition.content.push({ ul: phase.tasks, margin: [10, 0, 0, 10], fontSize: 10 });
        }
      });
    }

    return docDefinition;
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    setError(null);
    try {
      // Fetch the FULL report JSON directly from the DB
      const report = await apiClient(`/api/v1/reports/${reportId}`);
      if (!report || !report.idea) {
        throw new Error("Failed to fetch report data for PDF");
      }

      // Generate the PDF definition and trigger download
      const docDef = buildPdfDefinition(report);
      const pdfDocGenerator = pdfMake.createPdf(docDef);
      
      const fileName = `${report.idea?.name || 'Startup'}_Validator_Report.pdf`;
      pdfDocGenerator.download(fileName.replace(/\s+/g, '_'));

    } catch (err: any) {
      console.error("Failed to generate PDF:", err);
      if (err?.message?.includes("Upgrade") || err?.status === 402 || err?.status === 403) {
        setError("Pro Plan Required for PDF Download");
      } else {
        setError("Failed to generate PDF locally.");
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={handleDownload}
        disabled={isDownloading}
        className="bg-gradient-to-b from-primary to-primary-container text-on-primary flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium hover:scale-[0.98] transition-transform disabled:opacity-50 disabled:hover:scale-100"
      >
        {isDownloading ? (
          <>
            <span className="material-symbols-outlined text-[20px] animate-spin">sync</span>
            Generating...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-[20px]">download</span>
            Download PDF
          </>
        )}
      </button>
      {error && (
        <div className="absolute top-full mt-2 right-0 w-max max-w-xs bg-error text-on-error text-xs font-bold px-3 py-2 rounded shadow-lg z-50">
          {error}
        </div>
      )}
    </div>
  );
};
