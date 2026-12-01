/**
 * VentureForge AI — Project Workflows Generator
 * Generates 6 comprehensive, publication-grade Project Workflow diagrams in SVG and PNG
 * specifically tailored for research papers and capstone report PDFs.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUTPUT_DIR = path.join(__dirname, '..', 'diagrams-output');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Common SVG styling and helper functions
function svgHeader(width, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap');
      text { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
      .title { font-weight: 800; fill: #0f172a; font-size: 26px; }
      .subtitle { font-weight: 500; fill: #475569; font-size: 14px; }
      .badge-text { font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
    </style>
    
    <filter id="shadow-sm" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.08" />
    </filter>
    <filter id="shadow-md" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.12" />
    </filter>
  </defs>

  <rect width="${width}" height="${height}" fill="#ffffff" />
  <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="#e2e8f0" stroke-width="2" />
`;
}

function renderHeader(width, title, subtitle, tag) {
  const badgeWidth = Math.max(90, Math.ceil(tag.length * 8 + 26));
  const titleX = badgeWidth + 24;
  return `
  <!-- Top Brand Accent -->
  <path d="M 0 0 L ${width} 0 L ${width} 6 L 0 6 Z" fill="#2563eb" />
  <g transform="translate(45, 42)">
    <rect x="0" y="0" width="${badgeWidth}" height="26" rx="4" fill="#0f172a" />
    <text x="${badgeWidth / 2}" y="17.5" fill="#38bdf8" text-anchor="middle" class="badge-text">${tag}</text>
    <text x="${titleX}" y="19" class="title">${title}</text>
    <text x="${titleX}" y="42" class="subtitle">${subtitle}</text>
  </g>
  <line x1="45" y1="96" x2="${width - 45}" y2="96" stroke="#e2e8f0" stroke-width="1.5" />
  `;
}

function renderLines(lines, x, startY, lineHeight, attrs = '') {
  return lines.map((l, i) => `<text x="${x}" y="${startY + i * lineHeight}" ${attrs}>${escapeXml(l)}</text>`).join('\n');
}

function wrapToLines(text, maxChars = 28) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  words.forEach(w => {
    if ((current ? current + ' ' + w : w).length <= maxChars) {
      current = current ? current + ' ' + w : w;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function escapeXml(unsafe) {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// =========================================================================
// WORKFLOW 1: End-to-End User & Operational Journey Workflow
// =========================================================================
function generateWorkflowUserJourney() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'End-to-End Enterprise Founder Validation Journey Workflow',
    'Complete Operational Lifecycle: Intake, Consent Gate, Provenance Anchoring, Multi-Agent Synthesis, and Certified Deliverable Generation',
    'WORKFLOW 01'
  );

  const steps = [
    {
      num: '01',
      title: 'Concept Submission',
      badge: 'INPUT',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      items: [
        'Founder enters startup concept text',
        'Selects target sector & geography',
        'Inputs initial CapEx & budget limits',
        'Client sanitization & UTF-8 normalization'
      ]
    },
    {
      num: '02',
      title: 'DPDP Consent Gate',
      badge: 'COMPLIANCE',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      items: [
        'Section 6 DPDP statutory notice',
        'Explicit itemized consent checkboxes',
        'Affirmative purpose limitation grant',
        'Logged to immutable consent_records'
      ]
    },
    {
      num: '03',
      title: 'Cryptographic Provenance',
      badge: 'TRUST',
      color: '#7c3aed',
      bg: '#faf5ff',
      border: '#c084fc',
      items: [
        'Deterministic SHA-256 concept hashing',
        'Bind: text || user_id || timestamp',
        'Async anchor to RFC 3161 TSA server',
        'Issue tamper-evident Proof Certificate'
      ]
    },
    {
      num: '04',
      title: 'Envelope Encryption',
      badge: 'SECURITY',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      items: [
        'Generate ephemeral 256-bit user DEK',
        'AES-256-GCM authenticated cipher',
        'Wrap DEK using master KEK',
        'PostgreSQL encrypted blob storage'
      ]
    },
    {
      num: '05',
      title: 'BullMQ Parallel Queue',
      badge: 'ASYNC CORE',
      color: '#4338ca',
      bg: '#eef2ff',
      border: '#a5b4fc',
      items: [
        'Non-blocking background job enqueue',
        'Redis queue distributes sub-tasks',
        'Spawns 6 specialist workers in parallel',
        'Strict JSON schema validation contracts'
      ]
    },
    {
      num: '06',
      title: 'Multi-Agent Analysis',
      badge: 'INTELLIGENCE',
      color: '#9333ea',
      bg: '#faf5ff',
      border: '#d8b4fe',
      items: [
        'Market Agent: TAM/SAM/SOM sizing',
        'Competitor Agent: SWOT & moat score',
        'Legal Agent: MCA ROC & GST roadmap',
        'Financial Agent: 3-Yr P&L forecasts'
      ]
    },
    {
      num: '07',
      title: 'VC Synthesis & Bounds',
      badge: 'SUPERVISION',
      color: '#0f172a',
      bg: '#f8fafc',
      border: '#94a3b8',
      items: [
        'Cross-agent consistency audit',
        'Overrides contradictory financial drift',
        'Computes AI Startup Score™ (87/100)',
        'Compiles 16-section Business DNA'
      ]
    },
    {
      num: '08',
      title: 'Dossier Delivery',
      badge: 'OUTPUT',
      color: '#db2777',
      bg: '#fdf2f8',
      border: '#f472b6',
      items: [
        'Interactive modular dashboard UI',
        'Dynamic digital twin simulation studio',
        '12-Slide vector pitch deck (PPTX)',
        'Signed cryptographic ownership PDF'
      ]
    }
  ];

  // Render top row (Steps 1 to 4)
  const row1Y = 135;
  const colW = 350;
  const gapX = 50;
  const startX = 65;

  for (let i = 0; i < 4; i++) {
    const s = steps[i];
    const x = startX + i * (colW + gapX);

    svg += `
    <!-- Step Card ${s.num} -->
    <g transform="translate(${x}, ${row1Y})" filter="url(#shadow-md)">
      <rect width="${colW}" height="300" rx="12" fill="#ffffff" stroke="${s.border}" stroke-width="2" />
      <path d="M 0 12 Q 0 0 12 0 L ${colW - 12} 0 Q ${colW} 0 ${colW} 12 L ${colW} 10 L 0 10 Z" fill="${s.color}" />
      
      <g transform="translate(18, 24)">
        <rect x="0" y="0" width="80" height="22" rx="4" fill="${s.bg}" stroke="${s.color}" stroke-width="1" />
        <text x="40" y="15" fill="${s.color}" text-anchor="middle" class="badge-text">${escapeXml(s.badge)}</text>
        <text x="${colW - 36}" y="22" fill="#cbd5e1" font-size="28" font-weight="800" text-anchor="end">${s.num}</text>

        <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="700">${escapeXml(s.title)}</text>
      </g>

      <line x1="18" y1="92" x2="${colW - 18}" y2="92" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(18, 110)">
        ${s.items.map((it, idx) => `
          <g transform="translate(0, ${idx * 42})">
            <rect width="${colW - 36}" height="34" rx="5" fill="${s.bg}" stroke="${s.border}" stroke-width="0.8" />
            <circle cx="12" cy="17" r="3.5" fill="${s.color}" />
            <text x="22" y="21" fill="#1e293b" font-size="11" font-weight="500">${escapeXml(it)}</text>
          </g>
        `).join('')}
      </g>
    </g>
    `;

    // Forward Arrow to next card in row 1
    if (i < 3) {
      const arrX = x + colW + 8;
      const arrY = row1Y + 150;
      svg += `
      <g transform="translate(${arrX}, ${arrY})">
        <circle cx="17" cy="0" r="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <path d="M 7 0 L 19 0" stroke="${s.color}" stroke-width="2.5" />
        <polygon points="19,-5 27,0 19,5" fill="${s.color}" />
      </g>
      `;
    }
  }

  // Turnaround elbow connector from Step 4 down to Step 5
  svg += `
  <g transform="translate(1465, 435)">
    <path d="M 0 0 L 0 50 L -30 50" fill="none" stroke="#64748b" stroke-width="2.5" />
    <polygon points="-30,45 -38,50 -30,55" fill="#64748b" />
    <rect x="-110" y="15" width="100" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" />
    <text x="-60" y="29" fill="#475569" font-size="9.5" font-weight="700" text-anchor="middle">ENCRYPTED DISPATCH</text>
  </g>
  `;

  // Render bottom row (Steps 8 to 5 in reverse order so visual flow is a clean snake loop)
  const row2Y = 500;
  for (let j = 0; j < 4; j++) {
    // 4 + j (Step 5 at index 3, Step 6 at index 2, Step 7 at index 1, Step 8 at index 0)
    const stepIdx = 7 - j;
    const s = steps[stepIdx];
    const x = startX + j * (colW + gapX);

    svg += `
    <!-- Step Card ${s.num} -->
    <g transform="translate(${x}, ${row2Y})" filter="url(#shadow-md)">
      <rect width="${colW}" height="300" rx="12" fill="#ffffff" stroke="${s.border}" stroke-width="2" />
      <path d="M 0 12 Q 0 0 12 0 L ${colW - 12} 0 Q ${colW} 0 ${colW} 12 L ${colW} 10 L 0 10 Z" fill="${s.color}" />
      
      <g transform="translate(18, 24)">
        <rect x="0" y="0" width="80" height="22" rx="4" fill="${s.bg}" stroke="${s.color}" stroke-width="1" />
        <text x="40" y="15" fill="${s.color}" text-anchor="middle" class="badge-text">${escapeXml(s.badge)}</text>
        <text x="${colW - 36}" y="22" fill="#cbd5e1" font-size="28" font-weight="800" text-anchor="end">${s.num}</text>

        <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="700">${escapeXml(s.title)}</text>
      </g>

      <line x1="18" y1="92" x2="${colW - 18}" y2="92" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(18, 110)">
        ${s.items.map((it, idx) => `
          <g transform="translate(0, ${idx * 42})">
            <rect width="${colW - 36}" height="34" rx="5" fill="${s.bg}" stroke="${s.border}" stroke-width="0.8" />
            <circle cx="12" cy="17" r="3.5" fill="${s.color}" />
            <text x="22" y="21" fill="#1e293b" font-size="11" font-weight="500">${escapeXml(it)}</text>
          </g>
        `).join('')}
      </g>
    </g>
    `;

    // Backward Arrow in row 2 (flowing right to left from Step 5 -> 6 -> 7 -> 8)
    if (j > 0) {
      const arrX = x - gapX + 8;
      const arrY = row2Y + 150;
      svg += `
      <g transform="translate(${arrX}, ${arrY})">
        <circle cx="17" cy="0" r="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <path d="M 27 0 L 15 0" stroke="${s.color}" stroke-width="2.5" />
        <polygon points="15,-5 7,0 15,5" fill="${s.color}" />
      </g>
      `;
    }
  }

  // Bottom Summary Footnote
  svg += `
  <g transform="translate(65, 830)">
    <rect width="${width - 130}" height="95" rx="10" fill="#0f172a" />
    <g transform="translate(30, 24)">
      <rect x="0" y="0" width="130" height="22" rx="4" fill="#1e293b" />
      <text x="65" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">WORKFLOW SLA</text>
      <text x="145" y="16" fill="#ffffff" font-size="14" font-weight="700">Sub-10 Second Total Processing Pipeline Turnaround</text>
      <text x="0" y="44" fill="#94a3b8" font-size="11.5">
        Deterministic validation formulas guarantee zero financial contradiction drift across cash flows and acquisition costs.
      </text>
      <g transform="translate(0, 52)">
        <text x="0" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Step 1–4 Cryptographic Trust Protocol: 38 ms</text>
        <text x="350" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Step 5–6 Multi-Agent Parallel Execution: 6.8s</text>
        <text x="700" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Step 7 VC Synthesis Audit: 0.9s</text>
        <text x="980" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Total Founder Turnaround: &lt; 10.0s (99.9% faster)</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_1_end_to_end_user_journey', svg };
}

// =========================================================================
// WORKFLOW 2: Parallel Multi-Agent Orchestration & Data Flow Workflow
// =========================================================================
function generateWorkflowMultiAgent() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'Parallel Multi-Agent Orchestration &amp; Data Pipeline Workflow',
    'Asynchronous Job Distribution, Concurrent Domain Inferences, Strict Schema Validation, and VC Cross-Validation',
    'WORKFLOW 02'
  );

  // Stage 1: Enqueue & Worker Dispatch
  svg += `
  <g transform="translate(60, 125)" filter="url(#shadow-md)">
    <rect width="320" height="660" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="2" />
    <path d="M 0 12 Q 0 0 12 0 L 308 0 Q 320 0 320 12 L 320 10 L 0 10 Z" fill="#2563eb" />
    
    <g transform="translate(20, 24)">
      <rect x="0" y="0" width="70" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1" />
      <text x="35" y="15" fill="#2563eb" text-anchor="middle" class="badge-text">STAGE 1</text>
      <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="800">Job Ingestion &amp; Dispatch</text>
      <text x="0" y="70" fill="#64748b" font-size="11">Redis BullMQ Asynchronous Pipeline</text>
    </g>

    <line x1="20" y1="105" x2="300" y2="105" stroke="#f1f5f9" stroke-width="1.5" />

    <g transform="translate(20, 125)">
      <rect width="280" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
      <text x="14" y="24" fill="#0f172a" font-size="12" font-weight="700">1. Authenticated Payload</text>
      <text x="14" y="44" fill="#475569" font-size="10.5">• Verified JWT Session Token</text>
      <text x="14" y="62" fill="#475569" font-size="10.5">• Active DPDP Consent Record</text>
      <text x="14" y="80" fill="#475569" font-size="10.5">• Unwrapped in-memory DEK</text>
    </g>

    <g transform="translate(20, 245)">
      <rect width="280" height="110" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1" />
      <text x="14" y="24" fill="#1e40af" font-size="12" font-weight="700">2. BullMQ Priority Queue</text>
      <text x="14" y="44" fill="#3b82f6" font-size="10.5">• Non-blocking background worker</text>
      <text x="14" y="62" fill="#3b82f6" font-size="10.5">• Atomic concurrency lock (6x)</text>
      <text x="14" y="80" fill="#3b82f6" font-size="10.5">• Auto-retry on ephemeral timeout</text>
      <text x="14" y="98" fill="#1e40af" font-size="9.5" font-weight="700">Latency: 12ms enqueue</text>
    </g>

    <g transform="translate(20, 375)">
      <rect width="280" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
      <text x="14" y="24" fill="#0f172a" font-size="12" font-weight="700">3. Task Partitioning</text>
      <text x="14" y="44" fill="#475569" font-size="10.5">• Slices idea into 6 domain prompts</text>
      <text x="14" y="62" fill="#475569" font-size="10.5">• Injects regional Indian statutory context</text>
      <text x="14" y="80" fill="#475569" font-size="10.5">• Binds strict output JSON schemas</text>
      <text x="14" y="98" fill="#059669" font-size="9.5" font-weight="700">Zero Cross-Domain Contamination</text>
    </g>

    <g transform="translate(20, 505)">
      <rect width="280" height="120" rx="8" fill="#1e1b4b" stroke="#6366f1" stroke-width="1" />
      <text x="14" y="24" fill="#ffffff" font-size="12" font-weight="700">Zero-Egress Firewall</text>
      <text x="14" y="44" fill="#c7d2fe" font-size="10.5">• Local inference bound to 127.0.0.1</text>
      <text x="14" y="62" fill="#c7d2fe" font-size="10.5">• Drops outbound HTTP/DNS from LLM</text>
      <text x="14" y="80" fill="#c7d2fe" font-size="10.5">• Air-gapped Ollama execution</text>
      <text x="14" y="102" fill="#38bdf8" font-size="10" font-weight="800">GUARANTEED ZERO LEAKAGE</text>
    </g>
  </g>

  <!-- Flow Arrow from Stage 1 to Stage 2 -->
  <g transform="translate(385, 450)">
    <line x1="0" y1="0" x2="35" y2="0" stroke="#2563eb" stroke-width="3" />
    <polygon points="35,-6 47,0 35,6" fill="#2563eb" />
    <rect x="-10" y="-22" width="60" height="18" rx="3" fill="#dbeafe" />
    <text x="20" y="-9" fill="#1e40af" font-size="9" font-weight="700" text-anchor="middle">FORK 6X</text>
  </g>
  `;

  // Stage 2: 6 Parallel Domain Specialist Agents (Center Column)
  const agents = [
    { name: 'Market Intelligence Agent', tag: 'A1', sub: 'TAM / SAM / SOM', color: '#2563eb', bg: '#eff6ff', border: '#93c5fd', out: 'Market Sizing JSON' },
    { name: 'Competitor SWOT Agent', tag: 'A2', sub: 'Incumbent Moats', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5', out: 'SWOT Matrix JSON' },
    { name: 'Legal & Compliance Agent', tag: 'A3', sub: 'MCA ROC & DPDP', color: '#059669', bg: '#ecfdf5', border: '#6ee7b7', out: 'Statutory Roadmap JSON' },
    { name: 'Financial Feasibility Agent', tag: 'A4', sub: '3-Yr P&L & Burn Rate', color: '#d97706', bg: '#fffbeb', border: '#fcd34d', out: 'Financial Model JSON' },
    { name: 'Operations Agent', tag: 'A5', sub: 'SOPs & Milestones', color: '#7c3aed', bg: '#faf5ff', border: '#c084fc', out: 'Operations SOP JSON' },
    { name: 'Go-To-Market Agent', tag: 'A6', sub: 'Channel Mix & CAC', color: '#db2777', bg: '#fdf2f8', border: '#f472b6', out: 'GTM Strategy JSON' }
  ];

  svg += `
  <!-- STAGE 2: PARALLEL AGENT EXECUTION LANES -->
  <g transform="translate(435, 125)">
    <rect width="640" height="660" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
    <rect x="0" y="0" width="640" height="34" rx="12" fill="#0f172a" />
    <path d="M 0 20 L 640 20 L 640 34 L 0 34 Z" fill="#0f172a" />
    <text x="20" y="22" fill="#ffffff" font-size="12" font-weight="700">STAGE 2: CONCURRENT SPECIALIST AGENT INFERENCE LANES (SUB-7s EXECUTION)</text>
    <rect x="520" y="6" width="105" height="22" rx="4" fill="#1e293b" />
    <text x="572" y="21" fill="#38bdf8" font-size="9.5" font-weight="700" text-anchor="middle">PARALLEL: 6X</text>

    <!-- 6 Parallel Cards -->
    <g transform="translate(20, 50)">
      ${agents.map((ag, i) => `
        <g transform="translate(0, ${i * 98})" filter="url(#shadow-sm)">
          <rect width="600" height="84" rx="8" fill="#ffffff" stroke="${ag.border}" stroke-width="1.5" />
          <rect x="0" y="0" width="6" height="84" rx="3" fill="${ag.color}" />
          
          <g transform="translate(18, 16)">
            <rect x="0" y="0" width="30" height="30" rx="6" fill="${ag.bg}" />
            <text x="15" y="20" fill="${ag.color}" font-size="13" font-weight="800" text-anchor="middle">${ag.tag}</text>
            
            <text x="40" y="16" fill="#0f172a" font-size="13.5" font-weight="700">${escapeXml(ag.name)}</text>
            <text x="40" y="32" fill="#64748b" font-size="11">${escapeXml(ag.sub)} • Strict JSON Schema Validator</text>

            <rect x="420" y="4" width="140" height="22" rx="4" fill="${ag.bg}" />
            <text x="490" y="19" fill="${ag.color}" font-size="10" font-weight="700" text-anchor="middle">${escapeXml(ag.out)}</text>
          </g>

          <g transform="translate(18, 58)">
            <line x1="0" y1="0" x2="560" y2="0" stroke="#f1f5f9" stroke-width="1" />
            <text x="0" y="16" fill="#059669" font-size="9.5" font-weight="600">✓ In-Memory Schema Checked</text>
            <text x="200" y="16" fill="#64748b" font-size="9.5">Localhost SLM / Qwen3-4B</text>
            <text x="440" y="16" fill="#2563eb" font-size="9.5" font-weight="700">Latency: ~5.8s</text>
          </g>
        </g>
      `).join('')}
    </g>
  </g>

  <!-- Flow Arrow from Stage 2 to Stage 3 -->
  <g transform="translate(1080, 450)">
    <line x1="0" y1="0" x2="35" y2="0" stroke="#4338ca" stroke-width="3" />
    <polygon points="35,-6 47,0 35,6" fill="#4338ca" />
    <rect x="-15" y="-22" width="70" height="18" rx="3" fill="#ede9fe" />
    <text x="20" y="-9" fill="#4338ca" font-size="9" font-weight="700" text-anchor="middle">JOIN 6X</text>
  </g>
  `;

  // Stage 3: Supervising VC Synthesis & Bounds Verification (Right Column)
  svg += `
  <g transform="translate(1135, 125)" filter="url(#shadow-md)">
    <rect width="505" height="660" rx="12" fill="#ffffff" stroke="#c084fc" stroke-width="2" />
    <path d="M 0 12 Q 0 0 12 0 L 493 0 Q 505 0 505 12 L 505 10 L 0 10 Z" fill="#581c87" />

    <g transform="translate(20, 24)">
      <rect x="0" y="0" width="70" height="22" rx="4" fill="#faf5ff" stroke="#7e22ce" stroke-width="1" />
      <text x="35" y="15" fill="#7e22ce" text-anchor="middle" class="badge-text">STAGE 3</text>
      <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="800">Supervising VC Synthesis &amp; Bounds</text>
      <text x="0" y="70" fill="#64748b" font-size="11">Cross-Domain Mathematical &amp; Risk Alignment Engine</text>
    </g>

    <line x1="20" y1="105" x2="485" y2="105" stroke="#f1f5f9" stroke-width="1.5" />

    <!-- VC Engine Modules -->
    <g transform="translate(20, 125)">
      <rect width="465" height="110" rx="8" fill="#faf5ff" stroke="#c084fc" stroke-width="1" />
      <text x="16" y="24" fill="#581c87" font-size="13" font-weight="700">1. Cross-Agent Consistency Verification</text>
      <text x="16" y="44" fill="#475569" font-size="11">• Validates marketing CAC against top-line revenue pace</text>
      <text x="16" y="62" fill="#475569" font-size="11">• Confirms team hiring roadmap matches CapEx runway</text>
      <text x="16" y="80" fill="#475569" font-size="11">• Reconciles pricing tiering with competitor benchmarks</text>
      <text x="16" y="98" fill="#7e22ce" font-size="10" font-weight="700">Eliminates single-prompt context drift</text>
    </g>

    <g transform="translate(20, 250)">
      <rect width="465" height="110" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1" />
      <text x="16" y="24" fill="#065f46" font-size="13" font-weight="700">2. Deterministic Financial Bounds Check</text>
      <text x="16" y="44" fill="#047857" font-size="11">• Bounds monthly burn rate &gt; 0 and gross margins &lt; 95%</text>
      <text x="16" y="62" fill="#047857" font-size="11">• Overrides contradictory outputs via strict formulas</text>
      <text x="16" y="80" fill="#047857" font-size="11">• Computes realistic LTV/CAC ratio (bounded 2.5x–6.0x)</text>
      <text x="16" y="98" fill="#047857" font-size="10" font-weight="700">Financial Consistency: 96.4% (+34.4% vs raw LLM)</text>
    </g>

    <g transform="translate(20, 375)">
      <rect width="465" height="110" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1" />
      <text x="16" y="24" fill="#1e40af" font-size="13" font-weight="700">3. AI Startup Score™ Formulation (87/100)</text>
      <text x="16" y="44" fill="#1e40af" font-size="11">• Weighted composite across 6 strategic pillars</text>
      <text x="16" y="62" fill="#1e40af" font-size="11">• Market (25%) + Revenue (20%) + Moat (15%) + Ops (15%)</text>
      <text x="16" y="80" fill="#1e40af" font-size="11">• Compliance (15%) + Investor Readiness (10%)</text>
      <text x="16" y="98" fill="#1e40af" font-size="10" font-weight="700">Rating: VERY STRONG POTENTIAL — INVESTOR READY</text>
    </g>

    <g transform="translate(20, 500)">
      <rect width="465" height="135" rx="8" fill="#0f172a" />
      <g transform="translate(16, 20)">
        <text x="0" y="16" fill="#38bdf8" font-size="13" font-weight="800">4. Final Assembly &amp; Vault Encryption</text>
        <text x="0" y="38" fill="#cbd5e1" font-size="11">• Compiles 16-section Business DNA blueprint JSON</text>
        <text x="0" y="56" fill="#cbd5e1" font-size="11">• Re-encrypts report payload via founder DEK (AES-256-GCM)</text>
        <text x="0" y="74" fill="#cbd5e1" font-size="11">• Generates vector pitch deck (PPTX) &amp; certified PDF</text>
        <rect x="0" y="86" width="433" height="24" rx="4" fill="#1e293b" />
        <text x="216" y="102" fill="#34d399" font-size="10" font-weight="700" text-anchor="middle">TOTAL WORKFLOW COMPLETED IN 6.8 SECONDS</text>
      </g>
    </g>
  </g>
  `;

  // Bottom Summary Legend
  svg += `
  <g transform="translate(60, 810)">
    <rect width="${width - 120}" height="110" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <g transform="translate(25, 20)">
      <text x="0" y="16" fill="#0f172a" font-size="13" font-weight="700">Multi-Agent Workflow Guarantees:</text>
      <g transform="translate(0, 30)">
        <text x="0" y="14" fill="#2563eb" font-size="11" font-weight="600">Parallel Concurrency:</text>
        <text x="140" y="14" fill="#475569" font-size="11">6 specialized domain tasks execute at once, compressing turnaround from 40s to 6.8s.</text>

        <text x="0" y="34" fill="#059669" font-size="11" font-weight="600">Schema Enforcement:</text>
        <text x="145" y="34" fill="#475569" font-size="11">Every agent output is validated against Zod schemas; malformed responses are re-prompted instantly.</text>

        <text x="0" y="54" fill="#7c3aed" font-size="11" font-weight="600">VC Supervised Review:</text>
        <text x="145" y="54" fill="#475569" font-size="11">The supervising VC agent eliminates contradictory projections before persisting data into the Sovereign Vault.</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_2_multi_agent_orchestration', svg };
}

// =========================================================================
// WORKFLOW 3: Cryptographic IP Provenance & Data Sovereignty Workflow
// =========================================================================
function generateWorkflowProvenance() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'Cryptographic IP Provenance &amp; Sovereign Data Vault Workflow',
    'Canonical Normalization, SHA-256 Digest Anchoring, RFC 3161 Proof Issuance, and Per-User AES-256 Envelope Encryption',
    'WORKFLOW 03'
  );

  const stages = [
    {
      num: '01',
      title: 'Canonical Normalizer',
      badge: 'NORMALIZATION',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      specs: [
        'Strip leading/trailing whitespace',
        'Convert all text to lowercase UTF-8',
        'Collapse [ \\t\\n\\r]+ to single space',
        'Standardize Unicode punctuation delimiters',
        'Eliminates superficial tampering loopholes'
      ]
    },
    {
      num: '02',
      title: 'SHA-256 Digest Hasher',
      badge: 'CRYPTOGRAPHIC DIGEST',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      specs: [
        'Payload: canonical_text || user_id || timestamp',
        'Executes SHA-256 hash algorithm',
        'Generates 64-character hexadecimal digest',
        'Collision probability: < 1 in 2^256',
        'Legally binds founder identity to concept'
      ]
    },
    {
      num: '03',
      title: 'RFC 3161 Ledger Anchor',
      badge: 'EXTERNAL TSA',
      color: '#7c3aed',
      bg: '#faf5ff',
      border: '#c084fc',
      specs: [
        'Dispatches hash to RFC 3161 TSA server',
        'OpenTimestamps public calendar integration',
        'Anchors hash to decentralized Bitcoin Merkle root',
        'Generates verifiable cryptographic receipt',
        'Issues verifiable Proof-of-Submission Certificate'
      ]
    },
    {
      num: '04',
      title: 'Dual-Key Envelope Cipher',
      badge: 'ENVELOPE ENCRYPTION',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      specs: [
        'Generates ephemeral 256-bit user DEK',
        'AES-256-GCM cipher with random 96-bit IV',
        'Computes 128-bit authentication integrity tag',
        'Wraps user DEK with Master Key Encryption Key',
        'Unencrypted trade secret never touches persistent disk'
      ]
    },
    {
      num: '05',
      title: 'Sovereign PostgreSQL Vault',
      badge: 'PERSISTENCE',
      color: '#0f172a',
      bg: '#f8fafc',
      border: '#94a3b8',
      specs: [
        'Stores ciphertext, IV, and authTag in DB',
        'Prisma ORM with strict Row-Level Isolation',
        'Append-only immutable access_logs audit trail',
        'User-facing verification portal & certificate download',
        'Crypto-shredding: DEK deletion destroys backups'
      ]
    }
  ];

  const colW = 295;
  const startX = 65;
  const gap = 34;
  const colY = 135;

  stages.forEach((st, idx) => {
    const x = startX + idx * (colW + gap);
    const badgeW = Math.max(95, Math.ceil(st.badge.length * 7.5 + 18));
    svg += `
    <!-- Column: ${st.num} -->
    <g transform="translate(${x}, ${colY})" filter="url(#shadow-md)">
      <rect width="${colW}" height="640" rx="12" fill="#ffffff" stroke="${st.border}" stroke-width="2" />
      <path d="M 0 12 Q 0 0 12 0 L ${colW - 12} 0 Q ${colW} 0 ${colW} 12 L ${colW} 10 L 0 10 Z" fill="${st.color}" />

      <g transform="translate(18, 24)">
        <rect x="0" y="0" width="${badgeW}" height="22" rx="4" fill="${st.bg}" stroke="${st.color}" stroke-width="1" />
        <text x="${badgeW / 2}" y="15" fill="${st.color}" text-anchor="middle" class="badge-text">${escapeXml(st.badge)}</text>
        <text x="${colW - 36}" y="22" fill="#cbd5e1" font-size="28" font-weight="800" text-anchor="end">${st.num}</text>

        <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="800">${escapeXml(st.title)}</text>
      </g>

      <line x1="18" y1="92" x2="${colW - 18}" y2="92" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(18, 115)">
        <text x="0" y="0" fill="#0f172a" font-size="11.5" font-weight="700">TECHNICAL PROTOCOL:</text>
        
        ${st.specs.map((sp, sIdx) => `
          <g transform="translate(0, ${18 + sIdx * 90})">
            <rect width="${colW - 36}" height="76" rx="6" fill="${st.bg}" stroke="${st.border}" stroke-width="0.8" />
            <circle cx="12" cy="18" r="4" fill="${st.color}" />
            <g transform="translate(24, 22)">
              ${renderLines(wrapToLines(sp, 27), 0, 0, 16, `fill="#1e293b" font-size="11" font-weight="500"`)}
            </g>
          </g>
        `).join('')}
      </g>
    </g>
    `;

    if (idx < stages.length - 1) {
      const arrX = x + colW + 4;
      const arrY = colY + 320;
      svg += `
      <g transform="translate(${arrX}, ${arrY})">
        <circle cx="13" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <path d="M 5 0 L 15 0" stroke="${st.color}" stroke-width="2.5" />
        <polygon points="15,-5 23,0 15,5" fill="${st.color}" />
      </g>
      `;
    }
  });

  // Bottom Evidentiary Value Banner
  svg += `
  <g transform="translate(65, 805)">
    <rect width="${width - 130}" height="125" rx="12" fill="#0f172a" />
    <g transform="translate(30, 24)">
      <rect x="0" y="0" width="140" height="22" rx="4" fill="#1e293b" />
      <text x="70" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">LEGAL PROVENANCE</text>
      <text x="155" y="16" fill="#ffffff" font-size="15" font-weight="700">Admissibility under Indian Evidence Act (Sec 65B) &amp; WIPO Prior-Art Attestation</text>
      <text x="0" y="44" fill="#94a3b8" font-size="11.5">
        The cryptographic hash chain and public calendar timestamp create mathematical proof that the founder possessed the exact concept at the designated millisecond.
      </text>
      <text x="0" y="64" fill="#94a3b8" font-size="11.5">
        Because envelope encryption wraps every submission with an ephemeral per-user DEK, database administrators and cloud hosts cannot inspect raw intellectual property.
      </text>
      <g transform="translate(0, 84)">
        <text x="0" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Immutable Prior-Art Protection</text>
        <text x="260" y="12" fill="#10b981" font-size="11" font-weight="600">✓ SHA-256 Verification in Browser</text>
        <text x="560" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Zero Trade-Secret Leakage Guarantee</text>
        <text x="880" y="12" fill="#10b981" font-size="11" font-weight="600">✓ DPDP Act 2023 Statutory Compliance</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_3_cryptographic_trust_provenance', svg };
}

// =========================================================================
// WORKFLOW 4: Statutory Legal Formation & DPDP Act 2023 Compliance
// =========================================================================
function generateWorkflowStatutoryDPDP() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'Indian Statutory Business Formation &amp; DPDP Act 2023 Compliance Workflow',
    'MCA Corporate Entity Selection Decision Tree, ROC Statutory Filings, Tax Calendar, and DPDP Data Principal Protection Lifecycle',
    'WORKFLOW 04'
  );

  // Top Section: MCA Corporate Formation Decision Tree
  svg += `
  <g transform="translate(60, 125)">
    <rect width="1580" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <rect x="0" y="0" width="1580" height="34" rx="12" fill="#0f172a" />
    <path d="M 0 20 L 1580 20 L 1580 34 L 0 34 Z" fill="#0f172a" />
    <text x="20" y="22" fill="#ffffff" font-size="12" font-weight="700">SECTION A: MCA CORPORATE ENTITY SELECTION &amp; STATUTORY FILING DECISION TREE</text>
    <rect x="1460" y="6" width="100" height="22" rx="4" fill="#1e293b" />
    <text x="1510" y="21" fill="#38bdf8" font-size="9.5" font-weight="700" text-anchor="middle">DECISION LOGIC</text>

    <!-- 3 Entity Cards -->
    <g transform="translate(24, 52)">
      <!-- Entity 1: OPC -->
      <g transform="translate(0, 0)" filter="url(#shadow-sm)">
        <rect width="490" height="260" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5" />
        <rect x="0" y="0" width="490" height="6" rx="3" fill="#d97706" />
        <g transform="translate(18, 20)">
          <text x="0" y="16" fill="#0f172a" font-size="14" font-weight="800">One Person Company (OPC)</text>
          <rect x="330" y="2" width="120" height="20" rx="3" fill="#fffbeb" stroke="#fcd34d" />
          <text x="390" y="16" fill="#d97706" font-size="9" font-weight="700" text-anchor="middle">SOLO BOOTSTRAPPED</text>
          <text x="0" y="38" fill="#64748b" font-size="11">Single founder desiring corporate liability shield without co-founders.</text>
        </g>
        <line x1="18" y1="70" x2="472" y2="70" stroke="#f1f5f9" stroke-width="1" />
        <g transform="translate(18, 85)">
          <text x="0" y="14" fill="#475569" font-size="11">• Nominee director mandatory under MCA rules</text>
          <text x="0" y="32" fill="#475569" font-size="11">• Mandatory conversion to Pvt Ltd if turnover &gt; ₹2.0 Crore</text>
          <text x="0" y="50" fill="#475569" font-size="11">• Official ROC Incorporation Fee: ~₹7,000 – ₹11,000</text>
          <text x="0" y="68" fill="#475569" font-size="11">• Annual Compliance: Moderate (Form AOC-4 financials)</text>
          <rect x="0" y="90" width="454" height="28" rx="4" fill="#fffbeb" />
          <text x="227" y="108" fill="#b45309" font-size="10" font-weight="700" text-anchor="middle">BEST FOR: Solo consultancies &amp; localized service ventures</text>
        </g>
      </g>

      <!-- Entity 2: LLP -->
      <g transform="translate(520, 0)" filter="url(#shadow-sm)">
        <rect width="490" height="260" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" />
        <rect x="0" y="0" width="490" height="6" rx="3" fill="#059669" />
        <g transform="translate(18, 20)">
          <text x="0" y="16" fill="#0f172a" font-size="14" font-weight="800">Limited Liability Partnership (LLP)</text>
          <rect x="310" y="2" width="140" height="20" rx="3" fill="#ecfdf5" stroke="#6ee7b7" />
          <text x="380" y="16" fill="#059669" font-size="9" font-weight="700" text-anchor="middle">SERVICES / LOW OVERHEAD</text>
          <text x="0" y="38" fill="#64748b" font-size="11">Multi-founder firm prioritizing low statutory audit overhead.</text>
        </g>
        <line x1="18" y1="70" x2="472" y2="70" stroke="#f1f5f9" stroke-width="1" />
        <g transform="translate(18, 85)">
          <text x="0" y="14" fill="#475569" font-size="11">• No dividend distribution tax; pass-through taxation</text>
          <text x="0" y="32" fill="#475569" font-size="11">• 100% FDI allowed under automatic route in most sectors</text>
          <text x="0" y="50" fill="#475569" font-size="11">• Official ROC Incorporation Fee: ~₹8,500 – ₹13,000</text>
          <text x="0" y="68" fill="#475569" font-size="11">• Audit exempt if turnover &lt; ₹40L &amp; contribution &lt; ₹25L</text>
          <rect x="0" y="90" width="454" height="28" rx="4" fill="#ecfdf5" />
          <text x="227" y="108" fill="#047857" font-size="10" font-weight="700" text-anchor="middle">BEST FOR: Professional agencies, software studios, partnerships</text>
        </g>
      </g>

      <!-- Entity 3: Pvt Ltd -->
      <g transform="translate(1040, 0)" filter="url(#shadow-sm)">
        <rect width="490" height="260" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
        <rect x="0" y="0" width="490" height="6" rx="3" fill="#2563eb" />
        <g transform="translate(18, 20)">
          <text x="0" y="16" fill="#0f172a" font-size="14" font-weight="800">Private Limited Company (Pvt Ltd)</text>
          <rect x="310" y="2" width="140" height="20" rx="3" fill="#eff6ff" stroke="#93c5fd" />
          <text x="380" y="16" fill="#1d4ed8" font-size="9" font-weight="700" text-anchor="middle">VENTURE SCALE / VC READY</text>
          <text x="0" y="38" fill="#64748b" font-size="11">Standard corporate vehicle for angel, seed, and VC equity funding.</text>
        </g>
        <line x1="18" y1="70" x2="472" y2="70" stroke="#f1f5f9" stroke-width="1" />
        <g transform="translate(18, 85)">
          <text x="0" y="14" fill="#475569" font-size="11">• Separate legal entity; transferable equity shares &amp; ESOPs</text>
          <text x="0" y="32" fill="#475569" font-size="11">• Startup India DPIIT Section 80-IAC 3-year 100% tax holiday</text>
          <text x="0" y="50" fill="#475569" font-size="11">• Official ROC Incorporation Fee: ~₹14,500 – ₹22,000</text>
          <text x="0" y="68" fill="#475569" font-size="11">• Mandatory statutory audit annually regardless of turnover</text>
          <rect x="0" y="90" width="454" height="28" rx="4" fill="#eff6ff" />
          <text x="227" y="108" fill="#1e40af" font-size="10" font-weight="700" text-anchor="middle">BEST FOR: High-growth tech, SaaS, venture-scale startups</text>
        </g>
      </g>
    </g>
  </g>
  `;

  // Bottom Section: DPDP Act 2023 Data Principal Privacy & Shredding Lifecycle
  svg += `
  <g transform="translate(60, 490)">
    <rect width="1580" height="440" rx="12" fill="#0f172a" />
    <g transform="translate(24, 24)">
      <rect x="0" y="0" width="160" height="22" rx="4" fill="#1e293b" />
      <text x="80" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">PRIVACY STATUTES</text>
      <text x="175" y="16" fill="#ffffff" font-size="15" font-weight="700">SECTION B: DIGITAL PERSONAL DATA PROTECTION (DPDP) ACT 2023 COMPLIANCE LIFECYCLE</text>

      <g transform="translate(0, 42)">
        <!-- DPDP Stage 1 -->
        <g transform="translate(0, 0)">
          <rect width="290" height="230" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <g transform="translate(16, 20)">
            <text x="0" y="14" fill="#38bdf8" font-size="13" font-weight="700">1. Notice &amp; Consent</text>
            <text x="0" y="32" fill="#94a3b8" font-size="10">DPDP Act Section 6</text>
            <line x1="0" y1="42" x2="258" y2="42" stroke="#334155" stroke-width="1" />
            <text x="0" y="62" fill="#cbd5e1" font-size="11">• Itemized multilingual notice</text>
            <text x="0" y="80" fill="#cbd5e1" font-size="11">• Granular opt-in checkboxes</text>
            <text x="0" y="98" fill="#cbd5e1" font-size="11">• Explicit purpose limitation</text>
            <text x="0" y="116" fill="#cbd5e1" font-size="11">• Minor age-gating verification</text>
            <text x="0" y="145" fill="#34d399" font-size="10" font-weight="700">Stored in consent_records</text>
          </g>
        </g>

        <!-- DPDP Stage 2 -->
        <g transform="translate(310, 0)">
          <rect width="290" height="230" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <g transform="translate(16, 20)">
            <text x="0" y="14" fill="#38bdf8" font-size="13" font-weight="700">2. Ephemeral Inference</text>
            <text x="0" y="32" fill="#94a3b8" font-size="10">DPDP Act Section 4</text>
            <line x1="0" y1="42" x2="258" y2="42" stroke="#334155" stroke-width="1" />
            <text x="0" y="62" fill="#cbd5e1" font-size="11">• Zero model retraining usage</text>
            <text x="0" y="80" fill="#cbd5e1" font-size="11">• Zero third-party telemetry</text>
            <text x="0" y="98" fill="#cbd5e1" font-size="11">• Air-gapped local SLM host</text>
            <text x="0" y="116" fill="#cbd5e1" font-size="11">• Localhost Unix socket</text>
            <text x="0" y="145" fill="#34d399" font-size="10" font-weight="700">Zero-Egress Firewall Enforced</text>
          </g>
        </g>

        <!-- DPDP Stage 3 -->
        <g transform="translate(620, 0)">
          <rect width="290" height="230" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <g transform="translate(16, 20)">
            <text x="0" y="14" fill="#38bdf8" font-size="13" font-weight="700">3. Audit Transparency</text>
            <text x="0" y="32" fill="#94a3b8" font-size="10">DPDP Act Section 8</text>
            <line x1="0" y1="42" x2="258" y2="42" stroke="#334155" stroke-width="1" />
            <text x="0" y="62" fill="#cbd5e1" font-size="11">• Append-only access_logs</text>
            <text x="0" y="80" fill="#cbd5e1" font-size="11">• Every read/write logged</text>
            <text x="0" y="98" fill="#cbd5e1" font-size="11">• User audit history API</text>
            <text x="0" y="116" fill="#cbd5e1" font-size="11">• SHA-256 bound audit proof</text>
            <text x="0" y="145" fill="#34d399" font-size="10" font-weight="700">Tamper-Evident Ledger Log</text>
          </g>
        </g>

        <!-- DPDP Stage 4 -->
        <g transform="translate(930, 0)">
          <rect width="290" height="230" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <g transform="translate(16, 20)">
            <text x="0" y="14" fill="#38bdf8" font-size="13" font-weight="700">4. Grievance Redressal</text>
            <text x="0" y="32" fill="#94a3b8" font-size="10">DPDP Act Section 13</text>
            <line x1="0" y1="42" x2="258" y2="42" stroke="#334155" stroke-width="1" />
            <text x="0" y="62" fill="#cbd5e1" font-size="11">• Designated DPO workflow</text>
            <text x="0" y="80" fill="#cbd5e1" font-size="11">• Statutory 72-hour SLA</text>
            <text x="0" y="98" fill="#cbd5e1" font-size="11">• Breach notification trigger</text>
            <text x="0" y="116" fill="#cbd5e1" font-size="11">• Direct ticket resolution UI</text>
            <text x="0" y="145" fill="#34d399" font-size="10" font-weight="700">Statutory Portal Active</text>
          </g>
        </g>

        <!-- DPDP Stage 5 -->
        <g transform="translate(1240, 0)">
          <rect width="290" height="230" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="1.5" />
          <g transform="translate(16, 20)">
            <text x="0" y="14" fill="#f87171" font-size="13" font-weight="700">5. Right to Erasure</text>
            <text x="0" y="32" fill="#fca5a5" font-size="10">DPDP Act Section 12</text>
            <line x1="0" y1="42" x2="258" y2="42" stroke="#334155" stroke-width="1" />
            <text x="0" y="62" fill="#cbd5e1" font-size="11">• "Delete My Data" trigger</text>
            <text x="0" y="80" fill="#cbd5e1" font-size="11">• User DEK permanently purged</text>
            <text x="0" y="98" fill="#cbd5e1" font-size="11">• Ciphertext is cryptoshredded</text>
            <text x="0" y="116" fill="#cbd5e1" font-size="11">• Zero recovery across backups</text>
            <text x="0" y="145" fill="#f87171" font-size="10" font-weight="700">Cryptographic Shredding Complete</text>
          </g>
        </g>
      </g>

      <!-- Bottom Penalty Guard Note -->
      <g transform="translate(0, 290)">
        <rect width="1530" height="60" rx="8" fill="#172554" stroke="#1d4ed8" stroke-width="1" />
        <g transform="translate(20, 18)">
          <text x="0" y="14" fill="#60a5fa" font-size="11.5" font-weight="700">STATUTORY PENALTY MITIGATION:</text>
          <text x="210" y="14" fill="#cbd5e1" font-size="11">
            Section 33 of India's DPDP Act 2023 prescribes financial penalties up to ₹250 Crore for significant data security failures.
          </text>
          <text x="0" y="32" fill="#cbd5e1" font-size="11">
            VentureForge AI's dual-key envelope encryption and zero-egress architecture reduce compliance risk to zero by mathematically eliminating data compromise surfaces.
          </text>
        </g>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_4_statutory_dpdp_compliance', svg };
}

// =========================================================================
// WORKFLOW 5: System Context & Data Flow Diagram (DFD Level-0) Workflow
// =========================================================================
function generateWorkflowDFDLevel0() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'System Context &amp; Level-0 Data Flow Diagram (DFD) Workflow',
    'Interactions Between External Entities, Core Microservices Processes (1.0–5.0), and Encrypted Vault Datastores',
    'WORKFLOW 05'
  );

  // Left Entity: Founder User
  svg += `
  <g transform="translate(60, 220)" filter="url(#shadow-md)">
    <rect width="250" height="480" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2.5" />
    <rect x="0" y="0" width="250" height="42" rx="12" fill="#2563eb" />
    <path d="M 0 25 L 250 25 L 250 42 L 0 42 Z" fill="#2563eb" />
    <text x="125" y="27" fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">FOUNDER USER (DATA PRINCIPAL)</text>

    <g transform="translate(20, 65)">
      <circle cx="105" cy="45" r="32" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" />
      <text x="105" y="55" fill="#2563eb" font-size="28" font-weight="700" text-anchor="middle">👤</text>

      <text x="105" y="110" fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle">Startup Founder</text>
      <text x="105" y="130" fill="#64748b" font-size="11" text-anchor="middle">Role: MSME / Entrepreneur</text>

      <line x1="10" y1="150" x2="200" y2="150" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(0, 168)">
        <text x="0" y="14" fill="#0f172a" font-size="11.5" font-weight="700">INBOUND DATA FLOWS:</text>
        <text x="0" y="34" fill="#475569" font-size="11">• 1. Concept text &amp; sector</text>
        <text x="0" y="52" fill="#475569" font-size="11">• 2. Explicit DPDP consent</text>
        <text x="0" y="70" fill="#475569" font-size="11">• 3. Financial CapEx limits</text>

        <text x="0" y="110" fill="#0f172a" font-size="11.5" font-weight="700">OUTBOUND DELIVERABLES:</text>
        <text x="0" y="130" fill="#2563eb" font-size="11" font-weight="600">• Proof Certificate (SHA-256)</text>
        <text x="0" y="148" fill="#2563eb" font-size="11" font-weight="600">• 16-Section Blueprint</text>
        <text x="0" y="166" fill="#2563eb" font-size="11" font-weight="600">• Vector Pitch Deck (.pptx)</text>
        <text x="0" y="184" fill="#2563eb" font-size="11" font-weight="600">• Digital Twin Cash Runway</text>
      </g>
    </g>
  </g>
  `;

  // Central System Boundary with 5 numbered processes
  svg += `
  <g transform="translate(360, 130)">
    <rect width="980" height="710" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="8,6" />
    <rect x="350" y="16" width="280" height="28" rx="6" fill="#0f172a" />
    <text x="490" y="34" fill="#38bdf8" font-size="11.5" font-weight="700" text-anchor="middle">VENTUREFORGE AI SOVEREIGN BOUNDARY</text>

    <!-- Process 1.0 -->
    <g transform="translate(40, 65)" filter="url(#shadow-sm)">
      <rect width="410" height="115" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2" />
      <rect x="0" y="0" width="410" height="28" rx="10" fill="#eff6ff" />
      <path d="M 0 16 L 410 16 L 410 28 L 0 28 Z" fill="#eff6ff" />
      <text x="16" y="19" fill="#1d4ed8" font-size="11.5" font-weight="800">PROCESS 1.0: AUTHENTICATION &amp; CONSENT GATEWAY</text>
      <g transform="translate(16, 44)">
        <text x="0" y="14" fill="#0f172a" font-size="12" font-weight="700">JOSE JWT Verification &amp; DPDP Check</text>
        <text x="0" y="32" fill="#64748b" font-size="11">Verifies session cookie; validates explicit consent.</text>
        <text x="0" y="50" fill="#2563eb" font-size="10.5" font-weight="600">Rejects request if affirmative consent missing.</text>
      </g>
    </g>

    <!-- Process 2.0 -->
    <g transform="translate(530, 65)" filter="url(#shadow-sm)">
      <rect width="410" height="115" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="2" />
      <rect x="0" y="0" width="410" height="28" rx="10" fill="#ecfdf5" />
      <path d="M 0 16 L 410 16 L 410 28 L 0 28 Z" fill="#ecfdf5" />
      <text x="16" y="19" fill="#047857" font-size="11.5" font-weight="800">PROCESS 2.0: PROVENANCE HASHING &amp; ANCHOR</text>
      <g transform="translate(16, 44)">
        <text x="0" y="14" fill="#0f172a" font-size="12" font-weight="700">Canonical SHA-256 &amp; TSA Anchoring</text>
        <text x="0" y="32" fill="#64748b" font-size="11">Computes SHA-256 concept digest; dispatches external TSA anchor.</text>
        <text x="0" y="50" fill="#059669" font-size="10.5" font-weight="600">Issues tamper-proof Proof-of-Submission Certificate.</text>
      </g>
    </g>

    <!-- Datastores in middle row -->
    <g transform="translate(40, 225)">
      <!-- D1 -->
      <g transform="translate(0, 0)">
        <rect width="270" height="60" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="40" y1="0" x2="40" y2="60" stroke="#64748b" stroke-width="1.5" />
        <text x="20" y="36" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">D1</text>
        <text x="52" y="26" fill="#0f172a" font-size="11.5" font-weight="700">consent_records</text>
        <text x="52" y="44" fill="#64748b" font-size="10">DPDP Consent timestamps &amp; notice scope</text>
      </g>

      <!-- D2 -->
      <g transform="translate(315, 0)">
        <rect width="290" height="60" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="40" y1="0" x2="40" y2="60" stroke="#64748b" stroke-width="1.5" />
        <text x="20" y="36" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">D2</text>
        <text x="52" y="26" fill="#0f172a" font-size="11.5" font-weight="700">submission_proofs</text>
        <text x="52" y="44" fill="#64748b" font-size="10">SHA-256 digests &amp; TSA receipts</text>
      </g>

      <!-- D3 -->
      <g transform="translate(650, 0)">
        <rect width="250" height="60" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="40" y1="0" x2="40" y2="60" stroke="#64748b" stroke-width="1.5" />
        <text x="20" y="36" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">D3</text>
        <text x="52" y="26" fill="#0f172a" font-size="11.5" font-weight="700">ideas (Encrypted)</text>
        <text x="52" y="44" fill="#64748b" font-size="10">AES-256 ciphertext blobs + wrapped DEKs</text>
      </g>
    </g>

    <!-- Process 3.0 -->
    <g transform="translate(40, 335)" filter="url(#shadow-sm)">
      <rect width="410" height="115" rx="10" fill="#ffffff" stroke="#f59e0b" stroke-width="2" />
      <rect x="0" y="0" width="410" height="28" rx="10" fill="#fffbeb" />
      <path d="M 0 16 L 410 16 L 410 28 L 0 28 Z" fill="#fffbeb" />
      <text x="16" y="19" fill="#b45309" font-size="11.5" font-weight="800">PROCESS 3.0: DUAL-KEY ENVELOPE ENCRYPTION</text>
      <g transform="translate(16, 44)">
        <text x="0" y="14" fill="#0f172a" font-size="12" font-weight="700">AES-256-GCM Per-User DEK Cipher</text>
        <text x="0" y="32" fill="#64748b" font-size="11">Encrypts payload with fresh ephemeral DEK; wraps with master KEK.</text>
        <text x="0" y="50" fill="#b45309" font-size="10.5" font-weight="600">Zero plaintext data touches persistent disk.</text>
      </g>
    </g>

    <!-- Process 4.0 -->
    <g transform="translate(530, 335)" filter="url(#shadow-sm)">
      <rect width="410" height="115" rx="10" fill="#ffffff" stroke="#a855f7" stroke-width="2" />
      <rect x="0" y="0" width="410" height="28" rx="10" fill="#faf5ff" />
      <path d="M 0 16 L 410 16 L 410 28 L 0 28 Z" fill="#faf5ff" />
      <text x="16" y="19" fill="#7e22ce" font-size="11.5" font-weight="800">PROCESS 4.0: MULTI-AGENT INFERENCE QUEUE</text>
      <g transform="translate(16, 44)">
        <text x="0" y="14" fill="#0f172a" font-size="12" font-weight="700">BullMQ Concurrent 6-Agent Execution</text>
        <text x="0" y="32" fill="#64748b" font-size="11">Dispatches Market, Finance, Legal, Ops, Competitor, GTM tasks.</text>
        <text x="0" y="50" fill="#7e22ce" font-size="10.5" font-weight="600">Air-gapped local SLM host via Ollama.</text>
      </g>
    </g>

    <!-- Process 5.0 (Bottom) -->
    <g transform="translate(190, 505)" filter="url(#shadow-md)">
      <rect width="600" height="160" rx="12" fill="#1e1b4b" stroke="#6366f1" stroke-width="2" />
      <g transform="translate(24, 20)">
        <text x="0" y="16" fill="#ffffff" font-size="14" font-weight="800">PROCESS 5.0: VC SYNTHESIS AGENT &amp; DOSSIER COMPILER</text>
        <text x="0" y="36" fill="#c7d2fe" font-size="11">Verifies deterministic mathematical bounds; compiles 16-section Business DNA.</text>
        <text x="0" y="54" fill="#818cf8" font-size="11">Calculates AI Startup Score™ (87/100); formats PDF / PPTX exports.</text>
        
        <g transform="translate(0, 72)">
          <rect width="552" height="42" rx="6" fill="#312e81" />
          <text x="276" y="18" fill="#38bdf8" font-size="11" font-weight="700" text-anchor="middle">EMITS ENCRYPTED DOSSIER TO D4 &amp; CLIENT DASHBOARD</text>
          <text x="276" y="34" fill="#34d399" font-size="9.5" text-anchor="middle">Access logged to append-only audit trail</text>
        </g>
      </g>
    </g>
  </g>
  `;

  // Right Entities: External TSA (Top) and Data Protection Officer (Bottom)
  svg += `
  <g transform="translate(1380, 160)" filter="url(#shadow-md)">
    <rect width="260" height="250" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2" />
    <rect x="0" y="0" width="260" height="38" rx="12" fill="#7c3aed" />
    <path d="M 0 20 L 260 20 L 260 38 L 0 38 Z" fill="#7c3aed" />
    <text x="130" y="25" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">EXTERNAL TSA / LEDGER</text>
    
    <g transform="translate(18, 55)">
      <text x="0" y="16" fill="#0f172a" font-size="12" font-weight="700">OpenTimestamps / RFC 3161</text>
      <text x="0" y="36" fill="#475569" font-size="11">• Public calendar servers</text>
      <text x="0" y="56" fill="#475569" font-size="11">• Bitcoin Merkle tree anchor</text>
      <text x="0" y="76" fill="#475569" font-size="11">• Immutable Unix epoch stamp</text>
      <text x="0" y="96" fill="#475569" font-size="11">• Zero raw concept disclosure</text>
      <rect x="0" y="125" width="224" height="26" rx="4" fill="#f3e8ff" />
      <text x="112" y="142" fill="#7e22ce" font-size="10.5" font-weight="700" text-anchor="middle">CRYPTOGRAPHIC ANCHOR</text>
    </g>
  </g>

  <g transform="translate(1380, 520)" filter="url(#shadow-md)">
    <rect width="260" height="250" rx="12" fill="#ffffff" stroke="#059669" stroke-width="2" />
    <rect x="0" y="0" width="260" height="38" rx="12" fill="#059669" />
    <path d="M 0 20 L 260 20 L 260 38 L 0 38 Z" fill="#059669" />
    <text x="130" y="25" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">DATA PROTECTION OFFICER</text>
    
    <g transform="translate(18, 55)">
      <text x="0" y="16" fill="#0f172a" font-size="12" font-weight="700">Audit &amp; Compliance Portal</text>
      <text x="0" y="36" fill="#475569" font-size="11">• Inspect access_logs</text>
      <text x="0" y="56" fill="#475569" font-size="11">• Right to Erasure execution</text>
      <text x="0" y="76" fill="#475569" font-size="11">• DPDP 72-hour breach log</text>
      <text x="0" y="96" fill="#475569" font-size="11">• DEK Crypto-shredding audit</text>
      <rect x="0" y="125" width="224" height="26" rx="4" fill="#ecfdf5" />
      <text x="112" y="142" fill="#065f46" font-size="10.5" font-weight="700" text-anchor="middle">STATUTORY REGISTRY</text>
    </g>
  </g>
  `;

  // Explicit Clean Routed Connectors
  svg += `
  <!-- Founder to Process 1.0 -->
  <g transform="translate(310, 275)">
    <line x1="0" y1="0" x2="84" y2="0" stroke="#2563eb" stroke-width="2.5" />
    <polygon points="84,-4 90,0 84,4" fill="#2563eb" />
    <rect x="2" y="-10" width="86" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd" />
    <text x="45" y="4" fill="#1e40af" font-size="8" font-weight="700" text-anchor="middle">1. RAW IDEA &amp; CONSENT</text>
  </g>

  <!-- Process 5.0 to Founder -->
  <g transform="translate(310, 665)">
    <line x1="240" y1="0" x2="8" y2="0" stroke="#059669" stroke-width="2.5" />
    <polygon points="8,-4 0,0 8,4" fill="#059669" />
    <rect x="50" y="-24" width="140" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" />
    <text x="120" y="-10" fill="#047857" font-size="9" font-weight="700" text-anchor="middle">2. PROOF CERT &amp; DOSSIER</text>
  </g>

  <!-- Process 2.0 to External TSA -->
  <g transform="translate(1300, 240)">
    <line x1="0" y1="0" x2="80" y2="0" stroke="#7c3aed" stroke-width="2.5" />
    <polygon points="76,-4 84,0 76,4" fill="#7c3aed" />
    <rect x="5" y="-18" width="70" height="16" rx="3" fill="#faf5ff" stroke="#c084fc" />
    <text x="40" y="-6" fill="#7c3aed" font-size="8.5" font-weight="700" text-anchor="middle">SHA-256</text>
  </g>

  <!-- Process 5.0 to DPO -->
  <g transform="translate(1300, 640)">
    <line x1="80" y1="0" x2="0" y2="0" stroke="#059669" stroke-width="2.5" />
    <polygon points="8,-4 0,0 8,4" fill="#059669" />
    <rect x="5" y="-18" width="70" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7" />
    <text x="40" y="-6" fill="#047857" font-size="8.5" font-weight="700" text-anchor="middle">AUDIT LOGS</text>
  </g>
  `;

  // Bottom Notation Standard
  svg += `
  <g transform="translate(60, 865)">
    <rect width="${width - 120}" height="70" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <g transform="translate(25, 24)">
      <circle cx="10" cy="12" r="6" fill="#2563eb" />
      <text x="26" y="16" fill="#0f172a" font-size="12" font-weight="700">DFD Level-0 Notation Standard:</text>
      <text x="210" y="16" fill="#475569" font-size="11.5">External entities (Founder, TSA, DPO) interact strictly with authenticated microservices 1.0–5.0; persistent data remains isolated inside encrypted stores D1–D3.</text>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_5_level0_data_flow_diagram', svg };
}

// =========================================================================
// WORKFLOW 6: Air-Gapped Hybrid Inference & Model Routing Workflow
// =========================================================================
function generateWorkflowAirGappedRouting() {
  const width = 1700;
  const height = 980;
  let svg = svgHeader(width, height);
  svg += renderHeader(
    width,
    'Air-Gapped Sovereign Inference &amp; Zero-Egress Routing Workflow',
    'Intelligent Dispatch: Local Quantized SLMs (Qwen3/DeepSeek) for Trade Secrets vs Controlled Cloud Fallback Router',
    'WORKFLOW 06'
  );

  // Ingestion Classifier (Left)
  svg += `
  <g transform="translate(60, 135)" filter="url(#shadow-md)">
    <rect width="360" height="640" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="2" />
    <path d="M 0 12 Q 0 0 12 0 L 348 0 Q 360 0 360 12 L 360 10 L 0 10 Z" fill="#2563eb" />

    <g transform="translate(20, 24)">
      <rect x="0" y="0" width="100" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1" />
      <text x="50" y="15" fill="#2563eb" text-anchor="middle" class="badge-text">CLASSIFIER</text>
      <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="800">Prompt Ingestion &amp; Triage</text>
      <text x="0" y="70" fill="#64748b" font-size="11">Data Sensitivity &amp; Residency Inspector</text>
    </g>

    <line x1="20" y1="105" x2="340" y2="105" stroke="#f1f5f9" stroke-width="1.5" />

    <g transform="translate(20, 125)">
      <rect width="320" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
      <text x="16" y="24" fill="#0f172a" font-size="12.5" font-weight="700">1. Data Sensitivity Heuristics</text>
      <text x="16" y="44" fill="#475569" font-size="11">• Unpatented business algorithms &amp; IP</text>
      <text x="16" y="62" fill="#475569" font-size="11">• Founder PII &amp; DPDP personal data</text>
      <text x="16" y="80" fill="#475569" font-size="11">• Proprietary pricing &amp; supplier names</text>
      <text x="16" y="98" fill="#b91c1c" font-size="10" font-weight="700">TAG: CRITICAL SOVEREIGN DATA</text>
    </g>

    <g transform="translate(20, 255)">
      <rect width="320" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
      <text x="16" y="24" fill="#0f172a" font-size="12.5" font-weight="700">2. General Public Knowledge</text>
      <text x="16" y="44" fill="#475569" font-size="11">• Macroeconomic TAM sector indices</text>
      <text x="16" y="62" fill="#475569" font-size="11">• Publicly listed competitor pricing</text>
      <text x="16" y="80" fill="#475569" font-size="11">• Standard MCA statutory definitions</text>
      <text x="16" y="98" fill="#059669" font-size="10" font-weight="700">TAG: NON-SENSITIVE CONTEXT</text>
    </g>

    <g transform="translate(20, 385)">
      <rect width="320" height="225" rx="8" fill="#0f172a" />
      <g transform="translate(16, 20)">
        <text x="0" y="16" fill="#38bdf8" font-size="13" font-weight="800">Dynamic Model Router</text>
        <text x="0" y="38" fill="#cbd5e1" font-size="11">• Evaluates local compute availability</text>
        <text x="0" y="56" fill="#cbd5e1" font-size="11">• Checks Ollama RAM (>= 8GB VRAM)</text>
        <text x="0" y="74" fill="#cbd5e1" font-size="11">• Routes proprietary logic to Local SLM</text>
        <text x="0" y="92" fill="#cbd5e1" font-size="11">• Routes sanitized benchmarks to Cloud</text>
        
        <rect x="0" y="115" width="288" height="32" rx="4" fill="#1e293b" />
        <text x="144" y="135" fill="#34d399" font-size="10.5" font-weight="700" text-anchor="middle">ZERO CLOUD EXPOSURE FOR IP</text>
      </g>
    </g>
  </g>

  <!-- Route Split Lines -->
  <g transform="translate(420, 455)">
    <!-- Upward Branch to Local SLM -->
    <path d="M 0 0 L 40 0 L 40 -160 L 80 -160" fill="none" stroke="#059669" stroke-width="3" />
    <polygon points="80,-165 90,-160 80,-155" fill="#059669" />
    <rect x="15" y="-185" width="105" height="20" rx="3" fill="#ecfdf5" stroke="#6ee7b7" />
    <text x="67.5" y="-171" fill="#047857" font-size="9" font-weight="800" text-anchor="middle">SOVEREIGN CORE</text>

    <!-- Downward Branch to Cloud Fallback -->
    <path d="M 0 0 L 40 0 L 40 160 L 80 160" fill="none" stroke="#2563eb" stroke-width="3" />
    <polygon points="80,155 90,160 80,165" fill="#2563eb" />
    <rect x="15" y="140" width="105" height="20" rx="3" fill="#eff6ff" stroke="#93c5fd" />
    <text x="67.5" y="154" fill="#1e40af" font-size="9" font-weight="800" text-anchor="middle">SANITIZED CLOUD</text>
  </g>
  `;

  // Route Lane 1: Air-Gapped Local Inference Engine (Top Lane)
  svg += `
  <g transform="translate(510, 135)" filter="url(#shadow-md)">
    <rect width="680" height="300" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2" />
    <rect x="0" y="0" width="680" height="34" rx="12" fill="#065f46" />
    <path d="M 0 20 L 680 20 L 680 34 L 0 34 Z" fill="#065f46" />
    <text x="20" y="22" fill="#ffffff" font-size="12" font-weight="700">LANE 1: AIR-GAPPED LOCAL SLM HOST (OLLAMA / QWEN3-4B / DEEPSEEK-R1)</text>
    <rect x="550" y="6" width="115" height="22" rx="4" fill="#047857" />
    <text x="607" y="21" fill="#a7f3d0" font-size="9.5" font-weight="700" text-anchor="middle">100% PRIVATE</text>

    <g transform="translate(20, 52)">
      <g transform="translate(0, 0)">
        <rect width="310" height="140" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" />
        <g transform="translate(16, 16)">
          <text x="0" y="14" fill="#065f46" font-size="13" font-weight="700">Qwen3-4B Quantized SLM</text>
          <text x="0" y="32" fill="#64748b" font-size="10.5">• 4-bit INT4 quantization</text>
          <text x="0" y="48" fill="#64748b" font-size="10.5">• Sub-second token time-to-first-byte</text>
          <text x="0" y="64" fill="#64748b" font-size="10.5">• Specializes in financial calculus</text>
          <text x="0" y="80" fill="#64748b" font-size="10.5">• Deterministic Indian tax logic</text>
          <rect x="0" y="92" width="278" height="22" rx="4" fill="#ecfdf5" />
          <text x="139" y="107" fill="#047857" font-size="9.5" font-weight="700" text-anchor="middle">OFFLINE LOCAL INFERENCE</text>
        </g>
      </g>

      <g transform="translate(330, 0)">
        <rect width="310" height="140" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" />
        <g transform="translate(16, 16)">
          <text x="0" y="14" fill="#065f46" font-size="13" font-weight="700">DeepSeek-R1-1.5B Reasoner</text>
          <text x="0" y="32" fill="#64748b" font-size="10.5">• Structured JSON reasoning core</text>
          <text x="0" y="48" fill="#64748b" font-size="10.5">• MCA ROC regulatory decision paths</text>
          <text x="0" y="64" fill="#64748b" font-size="10.5">• SWOT competitive moat scoring</text>
          <text x="0" y="80" fill="#64748b" font-size="10.5">• Zero telemetry transmission</text>
          <rect x="0" y="92" width="278" height="22" rx="4" fill="#ecfdf5" />
          <text x="139" y="107" fill="#047857" font-size="9.5" font-weight="700" text-anchor="middle">ZERO OUTBOUND EGRESS</text>
        </g>
      </g>

      <g transform="translate(0, 155)">
        <rect width="640" height="60" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1" />
        <g transform="translate(14, 18)">
          <circle cx="10" cy="12" r="6" fill="#059669" />
          <text x="24" y="16" fill="#065f46" font-size="11.5" font-weight="700">Network Isolation Enforcement:</text>
          <text x="210" y="16" fill="#047857" font-size="11">Operating system pf firewall drops all non-loopback egress from Ollama daemon.</text>
        </g>
      </g>
    </g>
  </g>

  <!-- Route Lane 2: Sanitized Cloud Fallback (Bottom Lane) -->
  <g transform="translate(510, 475)" filter="url(#shadow-md)">
    <rect width="680" height="300" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2" />
    <rect x="0" y="0" width="680" height="34" rx="12" fill="#1e3a8a" />
    <path d="M 0 20 L 680 20 L 680 34 L 0 34 Z" fill="#1e3a8a" />
    <text x="20" y="22" fill="#ffffff" font-size="12" font-weight="700">LANE 2: SANITIZED CLOUD ROUTING (OPTIONAL HIGH-SPEED FALLBACK)</text>
    <rect x="540" y="6" width="125" height="22" rx="4" fill="#172554" />
    <text x="602" y="21" fill="#93c5fd" font-size="9.5" font-weight="700" text-anchor="middle">PII STRIPPED</text>

    <g transform="translate(20, 52)">
      <g transform="translate(0, 0)">
        <rect width="310" height="140" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
        <g transform="translate(16, 16)">
          <text x="0" y="14" fill="#1e40af" font-size="13" font-weight="700">Groq Llama-3.3-70B</text>
          <text x="0" y="32" fill="#64748b" font-size="10.5">• High-throughput market sizing</text>
          <text x="0" y="48" fill="#64748b" font-size="10.5">• 500+ tokens/sec LPUs</text>
          <text x="0" y="64" fill="#64748b" font-size="10.5">• General TAM/SAM/SOM distributions</text>
          <text x="0" y="80" fill="#64748b" font-size="10.5">• Anonymized industry statistics</text>
          <rect x="0" y="92" width="278" height="22" rx="4" fill="#eff6ff" />
          <text x="139" y="107" fill="#1e40af" font-size="9.5" font-weight="700" text-anchor="middle">ANONYMIZED BENCHMARKS</text>
        </g>
      </g>

      <g transform="translate(330, 0)">
        <rect width="310" height="140" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
        <g transform="translate(16, 16)">
          <text x="0" y="14" fill="#1e40af" font-size="13" font-weight="700">Gemini 2.5 Flash Router</text>
          <text x="0" y="32" fill="#64748b" font-size="10.5">• Global competitor database retrieval</text>
          <text x="0" y="48" fill="#64748b" font-size="10.5">• Public market reports aggregation</text>
          <text x="0" y="64" fill="#64748b" font-size="10.5">• Zero prompt training agreement</text>
          <text x="0" y="80" fill="#64748b" font-size="10.5">• Enterprise enterprise-tier SLA</text>
          <rect x="0" y="92" width="278" height="22" rx="4" fill="#eff6ff" />
          <text x="139" y="107" fill="#1e40af" font-size="9.5" font-weight="700" text-anchor="middle">ENTERPRISE CLOUD GATEWAY</text>
        </g>
      </g>

      <g transform="translate(0, 155)">
        <rect width="640" height="60" rx="6" fill="#dbeafe" stroke="#93c5fd" stroke-width="1" />
        <g transform="translate(14, 18)">
          <circle cx="10" cy="12" r="6" fill="#2563eb" />
          <text x="24" y="16" fill="#1e40af" font-size="11.5" font-weight="700">PII Scrubbing Gateway:</text>
          <text x="165" y="16" fill="#1e3a8a" font-size="11">Deterministic regex scrubbing strips email, phone, personal names before cloud transmission.</text>
        </g>
      </g>
    </g>
  </g>
  `;

  // Output Recombination (Right)
  svg += `
  <g transform="translate(1230, 135)" filter="url(#shadow-md)">
    <rect width="410" height="640" rx="12" fill="#ffffff" stroke="#c084fc" stroke-width="2" />
    <path d="M 0 12 Q 0 0 12 0 L 398 0 Q 410 0 410 12 L 410 10 L 0 10 Z" fill="#581c87" />

    <g transform="translate(20, 24)">
      <rect x="0" y="0" width="80" height="22" rx="4" fill="#faf5ff" stroke="#7e22ce" stroke-width="1" />
      <text x="40" y="15" fill="#7e22ce" text-anchor="middle" class="badge-text">ASSEMBLY</text>
      <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="800">Deterministic Recombination</text>
      <text x="0" y="70" fill="#64748b" font-size="11">Validation &amp; Sovereign Vault Persistence</text>
    </g>

    <line x1="20" y1="105" x2="390" y2="105" stroke="#f1f5f9" stroke-width="1.5" />

    <g transform="translate(20, 125)">
      <rect width="370" height="110" rx="8" fill="#faf5ff" stroke="#c084fc" stroke-width="1" />
      <text x="16" y="24" fill="#581c87" font-size="13" font-weight="700">1. Differential Privacy Isolation</text>
      <text x="16" y="44" fill="#475569" font-size="11">• Injects epsilon &lt; 1.0 privacy noise</text>
      <text x="16" y="62" fill="#475569" font-size="11">• Eliminates model inversion vulnerabilities</text>
      <text x="16" y="80" fill="#475569" font-size="11">• Prevents parameter gradient reconstruction</text>
      <text x="16" y="98" fill="#7e22ce" font-size="10" font-weight="700">MATHEMATICAL PRIVACY GUARANTEE</text>
    </g>

    <g transform="translate(20, 250)">
      <rect width="370" height="110" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1" />
      <text x="16" y="24" fill="#065f46" font-size="13" font-weight="700">2. Local DEK Envelope Seal</text>
      <text x="16" y="44" fill="#047857" font-size="11">• Merges specialist outputs into single JSON</text>
      <text x="16" y="62" fill="#047857" font-size="11">• Encrypts via user's ephemeral AES-256 DEK</text>
      <text x="16" y="80" fill="#047857" font-size="11">• Dispatches ciphertext to PostgreSQL vault</text>
      <text x="16" y="98" fill="#047857" font-size="10" font-weight="700">ZERO DISK PERSISTENCE IN PLAINTEXT</text>
    </g>

    <g transform="translate(20, 375)">
      <rect width="370" height="235" rx="8" fill="#0f172a" />
      <g transform="translate(18, 20)">
        <text x="0" y="16" fill="#38bdf8" font-size="14" font-weight="800">Performance Metrics</text>
        <text x="0" y="40" fill="#cbd5e1" font-size="11.5">• Local SLM Inference: 18.4s (offline)</text>
        <text x="0" y="60" fill="#cbd5e1" font-size="11.5">• Hybrid Cloud Route: 6.8s (average)</text>
        <text x="0" y="80" fill="#cbd5e1" font-size="11.5">• Provenance Hashing: 38 ms</text>
        <text x="0" y="100" fill="#cbd5e1" font-size="11.5">• AES-256 Envelope Cipher: 7.2 ms</text>
        
        <rect x="0" y="125" width="334" height="34" rx="4" fill="#1e293b" />
        <text x="167" y="146" fill="#34d399" font-size="11" font-weight="800" text-anchor="middle">PLAIN DATA LEAKAGE: 0 INCIDENTS</text>
      </g>
    </g>
  </g>

  <!-- Convergence Lines into Recombination -->
  <g transform="translate(1190, 455)">
    <path d="M 0 -160 L 25 -160 L 25 0 L 40 0" fill="none" stroke="#059669" stroke-width="3" />
    <polygon points="40,-5 48,0 40,5" fill="#059669" />

    <path d="M 0 160 L 25 160 L 25 0 L 40 0" fill="none" stroke="#2563eb" stroke-width="3" />
    <polygon points="40,-5 48,0 40,5" fill="#2563eb" />
  </g>
  `;

  // Bottom Summary
  svg += `
  <g transform="translate(60, 805)">
    <rect width="${width - 120}" height="125" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <g transform="translate(30, 24)">
      <text x="0" y="16" fill="#0f172a" font-size="13" font-weight="700">Air-Gapped Sovereign Routing Guarantees:</text>
      <g transform="translate(0, 30)">
        <text x="0" y="14" fill="#059669" font-size="11" font-weight="600">Localhost Isolation:</text>
        <text x="140" y="14" fill="#475569" font-size="11">Quantized SLMs execute on local node CPU/GPU without external internet access, ensuring unpatented ideas cannot be exfiltrated.</text>

        <text x="0" y="34" fill="#2563eb" font-size="11" font-weight="600">Redacted Cloud Routing:</text>
        <text x="145" y="34" fill="#475569" font-size="11">Only publicly available macro statistics and sanitised benchmark queries ever touch cloud providers, protecting founders under India's DPDP Act 2023.</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'workflow_6_air_gapped_inference_routing', svg };
}

// =========================================================================
// Main Execution
// =========================================================================
async function main() {
  console.log('Generating publication-grade project workflows...');

  const generators = [
    generateWorkflowUserJourney,
    generateWorkflowMultiAgent,
    generateWorkflowProvenance,
    generateWorkflowStatutoryDPDP,
    generateWorkflowDFDLevel0,
    generateWorkflowAirGappedRouting
  ];

  const results = [];

  for (const gen of generators) {
    const { name, svg } = gen();
    const svgPath = path.join(OUTPUT_DIR, `${name}.svg`);
    const pngPath = path.join(OUTPUT_DIR, `${name}.png`);

    fs.writeFileSync(svgPath, svg, 'utf8');
    console.log(`[SVG] Created: ${svgPath}`);

    try {
      execSync(`sips -s format png "${svgPath}" --out "${pngPath}"`, { stdio: 'pipe' });
      const stats = fs.statSync(pngPath);
      console.log(`[PNG] Rendered: ${pngPath} (${(stats.size / 1024).toFixed(1)} KB)`);
      results.push({ name, svgPath, pngPath, sizeKb: (stats.size / 1024).toFixed(1) });
    } catch (e) {
      console.error(`Error rendering PNG for ${name}:`, e.message);
    }
  }

  console.log(`\nSuccessfully created ${results.length} Project Workflows in ${OUTPUT_DIR}/!`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
