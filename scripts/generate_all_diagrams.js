/**
 * VentureForge AI — Vector Flowchart & Diagram Generator
 * Generates crisp, publication-grade SVGs and renders them to high-resolution PNGs
 * via macOS native 'sips' rasterization engine.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUTPUT_DIR = path.join(__dirname, '..', 'diagrams-output');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Common SVG styling and helper functions
const SVG_HEADER = (width, height, title) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap');
      text { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
      .title { font-weight: 800; fill: #0f172a; font-size: 26px; }
      .subtitle { font-weight: 500; fill: #475569; font-size: 14px; }
      .badge-text { font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
      .card-title { font-weight: 700; font-size: 15px; }
      .card-sub { font-weight: 400; font-size: 12px; }
      .node-text { font-weight: 600; font-size: 13px; }
      .node-sub { font-weight: 400; font-size: 11px; }
      .label-text { font-weight: 600; font-size: 11.5px; fill: #334155; }
    </style>
    
    <!-- Drop Shadows -->
    <filter id="shadow-sm" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.08" />
    </filter>
    <filter id="shadow-md" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.12" />
    </filter>
    <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#06b6d4" flood-opacity="0.35" />
    </filter>

    <!-- Gradients -->
    <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <linearGradient id="blueCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#eff6ff" />
      <stop offset="100%" stop-color="#dbeafe" />
    </linearGradient>
    <linearGradient id="emeraldCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ecfdf5" />
      <stop offset="100%" stop-color="#d1fae5" />
    </linearGradient>
    <linearGradient id="amberCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fffbeb" />
      <stop offset="100%" stop-color="#fef3c7" />
    </linearGradient>
    <linearGradient id="purpleCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#faf5ff" />
      <stop offset="100%" stop-color="#f3e8ff" />
    </linearGradient>
    <linearGradient id="roseCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff1f2" />
      <stop offset="100%" stop-color="#ffe4e6" />
    </linearGradient>
    <linearGradient id="slateCard" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#f1f5f9" />
    </linearGradient>

    <!-- Arrowheads -->
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrow-slate" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
    </marker>
    <marker id="arrow-emerald" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
    </marker>
    <marker id="arrow-purple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
    </marker>
  </defs>

  <!-- Background Canvas -->
  <rect width="${width}" height="${height}" fill="#ffffff" />
  <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="#e2e8f0" stroke-width="2" />
`;

// Helper: Card header
function renderHeader(width, title, subtitle, figTag) {
  const badgeWidth = Math.max(90, Math.ceil(figTag.length * 8 + 26));
  const titleX = badgeWidth + 20;
  return `
  <!-- Top Brand Banner -->
  <path d="M 0 0 L ${width} 0 L ${width} 6 L 0 6 Z" fill="#2563eb" />
  <g transform="translate(40, 40)">
    <rect x="0" y="0" width="${badgeWidth}" height="26" rx="4" fill="#0f172a" />
    <text x="${badgeWidth / 2}" y="17.5" fill="#38bdf8" text-anchor="middle" class="badge-text">${figTag}</text>
    <text x="${titleX}" y="19" class="title">${title}</text>
    <text x="${titleX}" y="42" class="subtitle">${subtitle}</text>
  </g>
  <line x1="40" y1="96" x2="${width - 40}" y2="96" stroke="#e2e8f0" stroke-width="1.5" />
  `;
}

// 1. Fig 1: Methodology Flowchart (5 Phases)
function generateMethodologyFlowchart() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'Methodology Flowchart');
  svg += renderHeader(
    width,
    'Research &amp; Engineering Methodological Approach',
    'Five-Phase Lifecycle Architecture: From Statutory Analysis to Empirical Verification Across 50 Enterprise Scenarios',
    'FIGURE 1'
  );

  const phases = [
    {
      num: '01',
      title: 'Problem Definition &amp; Statutory Analysis',
      badge: 'PHASE 1',
      badgeBg: '#fef2f2',
      badgeBorder: '#ef4444',
      badgeColor: '#b91c1c',
      bg: '#ffffff',
      border: '#fca5a5',
      items: [
        'Analyze >90% 5-year MSME failure mortality root causes',
        'Identify DPDP Act 2023 statutory penalties (up to ₹250 Cr)',
        'Audit cloud LLM IP trade-secret ingestion &amp; leakage',
        'Quantify domain hallucinations in Indian legal &amp; tax roadmaps',
        'Formulate benchmark requirements across 16 dimensions'
      ]
    },
    {
      num: '02',
      title: 'Cryptographic Trust &amp; Sovereignty Layer',
      badge: 'PHASE 2',
      badgeBg: '#ecfdf5',
      badgeBorder: '#10b981',
      badgeColor: '#047857',
      bg: '#ffffff',
      border: '#6ee7b7',
      items: [
        'Canonical normalization engine (lowercase, whitespace collapse)',
        'Deterministic SHA-256 cryptographic concept hashing',
        'RFC 3161 Trusted Timestamp Authority (TSA) ledger anchor',
        'AES-256-GCM envelope encryption with per-user DEKs',
        'Tamper-evident Proof-of-Submission Certificate generator'
      ]
    },
    {
      num: '03',
      title: 'Parallel Multi-Agent Orchestration',
      badge: 'PHASE 3',
      badgeBg: '#eff6ff',
      badgeBorder: '#3b82f6',
      badgeColor: '#1d4ed8',
      bg: '#ffffff',
      border: '#93c5fd',
      items: [
        'Asynchronous job queue pipeline (Redis BullMQ)',
        '7 Specialized autonomous agents (Market, Finance, Legal, etc.)',
        'Strict JSON schema validation with deterministic contracts',
        'Supervising VC Synthesis agent cross-consistency audit',
        'Deterministic mathematical bounds check (CAC/LTV, burn rate)'
      ]
    },
    {
      num: '04',
      title: 'Hybrid Inference &amp; Air-Gapped Engine',
      badge: 'PHASE 4',
      badgeBg: '#faf5ff',
      badgeBorder: '#a855f7',
      badgeColor: '#7e22ce',
      bg: '#ffffff',
      border: '#d8b4fe',
      items: [
        'Quantized Small Language Models (Qwen3-4B, DeepSeek-R1)',
        'Local Ollama runtime with zero external egress policy',
        'Intelligent cloud fallback router for non-sensitive tasks',
        'Differential privacy &amp; parameter gradient isolation',
        'Sub-10 second end-to-end dossier turnaround target'
      ]
    },
    {
      num: '05',
      title: 'Empirical Benchmarking &amp; Evaluation',
      badge: 'PHASE 5',
      badgeBg: '#fffbeb',
      badgeBorder: '#f59e0b',
      badgeColor: '#b45309',
      bg: '#ffffff',
      border: '#fcd34d',
      items: [
        'Evaluation across 50 enterprise scenarios in 5 core sectors',
        'Turnaround benchmark: 6.8s vs 3–6 weeks consulting baseline',
        'Statutory accuracy audit: 98.2% precision on MCA &amp; DPDP',
        'System Usability Scale (SUS) test: achieved 85.8 (Grade A)',
        'Zero plaintext data leakage verified under strict audit'
      ]
    }
  ];

  const cardWidth = 270;
  const startX = 65;
  const gap = 38;
  const cardY = 135;
  const cardHeight = 620;

  phases.forEach((p, i) => {
    const x = startX + i * (cardWidth + gap);

    svg += `
    <!-- Phase Card ${p.num} -->
    <g transform="translate(${x}, ${cardY})" filter="url(#shadow-md)">
      <rect width="${cardWidth}" height="${cardHeight}" rx="14" fill="${p.bg}" stroke="${p.border}" stroke-width="2" />
      
      <!-- Top Color Accent Bar -->
      <path d="M 0 14 Q 0 0 14 0 L ${cardWidth - 14} 0 Q ${cardWidth} 0 ${cardWidth} 14 L ${cardWidth} 10 L 0 10 Z" fill="${p.badgeBorder}" />
      
      <!-- Header Area -->
      <g transform="translate(18, 26)">
        <rect x="0" y="0" width="70" height="22" rx="4" fill="${p.badgeBg}" stroke="${p.badgeBorder}" stroke-width="1" />
        <text x="35" y="15" fill="${p.badgeColor}" text-anchor="middle" class="badge-text">${p.badge}</text>
        <text x="${cardWidth - 36}" y="20" fill="#94a3b8" font-size="28" font-weight="800" text-anchor="end">${p.num}</text>
        
        <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="700">
          ${p.title.includes('&amp;') ? 
            `<tspan x="0" dy="0">${p.title.split('&amp;')[0]} &amp;</tspan><tspan x="0" dy="20">${p.title.split('&amp;')[1]}</tspan>` : 
            `<tspan x="0" dy="0">${p.title}</tspan>`}
        </text>
      </g>

      <line x1="18" y1="120" x2="${cardWidth - 18}" y2="120" stroke="#f1f5f9" stroke-width="1.5" />

      <!-- Items List -->
      <g transform="translate(18, 140)">
        ${p.items.map((item, idx) => `
          <g transform="translate(0, ${idx * 90})">
            <circle cx="8" cy="8" r="6" fill="${p.badgeBg}" stroke="${p.badgeBorder}" stroke-width="1.5" />
            <text x="8" y="11" fill="${p.badgeColor}" font-size="9" font-weight="700" text-anchor="middle">${idx + 1}</text>
            <text x="24" y="10" fill="#334155" font-size="12" font-weight="500">
              ${wrapText(item, 28, 17, 24)}
            </text>
          </g>
        `).join('')}
      </g>
    </g>
    `;

    // Connector Arrow to next card
    if (i < phases.length - 1) {
      const arrowX = x + cardWidth + 5;
      const arrowY = cardY + 280;
      svg += `
      <g transform="translate(${arrowX}, ${arrowY})">
        <circle cx="14" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <path d="M 6 0 L 16 0" stroke="${p.badgeBorder}" stroke-width="2.5" />
        <polygon points="16,-5 24,0 16,5" fill="${p.badgeBorder}" />
      </g>
      `;
    }
  });

  // Bottom Summary Footnote
  svg += `
  <g transform="translate(65, 805)">
    <rect width="${width - 130}" height="55" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
    <circle cx="28" cy="28" r="10" fill="#dbeafe" />
    <text x="28" y="32" fill="#2563eb" font-size="12" font-weight="700" text-anchor="middle">i</text>
    <text x="48" y="27" fill="#1e293b" font-size="12" font-weight="600">Methodology Validation Standard:</text>
    <text x="245" y="27" fill="#475569" font-size="12">Iterative research cycle combining strict legal privacy guardrails, asynchronous microservices, local SLMs, and empirical stress-testing.</text>
    <text x="48" y="44" fill="#64748b" font-size="11">Compliant with IEEE SE / ACM Software Engineering guidelines and Indian statutory DPDP Act 2023 mandates.</text>
  </g>
  </svg>
  `;

  return { name: 'fig1_methodology_flowchart', svg };
}

// 2. Fig 2 / Fig 6.1: Three-Tier Sovereign Enterprise Architecture
function generateSystemArchitectureDiagram() {
  const width = 1600;
  const height = 1000;
  let svg = SVG_HEADER(width, height, 'System Architecture');
  svg += renderHeader(
    width,
    'VentureForge AI — Three-Tier Sovereign Enterprise Architecture',
    'Comprehensive Topology: Sovereign Presentation, Cryptographic Trust Middleware, Parallel Multi-Agent Inference, and Immutable Vault',
    'FIGURE 6.1 / FIG. 5'
  );

  // Layer 1: Client Layer
  svg += `
  <!-- LAYER 1: CLIENT PRESENTATION TIER -->
  <g transform="translate(50, 115)">
    <rect width="1500" height="135" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <rect x="0" y="0" width="1500" height="32" rx="12" fill="#0f172a" />
    <path d="M 0 20 L 1500 20 L 1500 32 L 0 32 Z" fill="#0f172a" />
    <text x="20" y="21" fill="#f8fafc" font-size="12" font-weight="700">PRESENTATION TIER — FOUNDER &amp; ENTERPRISE WORKSPACE (NEXT.JS 14 / TAILWIND CSS / SHADCN)</text>
    <rect x="1390" y="6" width="90" height="20" rx="4" fill="#1e293b" />
    <text x="1435" y="20" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">CLIENT SIDE</text>

    <!-- Sub-components -->
    <g transform="translate(20, 48)">
      <g transform="translate(0, 0)">
        <rect width="270" height="70" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" filter="url(#shadow-sm)" />
        <rect x="12" y="12" width="28" height="28" rx="6" fill="#eff6ff" />
        <text x="26" y="30" fill="#2563eb" font-size="14" font-weight="700" text-anchor="middle">UI</text>
        <text x="48" y="28" fill="#0f172a" class="node-text">Interactive Validation UI</text>
        <text x="48" y="46" fill="#64748b" class="node-sub">Idea form, sector picker, capital</text>
        <text x="48" y="60" fill="#2563eb" font-size="10" font-weight="600">Client-Side Normalization</text>
      </g>

      <g transform="translate(295, 0)">
        <rect width="270" height="70" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" filter="url(#shadow-sm)" />
        <rect x="12" y="12" width="28" height="28" rx="6" fill="#ecfdf5" />
        <text x="26" y="30" fill="#059669" font-size="14" font-weight="700" text-anchor="middle">DP</text>
        <text x="48" y="28" fill="#0f172a" class="node-text">DPDP Consent Portal</text>
        <text x="48" y="46" fill="#64748b" class="node-sub">Granular affirmative consent</text>
        <text x="48" y="60" fill="#059669" font-size="10" font-weight="600">Section 6 DPDP Notice</text>
      </g>

      <g transform="translate(590, 0)">
        <rect width="270" height="70" rx="8" fill="#ffffff" stroke="#c084fc" stroke-width="1.5" filter="url(#shadow-sm)" />
        <rect x="12" y="12" width="28" height="28" rx="6" fill="#faf5ff" />
        <text x="26" y="30" fill="#9333ea" font-size="14" font-weight="700" text-anchor="middle">16</text>
        <text x="48" y="28" fill="#0f172a" class="node-text">16-Section Blueprint Studio</text>
        <text x="48" y="46" fill="#64748b" class="node-sub">TAM/SAM/SOM, SWOT, P&amp;L</text>
        <text x="48" y="60" fill="#9333ea" font-size="10" font-weight="600">Modular Dossier Navigation</text>
      </g>

      <g transform="translate(885, 0)">
        <rect width="270" height="70" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5" filter="url(#shadow-sm)" />
        <rect x="12" y="12" width="28" height="28" rx="6" fill="#fffbeb" />
        <text x="26" y="30" fill="#d97706" font-size="14" font-weight="700" text-anchor="middle">DT</text>
        <text x="48" y="28" fill="#0f172a" class="node-text">Digital Twin Simulation</text>
        <text x="48" y="46" fill="#64748b" class="node-sub">Real-time CAC, pricing, runway</text>
        <text x="48" y="60" fill="#d97706" font-size="10" font-weight="600">Dynamic Re-computation</text>
      </g>

      <g transform="translate(1180, 0)">
        <rect width="280" height="70" rx="8" fill="#ffffff" stroke="#f472b6" stroke-width="1.5" filter="url(#shadow-sm)" />
        <rect x="12" y="12" width="28" height="28" rx="6" fill="#fdf2f8" />
        <text x="26" y="30" fill="#db2777" font-size="14" font-weight="700" text-anchor="middle">PF</text>
        <text x="48" y="28" fill="#0f172a" class="node-text">Proof Certificate Viewer</text>
        <text x="48" y="46" fill="#64748b" class="node-sub">SHA-256 hash &amp; TSA receipt</text>
        <text x="48" y="60" fill="#db2777" font-size="10" font-weight="600">Verifiable PDF / Merkle Root</text>
      </g>
    </g>
  </g>

  <!-- Connector between Layer 1 & 2 -->
  <g transform="translate(800, 250)">
    <line x1="0" y1="0" x2="0" y2="40" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="4,3" marker-end="url(#arrow-blue)" />
    <rect x="-85" y="10" width="170" height="20" rx="4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1" />
    <text x="0" y="24" fill="#0369a1" font-size="10" font-weight="700" text-anchor="middle">HTTPS / WSS / JWT AUTH</text>
  </g>

  <!-- LAYER 2: TRUST MIDDLEWARE & SECURITY ENFORCEMENT -->
  <g transform="translate(50, 295)">
    <rect width="1500" height="175" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
    <rect x="0" y="0" width="1500" height="32" rx="12" fill="#1e3a8a" />
    <path d="M 0 20 L 1500 20 L 1500 32 L 0 32 Z" fill="#1e3a8a" />
    <text x="20" y="21" fill="#f8fafc" font-size="12" font-weight="700">MIDDLEWARE &amp; SOVEREIGN TRUST LAYER (NEXT.JS ROUTE HANDLERS / JOSE JWT / CRYPTO ENGINE)</text>
    <rect x="1350" y="6" width="130" height="20" rx="4" fill="#172554" />
    <text x="1415" y="20" fill="#93c5fd" font-size="10" font-weight="700" text-anchor="middle">SECURITY BOUNDARY</text>

    <!-- Components inside Layer 2 -->
    <g transform="translate(20, 48)">
      <g transform="translate(0, 0)">
        <rect width="345" height="105" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" filter="url(#shadow-sm)" />
        <text x="16" y="24" fill="#0f172a" font-weight="700" font-size="13.5">Auth &amp; Session Isolation</text>
        <text x="16" y="44" fill="#475569" font-size="11.5">• JOSE JWT verification on all routes</text>
        <text x="16" y="62" fill="#475569" font-size="11.5">• Row-Level Security (RLS) founder scoping</text>
        <text x="16" y="80" fill="#475569" font-size="11.5">• In-memory DEK session unwrapping</text>
        <rect x="250" y="10" width="80" height="18" rx="3" fill="#dbeafe" />
        <text x="290" y="22" fill="#1e40af" font-size="9" font-weight="700" text-anchor="middle">ZERO TRUST</text>
      </g>

      <g transform="translate(370, 0)">
        <rect width="365" height="105" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" filter="url(#shadow-sm)" />
        <text x="16" y="24" fill="#0f172a" font-weight="700" font-size="13.5">Cryptographic Provenance Engine</text>
        <text x="16" y="44" fill="#475569" font-size="11.5">• Canonical UTF-8 whitespace normalization</text>
        <text x="16" y="62" fill="#475569" font-size="11.5">• SHA-256 (payload || userId || timestamp)</text>
        <text x="16" y="80" fill="#475569" font-size="11.5">• Async RFC 3161 TSA &amp; OpenTimestamps anchor</text>
        <rect x="270" y="10" width="80" height="18" rx="3" fill="#d1fae5" />
        <text x="310" y="22" fill="#065f46" font-size="9" font-weight="700" text-anchor="middle">SHA-256 TSA</text>
      </g>

      <g transform="translate(760, 0)">
        <rect width="365" height="105" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5" filter="url(#shadow-sm)" />
        <text x="16" y="24" fill="#0f172a" font-weight="700" font-size="13.5">Envelope Encryption Engine</text>
        <text x="16" y="44" fill="#475569" font-size="11.5">• AES-256-GCM authenticated cipher</text>
        <text x="16" y="62" fill="#475569" font-size="11.5">• Ephemeral per-user Data Encryption Key (DEK)</text>
        <text x="16" y="80" fill="#475569" font-size="11.5">• Master Key Encryption Key (KEK) wrapping</text>
        <rect x="270" y="10" width="80" height="18" rx="3" fill="#fef3c7" />
        <text x="310" y="22" fill="#92400e" font-size="9" font-weight="700" text-anchor="middle">AES-256-GCM</text>
      </g>

      <g transform="translate(1150, 0)">
        <rect width="310" height="105" rx="8" fill="#ffffff" stroke="#f472b6" stroke-width="1.5" filter="url(#shadow-sm)" />
        <text x="16" y="24" fill="#0f172a" font-weight="700" font-size="13.5">DPDP 2023 Governance</text>
        <text x="16" y="44" fill="#475569" font-size="11.5">• Immutable append-only audit trail</text>
        <text x="16" y="62" fill="#475569" font-size="11.5">• Right to Erasure: DEK crypto-shredding</text>
        <text x="16" y="80" fill="#475569" font-size="11.5">• Minor age-gating &amp; consent registry</text>
        <rect x="215" y="10" width="80" height="18" rx="3" fill="#ffe4e6" />
        <text x="255" y="22" fill="#9f1239" font-size="9" font-weight="700" text-anchor="middle">DPDP COMPLIANT</text>
      </g>
    </g>
  </g>

  <!-- Connectors between Layer 2 & 3 -->
  <g transform="translate(450, 470)">
    <line x1="0" y1="0" x2="0" y2="45" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#arrow-purple)" />
    <rect x="-70" y="12" width="140" height="20" rx="4" fill="#f3e8ff" stroke="#c084fc" stroke-width="1" />
    <text x="0" y="26" fill="#6b21a8" font-size="10" font-weight="700" text-anchor="middle">BULLMQ JOB ENQUEUE</text>
  </g>
  <g transform="translate(1150, 470)">
    <line x1="0" y1="0" x2="0" y2="45" stroke="#059669" stroke-width="2.5" marker-end="url(#arrow-emerald)" />
    <rect x="-75" y="12" width="150" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1" />
    <text x="0" y="26" fill="#047857" font-size="10" font-weight="700" text-anchor="middle">ENCRYPTED CIPHERTEXT</text>
  </g>

  <!-- LAYER 3A: ASYNCHRONOUS MULTI-AGENT INFERENCE PIPELINE -->
  <g transform="translate(50, 520)">
    <rect width="980" height="340" rx="12" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.5" />
    <rect x="0" y="0" width="980" height="32" rx="12" fill="#581c87" />
    <path d="M 0 20 L 980 20 L 980 32 L 0 32 Z" fill="#581c87" />
    <text x="20" y="21" fill="#f8fafc" font-size="12" font-weight="700">ORCHESTRATION &amp; AIR-GAPPED INFERENCE TIER (REDIS / BULLMQ / 7 SPECIALIST AGENTS)</text>
    <rect x="850" y="6" width="115" height="20" rx="4" fill="#3b0764" />
    <text x="907" y="20" fill="#e9d5ff" font-size="10" font-weight="700" text-anchor="middle">PARALLEL CORE</text>

    <!-- BullMQ Orchestrator Card -->
    <g transform="translate(20, 45)">
      <rect width="940" height="50" rx="6" fill="#ffffff" stroke="#c084fc" stroke-width="1.5" />
      <text x="18" y="22" fill="#581c87" font-size="13" font-weight="700">Redis BullMQ Orchestrator Dispatcher</text>
      <text x="18" y="38" fill="#64748b" font-size="11">Non-blocking background job queue. Spawns 6 specialist domain workers concurrently + supervising VC synthesist.</text>
      <rect x="800" y="14" width="120" height="22" rx="4" fill="#f3e8ff" />
      <text x="860" y="29" fill="#7e22ce" font-size="10" font-weight="700" text-anchor="middle">CONCURRENCY: 6X</text>
    </g>

    <!-- 6 Specialist Agents Grid -->
    <g transform="translate(20, 108)">
      <g transform="translate(0, 0)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#eff6ff" />
        <text x="19" y="23" fill="#2563eb" font-size="11" font-weight="700" text-anchor="middle">M</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Market Intelligence Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">TAM/SAM/SOM distributions, demographics</text>
        <text x="36" y="54" fill="#2563eb" font-size="9.5" font-weight="600">Model: Qwen3-4B / Cloud</text>
      </g>

      <g transform="translate(320, 0)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#fef2f2" />
        <text x="19" y="23" fill="#dc2626" font-size="11" font-weight="700" text-anchor="middle">C</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Competitor SWOT Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">Direct/indirect rivals, moat scoring</text>
        <text x="36" y="54" fill="#dc2626" font-size="9.5" font-weight="600">Matrix: Strengths / Threats</text>
      </g>

      <g transform="translate(640, 0)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#ecfdf5" />
        <text x="19" y="23" fill="#059669" font-size="11" font-weight="700" text-anchor="middle">L</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Legal &amp; Statutory Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">Pvt Ltd/LLP/OPC, MCA ROC fees, GST</text>
        <text x="36" y="54" fill="#059669" font-size="9.5" font-weight="600">Compliance Precision: 98.2%</text>
      </g>

      <g transform="translate(0, 75)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#fffbeb" />
        <text x="19" y="23" fill="#d97706" font-size="11" font-weight="700" text-anchor="middle">F</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Financial Feasibility Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">CapEx, 3-Yr P&amp;L, burn rate, CAC/LTV</text>
        <text x="36" y="54" fill="#d97706" font-size="9.5" font-weight="600">Deterministic Bounds Enforcement</text>
      </g>

      <g transform="translate(320, 75)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#faf5ff" />
        <text x="19" y="23" fill="#9333ea" font-size="11" font-weight="700" text-anchor="middle">O</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Operations &amp; Tech Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">Milestone roadmap, SOP formulation</text>
        <text x="36" y="54" fill="#9333ea" font-size="9.5" font-weight="600">Execution Readiness Scoring</text>
      </g>

      <g transform="translate(640, 75)">
        <rect width="300" height="65" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <rect x="8" y="8" width="22" height="22" rx="4" fill="#fdf2f8" />
        <text x="19" y="23" fill="#db2777" font-size="11" font-weight="700" text-anchor="middle">G</text>
        <text x="36" y="23" fill="#0f172a" font-size="12" font-weight="700">Go-To-Market Agent</text>
        <text x="36" y="40" fill="#64748b" font-size="10.5">Acquisition channels, 30/60/90-day plan</text>
        <text x="36" y="54" fill="#db2777" font-size="9.5" font-weight="600">Growth Mechanics &amp; CAC Target</text>
      </g>
    </g>

    <!-- Supervised VC Synthesis Banner -->
    <g transform="translate(20, 260)">
      <rect width="940" height="65" rx="8" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.5" />
      <g transform="translate(18, 14)">
        <rect x="0" y="0" width="36" height="36" rx="6" fill="#4338ca" />
        <text x="18" y="24" fill="#ffffff" font-size="16" font-weight="800" text-anchor="middle">VC</text>
        <text x="50" y="18" fill="#ffffff" font-size="13" font-weight="700">Supervising Executive VC Synthesis Agent</text>
        <text x="50" y="34" fill="#a5b4fc" font-size="11">Cross-agent consistency audit • Overrides contradictory figures • Formulates AI Startup Score™ (87/100) • Synthesizes 16-part Business DNA</text>
        <rect x="760" y="8" width="140" height="22" rx="4" fill="#312e81" />
        <text x="830" y="23" fill="#818cf8" font-size="9.5" font-weight="700" text-anchor="middle">BOUNDS VERIFIED</text>
      </g>
    </g>
  </g>

  <!-- LAYER 3B: SOVEREIGN PERSISTENCE VAULT -->
  <g transform="translate(1060, 520)">
    <rect width="490" height="340" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5" />
    <rect x="0" y="0" width="490" height="32" rx="12" fill="#064e3b" />
    <path d="M 0 20 L 490 20 L 490 32 L 0 32 Z" fill="#064e3b" />
    <text x="20" y="21" fill="#f8fafc" font-size="12" font-weight="700">SOVEREIGN STORAGE VAULT (POSTGRESQL / PRISMA)</text>
    <rect x="390" y="6" width="85" height="20" rx="4" fill="#022c22" />
    <text x="432" y="20" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">ENCRYPTED</text>

    <!-- Vault DB Tables -->
    <g transform="translate(18, 48)">
      <g transform="translate(0, 0)">
        <rect width="454" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <text x="14" y="20" fill="#0f172a" font-size="12" font-weight="700">ideas (Encrypted Payload Blobs)</text>
        <text x="14" y="36" fill="#475569" font-size="10.5">AES-256-GCM encrypted idea text, IV, AuthTag. Owner RLS isolation.</text>
        <text x="14" y="50" fill="#059669" font-size="9.5" font-weight="600">Key: Ephemeral DEK wrapped by Master KEK</text>
      </g>

      <g transform="translate(0, 68)">
        <rect width="454" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <text x="14" y="20" fill="#0f172a" font-size="12" font-weight="700">submission_proofs (Provenance Registry)</text>
        <text x="14" y="36" fill="#475569" font-size="10.5">canonical_hash (SHA-256), tsa_serial, anchor_receipt, merkle_root.</text>
        <text x="14" y="50" fill="#059669" font-size="9.5" font-weight="600">Immutable Prior-Art Attestation</text>
      </g>

      <g transform="translate(0, 136)">
        <rect width="454" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <text x="14" y="20" fill="#0f172a" font-size="12" font-weight="700">access_logs (Append-Only Audit Trail)</text>
        <text x="14" y="36" fill="#475569" font-size="10.5">actor_id, operation, resource_id, timestamp, sha256_proof_ref.</text>
        <text x="14" y="50" fill="#059669" font-size="9.5" font-weight="600">DPDP Act Section 8 Statutory Compliance</text>
      </g>

      <g transform="translate(0, 204)">
        <rect width="454" height="74" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <text x="14" y="20" fill="#0f172a" font-size="12" font-weight="700">consent_records &amp; deletion_requests</text>
        <text x="14" y="36" fill="#475569" font-size="10.5">Explicit consent timestamp, purpose limitation hash, withdrawal logs.</text>
        <text x="14" y="50" fill="#dc2626" font-size="9.5" font-weight="600">Right to Erasure: Permanent DEK Purge (Zero-Backdoor Shredding)</text>
      </g>
    </g>
  </g>

  <!-- Bottom Footer / Legend -->
  <g transform="translate(50, 885)">
    <rect width="1500" height="75" rx="8" fill="#0f172a" />
    <g transform="translate(24, 24)">
      <circle cx="10" cy="12" r="7" fill="#38bdf8" />
      <text x="26" y="16" fill="#f8fafc" font-size="12" font-weight="700">Zero Plaintext Egress Policy:</text>
      <text x="210" y="16" fill="#94a3b8" font-size="11.5">Unencrypted founder concepts never touch disk. Local SLM inferences run air-gapped on localhost without telemetry.</text>
    </g>
    <g transform="translate(24, 46)">
      <circle cx="10" cy="12" r="7" fill="#10b981" />
      <text x="26" y="16" fill="#f8fafc" font-size="12" font-weight="700">Dual-Key Envelope Encryption:</text>
      <text x="215" y="16" fill="#94a3b8" font-size="11.5">Unique AES-256 DEK per submission wrapped by master KEK. Eliminates cloud multi-tenant exposure completely.</text>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig2_system_architecture', svg };
}

// 3. Fig 3 / Fig 6.3: Cryptographic Provenance & Envelope Encryption Protocol
function generateProvenanceCryptographyFlowchart() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'Cryptographic Provenance Protocol');
  svg += renderHeader(
    width,
    'Cryptographic IP Provenance &amp; Dual-Key Envelope Encryption Pipeline',
    'Algorithm 1 Visual Protocol: Canonical Normalization, SHA-256 Hashing, RFC 3161 Ledger Anchoring, and AES-256-GCM Vaulting',
    'FIGURE 6.3 / FIG. 2'
  );

  const steps = [
    {
      num: 'STEP 1',
      title: 'Canonical Normalization',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      boxY: 130,
      desc: 'Sanitize input concept text to eliminate superficial variations.',
      details: [
        'Strip leading/trailing whitespace',
        'Convert to lowercase UTF-8',
        'Collapse whitespace [ \\t\\n]+ to single space',
        'Output: canonical_text'
      ]
    },
    {
      num: 'STEP 2',
      title: 'SHA-256 Concept Digest',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      boxY: 130,
      desc: 'Bind normalized text with unique user ID and millisecond timestamp.',
      details: [
        'Payload: canonical_text || user_id || timestamp_ms',
        'Execute SHA-256 cryptographic hash function',
        'Output: canonical_hash (64 hex characters)',
        'Collision probability: 1 in 2^256'
      ]
    },
    {
      num: 'STEP 3',
      title: 'RFC 3161 Ledger Anchor',
      color: '#7c3aed',
      bg: '#faf5ff',
      border: '#c084fc',
      boxY: 130,
      desc: 'Anchor hash externally for legally verifiable prior-art protection.',
      details: [
        'Dispatch hash to RFC 3161 Timestamp Authority',
        'OpenTimestamps Bitcoin / calendar ledger integration',
        'Receive immutable cryptographic receipt &amp; Merkle root',
        'Output: Proof-of-Submission Certificate'
      ]
    },
    {
      num: 'STEP 4',
      title: 'Dual-Key Envelope Cipher',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      boxY: 130,
      desc: 'Isolate sensitive plaintext before writing to persistent PostgreSQL.',
      details: [
        'Generate 256-bit ephemeral Data Encryption Key (DEK)',
        'AES-256-GCM encrypts idea payload with 96-bit random IV',
        'Generate 128-bit authentication tag (tamper detection)',
        'Wrap DEK using Master Key Encryption Key (KEK)'
      ]
    }
  ];

  const colWidth = 330;
  const startX = 60;
  const gap = 55;

  steps.forEach((s, idx) => {
    const x = startX + idx * (colWidth + gap);

    svg += `
    <!-- Step Card ${s.num} -->
    <g transform="translate(${x}, ${s.boxY})" filter="url(#shadow-md)">
      <rect width="${colWidth}" height="560" rx="12" fill="#ffffff" stroke="${s.border}" stroke-width="2" />
      
      <path d="M 0 12 Q 0 0 12 0 L ${colWidth - 12} 0 Q ${colWidth} 0 ${colWidth} 12 L ${colWidth} 10 L 0 10 Z" fill="${s.color}" />
      <g transform="translate(18, 26)">
        <rect x="0" y="0" width="70" height="22" rx="4" fill="${s.bg}" stroke="${s.color}" stroke-width="1" />
        <text x="35" y="15" fill="${s.color}" text-anchor="middle" class="badge-text">${s.num}</text>
        <text x="0" y="52" fill="#0f172a" font-size="17" font-weight="700">${s.title}</text>
        <text x="0" y="74" fill="#475569" font-size="11.5">${wrapText(s.desc, 34, 16)}</text>
      </g>

      <line x1="18" y1="125" x2="${colWidth - 18}" y2="125" stroke="#e2e8f0" stroke-width="1.5" />

      <g transform="translate(18, 145)">
        <text x="0" y="0" fill="#0f172a" font-size="12" font-weight="700">TECHNICAL SPECIFICATION:</text>
        ${s.details.map((d, dIdx) => `
          <g transform="translate(0, ${22 + dIdx * 56})">
            <rect width="${colWidth - 36}" height="46" rx="6" fill="${s.bg}" stroke="${s.border}" stroke-width="1" />
            <circle cx="14" cy="23" r="5" fill="${s.color}" />
            <text x="28" y="27" fill="#1e293b" font-size="11" font-weight="500">${wrapText(d, 30, 14)}</text>
          </g>
        `).join('')}
      </g>

      <g transform="translate(18, 495)">
        <rect width="${colWidth - 36}" height="42" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
        <text x="${(colWidth - 36) / 2}" y="25" fill="#334155" font-size="11" font-weight="600" text-anchor="middle">
          ${idx === 0 ? 'STATUS: CANONICALIZED' : idx === 1 ? 'DIGEST: 256-BIT HASH' : idx === 2 ? 'CERT: RFC 3161 ISSUED' : 'VAULT: ENCRYPTED AT REST'}
        </text>
      </g>
    </g>
    `;

    if (idx < steps.length - 1) {
      const arrX = x + colWidth + 8;
      const arrY = s.boxY + 280;
      svg += `
      <g transform="translate(${arrX}, ${arrY})">
        <circle cx="18" cy="0" r="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
        <path d="M 8 0 L 28 0" stroke="${s.color}" stroke-width="3" marker-end="url(#arrow-blue)" />
      </g>
      `;
    }
  });

  svg += `
  <g transform="translate(60, 725)">
    <rect width="${width - 120}" height="135" rx="10" fill="#0f172a" />
    <g transform="translate(30, 26)">
      <rect x="0" y="0" width="130" height="22" rx="4" fill="#1e293b" />
      <text x="65" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">EVIDENTIARY VALUE</text>
      <text x="145" y="16" fill="#ffffff" font-size="15" font-weight="700">Legal Admissibility under Indian Evidence Act (Sec 65B) &amp; WIPO Prior-Art Standards</text>
      <text x="0" y="44" fill="#94a3b8" font-size="12">
        The generated SHA-256 proof combined with external RFC 3161 timestamping establishes legally immutable proof of possession prior to any potential intellectual property theft.
      </text>
      <text x="0" y="64" fill="#94a3b8" font-size="12">
        Because unencrypted text never touches persistent storage without AES-256-GCM envelope encryption, enterprise founders retain 100% intellectual property sovereignty.
      </text>
      <g transform="translate(0, 80)">
        <text x="0" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Zero Trade-Secret Leakage</text>
        <text x="240" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Cryptographic Shredding on Demand</text>
        <text x="560" y="12" fill="#10b981" font-size="11" font-weight="600">✓ Automated Merkle Tree Ledger Anchoring</text>
        <text x="890" y="12" fill="#10b981" font-size="11" font-weight="600">✓ DPDP Act 2023 Statutory Protection</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig3_provenance_cryptography', svg };
}

// 4. Fig 4 / Fig 6.4: Multi-Agent Parallel Orchestration Flowchart
function generateMultiAgentPipelineFlowchart() {
  const width = 1600;
  const height = 960;
  let svg = SVG_HEADER(width, height, 'Multi-Agent Pipeline');
  svg += renderHeader(
    width,
    'Parallel Multi-Agent Orchestration &amp; Synthesis Architecture',
    'Redis BullMQ Concurrent Distribution Across 7 Domain Agents with Deterministic VC Bounds Enforcement',
    'FIGURE 6.4 / FIG. 3'
  );

  svg += `
  <g transform="translate(60, 115)">
    <rect width="1480" height="75" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
    <g transform="translate(25, 22)">
      <circle cx="16" cy="16" r="14" fill="#2563eb" />
      <text x="16" y="21" fill="#ffffff" font-size="14" font-weight="800" text-anchor="middle">1</text>
      <text x="44" y="16" fill="#0f172a" font-size="14" font-weight="700">Validated Submission Ingestion (Redis BullMQ Queue)</text>
      <text x="44" y="34" fill="#475569" font-size="11.5">Incoming idea token validated against DPDP consent registry. Queue worker dispatches job concurrently to 6 domain specialists.</text>
      <rect x="1300" y="5" width="130" height="24" rx="4" fill="#dbeafe" />
      <text x="1365" y="21" fill="#1e40af" font-size="10.5" font-weight="700" text-anchor="middle">ASYNC DISPATCH</text>
    </g>
  </g>

  <g transform="translate(800, 190)">
    <line x1="0" y1="0" x2="0" y2="35" stroke="#2563eb" stroke-width="2" />
    <line x1="-590" y1="35" x2="590" y2="35" stroke="#2563eb" stroke-width="2" />
    ${[-590, -354, -118, 118, 354, 590].map(x => `
      <line x1="${x}" y1="35" x2="${x}" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow-blue)" />
    `).join('')}
  </g>
  `;

  const agents = [
    {
      name: 'Market Agent',
      sub: 'Demand &amp; Sizing',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      tasks: ['TAM/SAM/SOM Calculation', 'Target Demographics Sizing', 'Sector CAGR Projection', 'Early Adopter Personas']
    },
    {
      name: 'Competitor Agent',
      sub: 'SWOT &amp; Moat',
      color: '#dc2626',
      bg: '#fef2f2',
      border: '#fca5a5',
      tasks: ['Direct Competitors Mapping', 'SWOT Vulnerability Matrix', 'Defensibility Moat Score', 'Pricing Benchmark Analysis']
    },
    {
      name: 'Legal &amp; Compliance',
      sub: 'MCA &amp; DPDP',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      tasks: ['Pvt Ltd vs LLP Decision', 'MCA ROC Stamp Duty Fees', 'GST Registration Deadlines', 'DPDP 2023 Consent Audit']
    },
    {
      name: 'Financial Agent',
      sub: 'Feasibility &amp; P&amp;L',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      tasks: ['Initial CapEx Sizing', '3-Year P&amp;L Forecast', 'Burn Rate &amp; Runway Months', 'CAC/LTV Unit Economics']
    },
    {
      name: 'Operations Agent',
      sub: 'SOPs &amp; Scaling',
      color: '#7c3aed',
      bg: '#faf5ff',
      border: '#c084fc',
      tasks: ['Core SOP Workflows', 'Milestone Execution Plan', 'Tech Stack Architecture', 'Operational Risk Matrix']
    },
    {
      name: 'Go-To-Market',
      sub: 'Acquisition &amp; Launch',
      color: '#db2777',
      bg: '#fdf2f8',
      border: '#f472b6',
      tasks: ['Channel Distribution Mix', '30/60/90 Day Launch Plan', 'Target CAC Thresholds', 'Referral Loop Dynamics']
    }
  ];

  const agentWidth = 226;
  const startAgX = 60;
  const agGap = 24;
  const agY = 255;

  agents.forEach((ag, idx) => {
    const x = startAgX + idx * (agentWidth + agGap);
    svg += `
    <g transform="translate(${x}, ${agY})" filter="url(#shadow-sm)">
      <rect width="${agentWidth}" height="280" rx="10" fill="#ffffff" stroke="${ag.border}" stroke-width="2" />
      <rect x="0" y="0" width="${agentWidth}" height="8" rx="4" fill="${ag.color}" />
      
      <g transform="translate(14, 22)">
        <rect x="0" y="0" width="30" height="30" rx="6" fill="${ag.bg}" />
        <text x="15" y="20" fill="${ag.color}" font-size="13" font-weight="800" text-anchor="middle">A${idx + 1}</text>
        <text x="38" y="16" fill="#0f172a" font-size="12" font-weight="700">${ag.name}</text>
        <text x="38" y="30" fill="#64748b" font-size="10.5">${ag.sub}</text>
      </g>

      <line x1="14" y1="62" x2="${agentWidth - 14}" y2="62" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(14, 76)">
        ${ag.tasks.map((task, tIdx) => `
          <g transform="translate(0, ${tIdx * 45})">
            <rect width="${agentWidth - 28}" height="36" rx="5" fill="${ag.bg}" stroke="${ag.border}" stroke-width="0.8" />
            <circle cx="10" cy="18" r="3.5" fill="${ag.color}" />
            <text x="20" y="22" fill="#1e293b" font-size="10" font-weight="500">${task}</text>
          </g>
        `).join('')}
      </g>
    </g>
    `;
  });

  svg += `
  <g transform="translate(800, 535)">
    ${[-590, -354, -118, 118, 354, 590].map(x => `
      <line x1="${x}" y1="0" x2="${x}" y2="25" stroke="#475569" stroke-width="1.5" />
    `).join('')}
    <line x1="-590" y1="25" x2="590" y2="25" stroke="#475569" stroke-width="1.5" />
    <line x1="0" y1="25" x2="0" y2="55" stroke="#4338ca" stroke-width="3" marker-end="url(#arrow-purple)" />
    <rect x="-95" y="32" width="190" height="20" rx="4" fill="#ede9fe" stroke="#818cf8" stroke-width="1" />
    <text x="0" y="46" fill="#4338ca" font-size="10" font-weight="700" text-anchor="middle">STRICT JSON SCHEMA AGGREGATION</text>
  </g>

  <g transform="translate(60, 600)" filter="url(#shadow-md)">
    <rect width="1480" height="150" rx="12" fill="#1e1b4b" stroke="#6366f1" stroke-width="2" />
    <g transform="translate(30, 24)">
      <rect x="0" y="0" width="46" height="46" rx="8" fill="#4338ca" />
      <text x="23" y="30" fill="#ffffff" font-size="20" font-weight="800" text-anchor="middle">VC</text>
      
      <text x="64" y="20" fill="#ffffff" font-size="16" font-weight="800">SUPERVISING EXECUTIVE VC SYNTHESIS AGENT &amp; BOUNDS AUDITOR</text>
      <text x="64" y="40" fill="#c7d2fe" font-size="12">
        Cross-examines all 6 specialist outputs for mathematical integrity, risk alignment, and statutory feasibility.
      </text>

      <g transform="translate(64, 60)">
        <g transform="translate(0, 0)">
          <rect width="400" height="45" rx="6" fill="#312e81" stroke="#4338ca" stroke-width="1" />
          <text x="14" y="18" fill="#38bdf8" font-size="11" font-weight="700">1. Cross-Agent Consistency Audit</text>
          <text x="14" y="33" fill="#cbd5e1" font-size="10">Verifies marketing CAC budget matches top-line revenue pace</text>
        </g>
        <g transform="translate(430, 0)">
          <rect width="400" height="45" rx="6" fill="#312e81" stroke="#4338ca" stroke-width="1" />
          <text x="14" y="18" fill="#38bdf8" font-size="11" font-weight="700">2. Deterministic Financial Bounds Check</text>
          <text x="14" y="33" fill="#cbd5e1" font-size="10">Overrides contradictory LLM figures; bounds burn rate &gt; 0</text>
        </g>
        <g transform="translate(860, 0)">
          <rect width="460" height="45" rx="6" fill="#312e81" stroke="#4338ca" stroke-width="1" />
          <text x="14" y="18" fill="#38bdf8" font-size="11" font-weight="700">3. AI Startup Score™ Formulation</text>
          <text x="14" y="33" fill="#cbd5e1" font-size="10">Computes 6-dimension weighted radar score (0-100 scale)</text>
        </g>
      </g>
    </g>
  </g>

  <g transform="translate(60, 775)">
    <rect width="1480" height="135" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <g transform="translate(25, 20)">
      <text x="0" y="18" fill="#0f172a" font-size="14" font-weight="700">Synthesized Enterprise Outputs (Sub-10s Total Turnaround):</text>
      
      <g transform="translate(0, 36)">
        <rect width="330" height="58" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1" />
        <text x="14" y="24" fill="#1e40af" font-size="12" font-weight="700">16-Part Business DNA Dossier</text>
        <text x="14" y="42" fill="#64748b" font-size="10.5">Stored encrypted with founder's DEK in Postgres</text>
      </g>

      <g transform="translate(360, 36)">
        <rect width="330" height="58" rx="6" fill="#ffffff" stroke="#6ee7b7" stroke-width="1" />
        <text x="14" y="24" fill="#065f46" font-size="12" font-weight="700">AI Startup Score™ Dashboard</text>
        <text x="14" y="42" fill="#64748b" font-size="10.5">87/100 Investor Readiness Rating &amp; Radar Gauges</text>
      </g>

      <g transform="translate(720, 36)">
        <rect width="330" height="58" rx="6" fill="#ffffff" stroke="#fcd34d" stroke-width="1" />
        <text x="14" y="24" fill="#92400e" font-size="12" font-weight="700">12-Slide Pitch Deck Generator</text>
        <text x="14" y="42" fill="#64748b" font-size="10.5">Auto-generated PowerPoint (.pptx) &amp; Vector PDF</text>
      </g>

      <g transform="translate(1080, 36)">
        <rect width="350" height="58" rx="6" fill="#ffffff" stroke="#f472b6" stroke-width="1" />
        <text x="14" y="24" fill="#9f1239" font-size="12" font-weight="700">Verifiable Ownership Certificate</text>
        <text x="14" y="42" fill="#64748b" font-size="10.5">SHA-256 Provenance &amp; RFC 3161 TSA Receipt</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig4_multi_agent_pipeline', svg };
}

// 5. Fig 5 / Fig 6.7: Level-0 Context Data Flow Diagram (DFD) & Workflow
function generateDFDWorkflow() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'Level 0 Context DFD');
  svg += renderHeader(
    width,
    'VentureForge AI — Level 0 Context Data Flow Diagram (DFD)',
    'Data Principal Boundaries, Cryptographic Processes, Immutable Storage Vaults, and External Verification Entities',
    'FIGURE 6.7 / FIG. 4'
  );

  svg += `
  <g transform="translate(60, 240)" filter="url(#shadow-md)">
    <rect width="240" height="420" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2.5" />
    <rect x="0" y="0" width="240" height="40" rx="12" fill="#2563eb" />
    <path d="M 0 25 L 240 25 L 240 40 L 0 40 Z" fill="#2563eb" />
    <text x="120" y="26" fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">FOUNDER USER (DATA PRINCIPAL)</text>

    <g transform="translate(20, 60)">
      <circle cx="100" cy="40" r="30" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" />
      <text x="100" y="48" fill="#2563eb" font-size="24" font-weight="700" text-anchor="middle">👤</text>

      <text x="100" y="105" fill="#0f172a" font-size="13" font-weight="700" text-anchor="middle">Enterprise Founder</text>
      <text x="100" y="125" fill="#64748b" font-size="11" text-anchor="middle">Role: MSME / Entrepreneur</text>

      <line x1="10" y1="145" x2="190" y2="145" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(0, 160)">
        <text x="0" y="14" fill="#0f172a" font-size="11" font-weight="600">INPUT ACTIONS:</text>
        <text x="0" y="32" fill="#475569" font-size="10.5">• Concept text submission</text>
        <text x="0" y="48" fill="#475569" font-size="10.5">• DPDP Act explicit consent</text>
        <text x="0" y="64" fill="#475569" font-size="10.5">• Budget &amp; sector constraints</text>

        <text x="0" y="96" fill="#0f172a" font-size="11" font-weight="600">RECEIVED ARTIFACTS:</text>
        <text x="0" y="114" fill="#2563eb" font-size="10.5">• Proof Certificate (SHA-256)</text>
        <text x="0" y="130" fill="#2563eb" font-size="10.5">• 16-Section Blueprint</text>
        <text x="0" y="146" fill="#2563eb" font-size="10.5">• Vector Pitch Deck (PPTX)</text>
      </g>
    </g>
  </g>

  <g transform="translate(360, 130)">
    <rect width="880" height="640" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="8,6" />
    <rect x="20" y="15" width="260" height="26" rx="6" fill="#0f172a" />
    <text x="150" y="32" fill="#38bdf8" font-size="11" font-weight="700" text-anchor="middle">VENTUREFORGE AI SOVEREIGN BOUNDARY</text>

    <!-- Process 1.0 -->
    <g transform="translate(40, 70)" filter="url(#shadow-sm)">
      <rect width="360" height="110" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2" />
      <rect x="0" y="0" width="360" height="26" rx="10" fill="#eff6ff" />
      <path d="M 0 15 L 360 15 L 360 26 L 0 26 Z" fill="#eff6ff" />
      <text x="14" y="18" fill="#1d4ed8" font-size="11" font-weight="800">PROCESS 1.0: AUTH &amp; CONSENT GATEWAY</text>
      <g transform="translate(14, 44)">
        <text x="0" y="12" fill="#0f172a" font-size="12" font-weight="700">JOSE JWT Authentication &amp; DPDP Check</text>
        <text x="0" y="30" fill="#64748b" font-size="10.5">Validates founder session. Enforces DPDP consent registry</text>
        <text x="0" y="46" fill="#2563eb" font-size="10" font-weight="600">Rejects request if affirmative consent missing.</text>
      </g>
    </g>

    <!-- Process 2.0 -->
    <g transform="translate(480, 70)" filter="url(#shadow-sm)">
      <rect width="360" height="110" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="2" />
      <rect x="0" y="0" width="360" height="26" rx="10" fill="#ecfdf5" />
      <path d="M 0 15 L 360 15 L 360 26 L 0 26 Z" fill="#ecfdf5" />
      <text x="14" y="18" fill="#047857" font-size="11" font-weight="800">PROCESS 2.0: PROVENANCE HASHING &amp; ANCHOR</text>
      <g transform="translate(14, 44)">
        <text x="0" y="12" fill="#0f172a" font-size="12" font-weight="700">Canonical SHA-256 &amp; TSA Anchoring</text>
        <text x="0" y="30" fill="#64748b" font-size="10.5">Generates canonical concept hash; dispatches async anchor</text>
        <text x="0" y="46" fill="#059669" font-size="10" font-weight="600">Issues tamper-proof Proof-of-Submission Certificate.</text>
      </g>
    </g>

    <!-- Data Stores in Middle -->
    <g transform="translate(40, 230)">
      <g transform="translate(0, 0)">
        <rect width="250" height="55" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="35" y1="0" x2="35" y2="55" stroke="#64748b" stroke-width="1.5" />
        <text x="17" y="33" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">D1</text>
        <text x="46" y="24" fill="#0f172a" font-size="11" font-weight="700">consent_records</text>
        <text x="46" y="40" fill="#64748b" font-size="9.5">DPDP Consent timestamps &amp; scope</text>
      </g>

      <g transform="translate(280, 0)">
        <rect width="260" height="55" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="35" y1="0" x2="35" y2="55" stroke="#64748b" stroke-width="1.5" />
        <text x="17" y="33" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">D2</text>
        <text x="46" y="24" fill="#0f172a" font-size="11" font-weight="700">submission_proofs</text>
        <text x="46" y="40" fill="#64748b" font-size="9.5">SHA-256 hashes &amp; TSA receipts</text>
      </g>

      <g transform="translate(570, 0)">
        <rect width="240" height="55" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
        <line x1="35" y1="0" x2="35" y2="55" stroke="#64748b" stroke-width="1.5" />
        <text x="17" y="33" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">D3</text>
        <text x="46" y="24" fill="#0f172a" font-size="11" font-weight="700">ideas (Encrypted)</text>
        <text x="46" y="40" fill="#64748b" font-size="9.5">AES-256-GCM ciphertext + DEK</text>
      </g>
    </g>

    <!-- Process 3.0 -->
    <g transform="translate(40, 335)" filter="url(#shadow-sm)">
      <rect width="360" height="110" rx="10" fill="#ffffff" stroke="#f59e0b" stroke-width="2" />
      <rect x="0" y="0" width="360" height="26" rx="10" fill="#fffbeb" />
      <path d="M 0 15 L 360 15 L 360 26 L 0 26 Z" fill="#fffbeb" />
      <text x="14" y="18" fill="#b45309" font-size="11" font-weight="800">PROCESS 3.0: DUAL-KEY ENVELOPE ENCRYPTION</text>
      <g transform="translate(14, 44)">
        <text x="0" y="12" fill="#0f172a" font-size="12" font-weight="700">AES-256-GCM Per-User DEK Cipher</text>
        <text x="0" y="30" fill="#64748b" font-size="10.5">Encrypts concept body with fresh ephemeral 256-bit DEK</text>
        <text x="0" y="46" fill="#b45309" font-size="10" font-weight="600">Wraps DEK with Master KEK; writes blob to Vault.</text>
      </g>
    </g>

    <!-- Process 4.0 -->
    <g transform="translate(480, 335)" filter="url(#shadow-sm)">
      <rect width="360" height="110" rx="10" fill="#ffffff" stroke="#a855f7" stroke-width="2" />
      <rect x="0" y="0" width="360" height="26" rx="10" fill="#faf5ff" />
      <path d="M 0 15 L 360 15 L 360 26 L 0 26 Z" fill="#faf5ff" />
      <text x="14" y="18" fill="#7e22ce" font-size="11" font-weight="800">PROCESS 4.0: MULTI-AGENT INFERENCE QUEUE</text>
      <g transform="translate(14, 44)">
        <text x="0" y="12" fill="#0f172a" font-size="12" font-weight="700">BullMQ Async Parallel Workers</text>
        <text x="0" y="30" fill="#64748b" font-size="10.5">Dispatches job across 7 agents with zero external egress</text>
        <text x="0" y="46" fill="#7e22ce" font-size="10" font-weight="600">SLM inference: Qwen3-4B / DeepSeek-R1.</text>
      </g>
    </g>

    <!-- Process 5.0 (Bottom) -->
    <g transform="translate(180, 495)" filter="url(#shadow-sm)">
      <rect width="520" height="115" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="2" />
      <g transform="translate(20, 16)">
        <text x="0" y="16" fill="#ffffff" font-size="13" font-weight="800">PROCESS 5.0: SUPERVISING VC SYNTHESIS &amp; DOSSIER COMPILER</text>
        <text x="0" y="34" fill="#c7d2fe" font-size="11">Verifies deterministic mathematical bounds; compiles 16-section Business DNA.</text>
        <text x="0" y="50" fill="#818cf8" font-size="11">Calculates AI Startup Score™ (87/100); formats PDF / PPTX exports.</text>
        <g transform="translate(0, 64)">
          <rect width="480" height="24" rx="4" fill="#312e81" />
          <text x="240" y="16" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">EMITS ENCRYPTED REPORT TO D4 &amp; CLIENT DASHBOARD</text>
        </g>
      </g>
    </g>
  </g>

  <g transform="translate(1300, 170)" filter="url(#shadow-md)">
    <rect width="240" height="220" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2" />
    <rect x="0" y="0" width="240" height="36" rx="12" fill="#7c3aed" />
    <path d="M 0 20 L 240 20 L 240 36 L 0 36 Z" fill="#7c3aed" />
    <text x="120" y="24" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">EXTERNAL TSA / LEDGER</text>
    <g transform="translate(16, 52)">
      <text x="0" y="16" fill="#0f172a" font-size="12" font-weight="700">OpenTimestamps / RFC 3161</text>
      <text x="0" y="36" fill="#475569" font-size="10.5">• Public calendar servers</text>
      <text x="0" y="54" fill="#475569" font-size="10.5">• Bitcoin Merkle tree anchor</text>
      <text x="0" y="72" fill="#475569" font-size="10.5">• Immutable Unix epoch stamp</text>
      <text x="0" y="90" fill="#475569" font-size="10.5">• Zero raw concept disclosure</text>
      <rect x="0" y="115" width="208" height="24" rx="4" fill="#f3e8ff" />
      <text x="104" y="131" fill="#7e22ce" font-size="10" font-weight="700" text-anchor="middle">CRYPTOGRAPHIC ANCHOR</text>
    </g>
  </g>

  <g transform="translate(1300, 480)" filter="url(#shadow-md)">
    <rect width="240" height="220" rx="12" fill="#ffffff" stroke="#059669" stroke-width="2" />
    <rect x="0" y="0" width="240" height="36" rx="12" fill="#059669" />
    <path d="M 0 20 L 240 20 L 240 36 L 0 36 Z" fill="#059669" />
    <text x="120" y="24" fill="#ffffff" font-size="12" font-weight="700" text-anchor="middle">DATA PROTECTION OFFICER</text>
    <g transform="translate(16, 52)">
      <text x="0" y="16" fill="#0f172a" font-size="12" font-weight="700">Audit &amp; Compliance Portal</text>
      <text x="0" y="36" fill="#475569" font-size="10.5">• Inspect access_logs</text>
      <text x="0" y="54" fill="#475569" font-size="10.5">• Right to Erasure execution</text>
      <text x="0" y="72" fill="#475569" font-size="10.5">• DPDP Act 72-hour breach log</text>
      <text x="0" y="90" fill="#475569" font-size="10.5">• DEK Crypto-shredding audit</text>
      <rect x="0" y="115" width="208" height="24" rx="4" fill="#ecfdf5" />
      <text x="104" y="131" fill="#065f46" font-size="10" font-weight="700" text-anchor="middle">STATUTORY REGISTRY</text>
    </g>
  </g>

  <g transform="translate(300, 310)">
    <line x1="0" y1="0" x2="100" y2="-60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow-blue)" />
    <rect x="15" y="-45" width="120" height="18" rx="3" fill="#ffffff" stroke="#93c5fd" />
    <text x="75" y="-32" fill="#1d4ed8" font-size="8.5" font-weight="600" text-anchor="middle">1. Idea Submission</text>
  </g>

  <g transform="translate(300, 500)">
    <line x1="240" y1="120" x2="0" y2="0" stroke="#059669" stroke-width="2" marker-end="url(#arrow-emerald)" />
    <rect x="80" y="50" width="130" height="18" rx="3" fill="#ffffff" stroke="#6ee7b7" />
    <text x="145" y="63" fill="#047857" font-size="8.5" font-weight="600" text-anchor="middle">2. Proof Cert &amp; Dossier</text>
  </g>

  <g transform="translate(1200, 240)">
    <line x1="0" y1="0" x2="100" y2="0" stroke="#7c3aed" stroke-width="2" marker-end="url(#arrow-purple)" />
    <rect x="10" y="-18" width="90" height="16" rx="3" fill="#ffffff" stroke="#c084fc" />
    <text x="55" y="-6" fill="#7c3aed" font-size="8.5" font-weight="600" text-anchor="middle">SHA-256 Hash</text>

    <line x1="100" y1="20" x2="0" y2="20" stroke="#7c3aed" stroke-width="2" marker-end="url(#arrow-purple)" />
    <rect x="10" y="24" width="90" height="16" rx="3" fill="#ffffff" stroke="#c084fc" />
    <text x="55" y="36" fill="#7c3aed" font-size="8.5" font-weight="600" text-anchor="middle">TSA Receipt</text>
  </g>

  <g transform="translate(1240, 580)">
    <line x1="60" y1="0" x2="0" y2="0" stroke="#059669" stroke-width="2" marker-end="url(#arrow-emerald)" />
    <rect x="5" y="-18" width="90" height="16" rx="3" fill="#ffffff" stroke="#6ee7b7" />
    <text x="50" y="-6" fill="#047857" font-size="8.5" font-weight="600" text-anchor="middle">Audit Queries</text>
  </g>

  <g transform="translate(60, 805)">
    <rect width="${width - 120}" height="55" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
    <g transform="translate(30, 20)">
      <circle cx="10" cy="8" r="6" fill="#2563eb" />
      <text x="24" y="12" fill="#0f172a" font-size="12" font-weight="700">DFD Standards:</text>
      <text x="125" y="12" fill="#475569" font-size="11.5">Yourdon &amp; Coad notation. External entities depicted in solid blue/green rectangles; central microservice processes numbered 1.0–5.0; open-ended datastores D1–D3.</text>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig5_sequence_dfd_workflow', svg };
}

// 6. Fig 6 / Fig 6.5: Indian Business Formation & Statutory Decision Tree
function generateStatutoryDecisionTree() {
  const width = 1600;
  const height = 950;
  let svg = SVG_HEADER(width, height, 'Statutory Decision Tree');
  svg += renderHeader(
    width,
    'Indian Business Formation &amp; DPDP Act 2023 Statutory Decision Tree',
    'Algorithm for MCA Corporate Entity Selection (Pvt Ltd vs LLP vs OPC), Statutory Cost Modeling, and Privacy Compliance Roadmap',
    'FIGURE 6.5'
  );

  svg += `
  <g transform="translate(620, 125)" filter="url(#shadow-md)">
    <rect width="360" height="85" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
    <g transform="translate(18, 18)">
      <rect x="0" y="0" width="80" height="18" rx="3" fill="#1e293b" />
      <text x="40" y="13" fill="#38bdf8" font-size="9.5" font-weight="700" text-anchor="middle">ROOT INPUT</text>
      <text x="92" y="14" fill="#ffffff" font-size="13.5" font-weight="700">Founder Capital &amp; Liability Criteria</text>
      <text x="0" y="38" fill="#94a3b8" font-size="11">Inputs: Founder count, capital scale, foreign FDI intent, risk tolerance.</text>
      <text x="0" y="52" fill="#38bdf8" font-size="10" font-weight="600">Decision Branch: Single vs Multiple Co-founders</text>
    </g>
  </g>

  <g transform="translate(800, 210)">
    <line x1="0" y1="0" x2="0" y2="30" stroke="#0284c7" stroke-width="2" />
    <line x1="-420" y1="30" x2="420" y2="30" stroke="#0284c7" stroke-width="2" />
    
    <line x1="-420" y1="30" x2="-420" y2="60" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow-blue)" />
    <line x1="0" y1="30" x2="0" y2="60" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow-blue)" />
    <line x1="420" y1="30" x2="420" y2="60" stroke="#0284c7" stroke-width="2" marker-end="url(#arrow-blue)" />

    <rect x="-485" y="38" width="130" height="18" rx="3" fill="#e0f2fe" />
    <text x="-420" y="51" fill="#0369a1" font-size="9.5" font-weight="700" text-anchor="middle">1 CO-FOUNDER (SOLO)</text>

    <rect x="-85" y="38" width="170" height="18" rx="3" fill="#e0f2fe" />
    <text x="0" y="51" fill="#0369a1" font-size="9.5" font-weight="700" text-anchor="middle">2+ CO-FOUNDERS / BOOTSTRAP</text>

    <rect x="350" y="38" width="140" height="18" rx="3" fill="#e0f2fe" />
    <text x="420" y="51" fill="#0369a1" font-size="9.5" font-weight="700" text-anchor="middle">EQUITY / VC SEEKING</text>
  </g>
  `;

  const entities = [
    {
      x: 140,
      title: 'One Person Company (OPC)',
      badge: 'BOOTSTRAPPED SOLO',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      details: [
        'Limited liability with single shareholder',
        'Nominee director mandatory under MCA rules',
        'Conversion mandatory if turnover &gt; ₹2 Crore',
        'Official ROC Cost: ~₹7,000 – ₹11,000',
        'Annual Compliance: Moderate (Form AOC-4)'
      ],
      idealFor: 'Solo founders wanting corporate shield without partner overhead.'
    },
    {
      x: 600,
      title: 'Limited Liability Partnership (LLP)',
      badge: 'PROFESSIONAL / SERVICES',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      details: [
        'Partnership shield with lower compliance burden',
        'No dividend distribution tax (pass-through)',
        'FDI allowed under 100% automatic route (most sectors)',
        'Official ROC Cost: ~₹8,500 – ₹13,000',
        'Audit exempt if turnover &lt; ₹40L &amp; capital &lt; ₹25L'
      ],
      idealFor: 'Bootstrapped agencies, service tech, multi-founder consultancies.'
    },
    {
      x: 1060,
      title: 'Private Limited Company (Pvt Ltd)',
      badge: 'VENTURE SCALE / INVESTOR READY',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      details: [
        'Standard entity for VC funding &amp; ESOP issuance',
        'Distinct legal entity, transferable equity shares',
        'Mandatory statutory audit regardless of turnover',
        'Official ROC Filing Cost: ~₹14,500 – ₹22,000',
        'Eligible for Startup India DPIIT 80-IAC tax holiday'
      ],
      idealFor: 'Scalable tech ventures seeking angel/seed/VC venture financing.'
    }
  ];

  entities.forEach(ent => {
    svg += `
    <g transform="translate(${ent.x}, 275)" filter="url(#shadow-md)">
      <rect width="400" height="350" rx="10" fill="#ffffff" stroke="${ent.border}" stroke-width="2" />
      <rect x="0" y="0" width="400" height="36" rx="10" fill="${ent.bg}" />
      <path d="M 0 20 L 400 20 L 400 36 L 0 36 Z" fill="${ent.bg}" />
      
      <text x="16" y="24" fill="${ent.color}" font-size="13" font-weight="800">${ent.title}</text>
      <rect x="250" y="8" width="140" height="20" rx="3" fill="#ffffff" stroke="${ent.border}" stroke-width="1" />
      <text x="320" y="22" fill="${ent.color}" font-size="8.5" font-weight="700" text-anchor="middle">${ent.badge}</text>

      <g transform="translate(16, 52)">
        <text x="0" y="14" fill="#0f172a" font-size="11.5" font-weight="700">STATUTORY CRITERIA:</text>
        ${ent.details.map((d, i) => `
          <g transform="translate(0, ${26 + i * 38})">
            <rect width="368" height="30" rx="4" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8" />
            <circle cx="10" cy="15" r="3" fill="${ent.color}" />
            <text x="20" y="19" fill="#334155" font-size="10.5" font-weight="500">${d}</text>
          </g>
        `).join('')}

        <g transform="translate(0, 225)">
          <rect width="368" height="42" rx="4" fill="${ent.bg}" stroke="${ent.border}" stroke-width="1" />
          <text x="10" y="16" fill="${ent.color}" font-size="9.5" font-weight="700">RECOMMENDED FOR:</text>
          <text x="10" y="32" fill="#334155" font-size="9.5">${ent.idealFor}</text>
        </g>
      </g>
    </g>
    `;
  });

  svg += `
  <g transform="translate(140, 650)">
    <rect width="1320" height="240" rx="12" fill="#0f172a" />
    <g transform="translate(30, 24)">
      <rect x="0" y="0" width="180" height="22" rx="4" fill="#1e293b" />
      <text x="90" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">STATUTORY MANDATES</text>
      <text x="195" y="16" fill="#ffffff" font-size="15" font-weight="700">Statutory Tax Calendar &amp; DPDP Act 2023 Privacy Roadmap</text>

      <g transform="translate(0, 40)">
        <g transform="translate(0, 0)">
          <rect width="395" height="145" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <text x="16" y="24" fill="#38bdf8" font-size="12" font-weight="700">MCA Corporate Filings</text>
          <text x="16" y="46" fill="#cbd5e1" font-size="11">• Form SPICe+ (INC-32) for instant incorporation</text>
          <text x="16" y="66" fill="#cbd5e1" font-size="11">• Form INC-20A (Commencement of Business: 180 days)</text>
          <text x="16" y="86" fill="#cbd5e1" font-size="11">• Form AOC-4 (Financials) &amp; MGT-7 (Annual Return)</text>
          <text x="16" y="106" fill="#cbd5e1" font-size="11">• Statutory Auditor appointment (ADT-1 within 30 days)</text>
          <text x="16" y="126" fill="#38bdf8" font-size="10" font-weight="600">ROC Penalty for non-filing: ₹100/day ongoing</text>
        </g>

        <g transform="translate(425, 0)">
          <rect width="395" height="145" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <text x="16" y="24" fill="#34d399" font-size="12" font-weight="700">GST &amp; Direct Taxation</text>
          <text x="16" y="46" fill="#cbd5e1" font-size="11">• Mandatory GST if turnover &gt; ₹40L (goods) / ₹20L (services)</text>
          <text x="16" y="66" fill="#cbd5e1" font-size="11">• Monthly GSTR-1 (Outward supplies) by 11th</text>
          <text x="16" y="86" fill="#cbd5e1" font-size="11">• Monthly GSTR-3B (Summary return) by 20th</text>
          <text x="16" y="106" fill="#cbd5e1" font-size="11">• Quarterly Advance Tax (15th Jun / Sep / Dec / Mar)</text>
          <text x="16" y="126" fill="#34d399" font-size="10" font-weight="600">DPIIT Section 80-IAC 3-Year 100% Tax Exemption</text>
        </g>

        <g transform="translate(850, 0)">
          <rect width="405" height="145" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1" />
          <text x="16" y="24" fill="#f472b6" font-size="12" font-weight="700">DPDP Act 2023 Compliance</text>
          <text x="16" y="46" fill="#cbd5e1" font-size="11">• Explicit itemized consent notice before processing</text>
          <text x="16" y="66" fill="#cbd5e1" font-size="11">• Right to Grievance Redressal mechanism (72h SLA)</text>
          <text x="16" y="86" fill="#cbd5e1" font-size="11">• Right to Erasure: DEK crypto-shredding protocol</text>
          <text x="16" y="106" fill="#cbd5e1" font-size="11">• Age verification gate for children personal data</text>
          <text x="16" y="126" fill="#f472b6" font-size="10" font-weight="600">Statutory penalty: up to ₹250 Cr for significant breach</text>
        </g>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig6_statutory_decision_tree', svg };
}

// 7. Fig 7 / Fig 3.1: Legacy Monolithic AI vs Sovereign VentureForge Architecture
function generateLegacyVsVentureForge() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'Architecture Comparison');
  svg += renderHeader(
    width,
    'Comparative Analysis: Legacy Public Cloud LLMs vs Sovereign VentureForge AI',
    'Architectural Dichotomy: Public Model Data Exposure vs Cryptographic Zero-Egress Air-Gapped Multi-Agent Intelligence',
    'FIGURE 3.1 / TABLE I'
  );

  svg += `
  <g transform="translate(60, 125)" filter="url(#shadow-md)">
    <rect width="710" height="710" rx="12" fill="#fff5f5" stroke="#fca5a5" stroke-width="2" />
    <rect x="0" y="0" width="710" height="42" rx="12" fill="#991b1b" />
    <path d="M 0 25 L 710 25 L 710 42 L 0 42 Z" fill="#991b1b" />
    <text x="24" y="27" fill="#ffffff" font-size="13" font-weight="800">LEGACY PARADIGM: MONOLITHIC PUBLIC CLOUD LLM (CHATGPT, CLAUDE WEB)</text>

    <g transform="translate(35, 65)">
      <g transform="translate(0, 0)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5" />
        <text x="18" y="26" fill="#991b1b" font-size="13" font-weight="700">1. Raw Founder Concept Input</text>
        <text x="18" y="44" fill="#64748b" font-size="11">Proprietary business secrets entered into browser chat prompt without legal notice.</text>
      </g>

      <path d="M 320 60 L 320 85" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-slate)" />

      <g transform="translate(0, 85)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5" />
        <text x="18" y="26" fill="#991b1b" font-size="13" font-weight="700">2. Transmitted in Plaintext Across Public Internet</text>
        <text x="18" y="44" fill="#64748b" font-size="11">No canonical hashing, no prior-art timestamp anchoring, zero cryptographic ownership proof.</text>
      </g>

      <path d="M 320 145 L 320 170" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-slate)" />

      <g transform="translate(0, 170)">
        <rect width="640" height="70" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="2" />
        <text x="18" y="26" fill="#7f1d1d" font-size="13" font-weight="800">3. Multi-Tenant Cloud Model Ingestion (DATA EXFILTRATION)</text>
        <text x="18" y="44" fill="#991b1b" font-size="11">Concept text ingested into future model training corpora. Third-party cloud retains raw business logic.</text>
        <text x="18" y="58" fill="#b91c1c" font-size="10" font-weight="700">VIOLATION: Zero DPDP Act 2023 Consent or Purpose Limitation</text>
      </g>

      <path d="M 320 240 L 320 265" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-slate)" />

      <g transform="translate(0, 265)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5" />
        <text x="18" y="26" fill="#991b1b" font-size="13" font-weight="700">4. Single-Prompt Monolithic Generation</text>
        <text x="18" y="44" fill="#64748b" font-size="11">One unstructured prompt attempts to calculate cash flow, interpret ROC laws, and size TAM.</text>
      </g>

      <path d="M 320 325 L 320 350" stroke="#ef4444" stroke-width="2" marker-end="url(#arrow-slate)" />

      <g transform="translate(0, 350)">
        <rect width="640" height="70" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5" />
        <text x="18" y="26" fill="#991b1b" font-size="13" font-weight="700">5. Hallucinated &amp; Contradictory Output</text>
        <text x="18" y="44" fill="#64748b" font-size="11">Severe financial drift: revenue mismatches CAC; hallucinates US legal codes instead of Indian MCA/GST.</text>
        <text x="18" y="58" fill="#b91c1c" font-size="10" font-weight="600">Statutory Compliance Precision: 41.2% | Financial Consistency: 62.0%</text>
      </g>

      <g transform="translate(0, 445)">
        <rect width="640" height="175" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5" />
        <text x="18" y="26" fill="#991b1b" font-size="12.5" font-weight="800">SYSTEMIC FAILURES OF EXISTING TOOLS:</text>
        
        <text x="18" y="50" fill="#7f1d1d" font-size="11">• ❌ Trade secret leakage into public AI training datasets</text>
        <text x="18" y="72" fill="#7f1d1d" font-size="11">• ❌ Zero legal ownership proof or RFC 3161 prior-art timestamp</text>
        <text x="18" y="94" fill="#7f1d1d" font-size="11">• ❌ Rampant hallucination on Indian MCA filings &amp; DPDP compliance</text>
        <text x="18" y="116" fill="#7f1d1d" font-size="11">• ❌ Negative burn rates &amp; mathematically contradictory P&amp;L</text>
        <text x="18" y="138" fill="#7f1d1d" font-size="11">• ❌ High recurring cloud API bills ($20-$50/month per seat)</text>
        <text x="18" y="160" fill="#7f1d1d" font-size="11">• ❌ No exportable investor pitch deck or financial scenario digital twin</text>
      </g>
    </g>
  </g>

  <g transform="translate(830, 125)" filter="url(#shadow-md)">
    <rect width="710" height="710" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2" />
    <rect x="0" y="0" width="710" height="42" rx="12" fill="#065f46" />
    <path d="M 0 25 L 710 25 L 710 42 L 0 42 Z" fill="#065f46" />
    <text x="24" y="27" fill="#ffffff" font-size="13" font-weight="800">PROPOSED PARADIGM: VENTUREFORGE AI SOVEREIGN ARCHITECTURE</text>

    <g transform="translate(35, 65)">
      <g transform="translate(0, 0)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5" />
        <text x="18" y="26" fill="#065f46" font-size="13" font-weight="700">1. Granular DPDP Consent &amp; Normalization</text>
        <text x="18" y="44" fill="#475569" font-size="11">Explicit itemized consent notice; canonical UTF-8 text sanitization.</text>
      </g>

      <path d="M 320 60 L 320 85" stroke="#10b981" stroke-width="2" marker-end="url(#arrow-emerald)" />

      <g transform="translate(0, 85)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5" />
        <text x="18" y="26" fill="#065f46" font-size="13" font-weight="700">2. SHA-256 Hashing &amp; RFC 3161 Anchor</text>
        <text x="18" y="44" fill="#475569" font-size="11">Concept digest anchored to public calendar ledgers; instant tamper-proof Proof Certificate.</text>
      </g>

      <path d="M 320 145 L 320 170" stroke="#10b981" stroke-width="2" marker-end="url(#arrow-emerald)" />

      <g transform="translate(0, 170)">
        <rect width="640" height="70" rx="8" fill="#dcfce7" stroke="#10b981" stroke-width="2" />
        <text x="18" y="26" fill="#064e3b" font-size="13" font-weight="800">3. AES-256-GCM Envelope Encryption (ZERO DATA LEAKAGE)</text>
        <text x="18" y="44" fill="#047857" font-size="11">Per-user ephemeral DEK wrapped by master KEK. Unencrypted text never touches persistent disk.</text>
        <text x="18" y="58" fill="#047857" font-size="10" font-weight="700">GUARANTEE: Air-Gapped Local SLM Host (Zero Outbound Egress)</text>
      </g>

      <path d="M 320 240 L 320 265" stroke="#10b981" stroke-width="2" marker-end="url(#arrow-emerald)" />

      <g transform="translate(0, 265)">
        <rect width="640" height="60" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5" />
        <text x="18" y="26" fill="#065f46" font-size="13" font-weight="700">4. Asynchronous 7-Agent Parallel Orchestrator</text>
        <text x="18" y="44" fill="#475569" font-size="11">Dedicated micro-agents (Market, Legal, Finance, Ops, GTM) run concurrently via BullMQ.</text>
      </g>

      <path d="M 320 325 L 320 350" stroke="#10b981" stroke-width="2" marker-end="url(#arrow-emerald)" />

      <g transform="translate(0, 350)">
        <rect width="640" height="70" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5" />
        <text x="18" y="26" fill="#065f46" font-size="13" font-weight="700">5. Supervising VC Synthesis &amp; Bounds Enforcement</text>
        <text x="18" y="44" fill="#475569" font-size="11">Deterministic validation formulas bound financial P&amp;L; synthesizes 16-section Business DNA.</text>
        <text x="18" y="58" fill="#047857" font-size="10" font-weight="600">Statutory Compliance Precision: 98.2% | Financial Consistency: 96.4%</text>
      </g>

      <g transform="translate(0, 445)">
        <rect width="640" height="175" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.5" />
        <text x="18" y="26" fill="#065f46" font-size="12.5" font-weight="800">ENGINEERING ADVANTAGES OF VENTUREFORGE AI:</text>
        
        <text x="18" y="50" fill="#047857" font-size="11">• ✔ Zero IP data leakage (Complete data sovereignty &amp; local quantized SLMs)</text>
        <text x="18" y="72" fill="#047857" font-size="11">• ✔ Verifiable Proof-of-Submission Certificate anchored via RFC 3161</text>
        <text x="18" y="94" fill="#047857" font-size="11">• ✔ Specialized Indian statutory intelligence (MCA ROC, GST, 80-IAC tax holiday)</text>
        <text x="18" y="116" fill="#047857" font-size="11">• ✔ Deterministic mathematical bounds check eliminating hallucinated finance</text>
        <text x="18" y="138" fill="#047857" font-size="11">• ✔ Turnaround in 6.8 seconds (99.9% faster than consulting baselines)</text>
        <text x="18" y="160" fill="#047857" font-size="11">• ✔ Sub-₹15 compute cost per dossier (&gt;99.9% cost reduction)</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig7_legacy_vs_ventureforge', svg };
}

// 8. Fig 8 / Table 8.3: Empirical Benchmark Outcomes Across 50 Scenarios
function generateBenchmarkCharts() {
  const width = 1600;
  const height = 950;
  let svg = SVG_HEADER(width, height, 'Benchmark Evaluation');
  svg += renderHeader(
    width,
    'Empirical Benchmark Outcomes Across 50 Enterprise Scenarios',
    'Rigorous Evaluation Across AgriTech, FinTech, HealthTech, D2C, and EdTech Sectors vs Industry Baselines',
    'TABLE 8.3 / FIG. 8'
  );

  const metrics = [
    {
      title: 'Turnaround Time for Full Dossier',
      baselineLabel: 'Traditional Consulting',
      baselineVal: '3 to 6 Weeks (~2M s)',
      aiLabel: 'Generic Cloud LLM',
      aiVal: '45.0 Seconds',
      vfLabel: 'VentureForge AI',
      vfVal: '6.8 Seconds (avg)',
      delta: '99.9% FASTER',
      color: '#2563eb',
      bg: '#eff6ff',
      bars: [
        { label: 'Traditional Advisory (Weeks)', pct: 100, text: '3 - 6 Weeks (100%)', color: '#94a3b8' },
        { label: 'Generic LLM Single-Turn', pct: 25, text: '45.0s', color: '#f59e0b' },
        { label: 'VentureForge AI (Parallel 6x)', pct: 8, text: '6.8s (99.9% Delta)', color: '#2563eb' }
      ]
    },
    {
      title: 'Statutory Compliance Precision',
      baselineLabel: 'Human Consultant',
      baselineVal: '78.5% (Surveyed)',
      aiLabel: 'Generic Cloud LLM',
      aiVal: '41.2% (Hallucinated)',
      vfLabel: 'VentureForge AI',
      vfVal: '98.2% (Audited)',
      delta: '+19.7% vs HUMAN',
      color: '#059669',
      bg: '#ecfdf5',
      bars: [
        { label: 'Generic Cloud LLM', pct: 41.2, text: '41.2% (Fails MCA/DPDP)', color: '#ef4444' },
        { label: 'Traditional Consultant', pct: 78.5, text: '78.5% (Human Review)', color: '#94a3b8' },
        { label: 'VentureForge AI Statutory Engine', pct: 98.2, text: '98.2% (Statutory Precision)', color: '#059669' }
      ]
    },
    {
      title: 'Financial Model Consistency Score',
      baselineLabel: 'Human Financial Analyst',
      baselineVal: '91.0% (Manual Model)',
      aiLabel: 'Single-Prompt LLM',
      aiVal: '62.0% (Contradictory)',
      vfLabel: 'VentureForge AI',
      vfVal: '96.4% (Bounded)',
      delta: '+34.4% vs AI',
      color: '#7c3aed',
      bg: '#faf5ff',
      bars: [
        { label: 'Single-Prompt LLM', pct: 62.0, text: '62.0% (Contradictory figures)', color: '#ef4444' },
        { label: 'Human Financial Analyst', pct: 91.0, text: '91.0% (Spreadsheet audit)', color: '#94a3b8' },
        { label: 'VentureForge Bounds Engine', pct: 96.4, text: '96.4% (Bound Verified)', color: '#7c3aed' }
      ]
    },
    {
      title: 'Cost per Enterprise Analysis',
      baselineLabel: 'Professional Advisory',
      baselineVal: '₹80,000 – ₹2,50,000',
      aiLabel: 'Commercial SaaS Prompt',
      aiVal: '₹1,500 – ₹4,000',
      vfLabel: 'VentureForge AI',
      vfVal: '&lt; ₹15 (Compute)',
      delta: '&gt; 99.9% SAVINGS',
      color: '#d97706',
      bg: '#fffbeb',
      bars: [
        { label: 'Traditional Advisory Firm', pct: 100, text: '₹1,20,000+ Average', color: '#94a3b8' },
        { label: 'Commercial SaaS Tooling', pct: 15, text: '₹2,500 / Seat', color: '#f59e0b' },
        { label: 'VentureForge AI (Air-Gapped)', pct: 2, text: '&lt; ₹15 compute (&gt;99.9% Savings)', color: '#10b981' }
      ]
    }
  ];

  const cardW = 710;
  const cardH = 340;
  const startX = 60;
  const startY = 125;
  const gapX = 60;
  const gapY = 30;

  metrics.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    svg += `
    <g transform="translate(${x}, ${y})" filter="url(#shadow-md)">
      <rect width="${cardW}" height="${cardH}" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
      <rect x="0" y="0" width="${cardW}" height="40" rx="12" fill="${m.bg}" />
      <path d="M 0 25 L ${cardW} 25 L ${cardW} 40 L 0 40 Z" fill="${m.bg}" />
      
      <text x="20" y="26" fill="#0f172a" font-size="14" font-weight="800">${m.title}</text>
      <rect x="${cardW - 145}" y="8" width="125" height="24" rx="4" fill="${m.color}" />
      <text x="${cardW - 82}" y="24" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">${m.delta}</text>

      <g transform="translate(20, 56)">
        <g transform="translate(0, 0)">
          <text x="0" y="12" fill="#64748b" font-size="10.5">${m.baselineLabel}:</text>
          <text x="0" y="30" fill="#0f172a" font-size="13" font-weight="700">${m.baselineVal}</text>
        </g>
        <g transform="translate(220, 0)">
          <text x="0" y="12" fill="#64748b" font-size="10.5">${m.aiLabel}:</text>
          <text x="0" y="30" fill="#b91c1c" font-size="13" font-weight="700">${m.aiVal}</text>
        </g>
        <g transform="translate(440, 0)">
          <text x="0" y="12" fill="#059669" font-size="10.5" font-weight="700">${m.vfLabel}:</text>
          <text x="0" y="30" fill="${m.color}" font-size="14" font-weight="800">${m.vfVal}</text>
        </g>
      </g>

      <line x1="20" y1="105" x2="${cardW - 20}" y2="105" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(20, 125)">
        <text x="0" y="0" fill="#475569" font-size="11" font-weight="600">COMPARATIVE BENCHMARK DISTRIBUTION:</text>
        
        ${m.bars.map((b, bIdx) => {
          const barY = 18 + bIdx * 62;
          const maxBarW = 670;
          const barW = Math.max(30, (b.pct / 100) * maxBarW);
          return `
          <g transform="translate(0, ${barY})">
            <text x="0" y="0" fill="#334155" font-size="11" font-weight="600">${b.label}</text>
            <rect x="0" y="8" width="${maxBarW}" height="24" rx="4" fill="#f1f5f9" />
            <rect x="0" y="8" width="${barW}" height="24" rx="4" fill="${b.color}" />
            <text x="${barW > 160 ? barW - 12 : barW + 10}" y="25" fill="${barW > 160 ? '#ffffff' : '#0f172a'}" font-size="11" font-weight="700" text-anchor="${barW > 160 ? 'end' : 'start'}">
              ${b.text}
            </text>
          </g>
          `;
        }).join('')}
      </g>
    </g>
    `;
  });

  svg += `
  <g transform="translate(60, 875)">
    <rect width="${width - 120}" height="50" rx="8" fill="#0f172a" />
    <g transform="translate(25, 18)">
      <circle cx="10" cy="10" r="6" fill="#38bdf8" />
      <text x="26" y="14" fill="#ffffff" font-size="12" font-weight="700">Test Cohort Verification:</text>
      <text x="195" y="14" fill="#94a3b8" font-size="11.5">Benchmarked across N=50 randomized startups spanning AgriTech (12), FinTech (10), HealthTech (10), D2C/Retail (10), and EdTech (8). Zero security exceptions recorded.</text>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig8_benchmark_evaluation', svg };
}

// 9. Fig 9 / Fig 6.2: AI Startup Score Radar Diagram & Weighting Formulation
function generateRadarDiagram() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'AI Startup Score Radar');
  svg += renderHeader(
    width,
    'AI Startup Score™ — 6-Dimensional Evaluation Radar &amp; Formulation Matrix',
    'Algorithmic Scoring Formula Across Market, Revenue, Moat, Ops, Legal, and Investor Readiness (0–100 Scale)',
    'SECTION 6.3 / FIGURE 6.2'
  );

  const cx = 450;
  const cy = 480;
  const r = 260;

  const dimensions = [
    { name: 'Market Opportunity', weight: '25%', target: 85, score: 88, angle: -90, color: '#2563eb' },
    { name: 'Revenue Feasibility', weight: '20%', target: 80, score: 84, angle: -30, color: '#059669' },
    { name: 'Competitive Moat', weight: '15%', target: 75, score: 82, angle: 30, color: '#dc2626' },
    { name: 'Operational Feasibility', weight: '15%', target: 80, score: 86, angle: 90, color: '#7c3aed' },
    { name: 'Legal &amp; Compliance', weight: '15%', target: 90, score: 94, angle: 150, color: '#d97706' },
    { name: 'Investor Readiness', weight: '10%', target: 75, score: 85, angle: 210, color: '#db2777' }
  ];

  function getPt(angleDeg, valNorm) {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + r * valNorm * Math.cos(rad),
      y: cy + r * valNorm * Math.sin(rad)
    };
  }

  svg += `
  <g>
    ${[0.2, 0.4, 0.6, 0.8, 1.0].map((level, lIdx) => {
      const pts = dimensions.map(d => {
        const pt = getPt(d.angle, level);
        return `${pt.x},${pt.y}`;
      }).join(' ');
      return `
        <polygon points="${pts}" fill="${lIdx % 2 === 0 ? '#f8fafc' : '#ffffff'}" stroke="#cbd5e1" stroke-width="1.2" />
        <text x="${cx + 8}" y="${cy - r * level + 14}" fill="#94a3b8" font-size="10" font-weight="600">${level * 100}</text>
      `;
    }).join('')}

    ${dimensions.map(d => {
      const pt = getPt(d.angle, 1.0);
      return `<line x1="${cx}" y1="${cy}" x2="${pt.x}" y2="${pt.y}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3" />`;
    }).join('')}

    <polygon points="${dimensions.map(d => {
      const pt = getPt(d.angle, d.target / 100);
      return `${pt.x},${pt.y}`;
    }).join(' ')}" fill="rgba(148, 163, 184, 0.15)" stroke="#64748b" stroke-width="2" stroke-dasharray="6,4" />

    <polygon points="${dimensions.map(d => {
      const pt = getPt(d.angle, d.score / 100);
      return `${pt.x},${pt.y}`;
    }).join(' ')}" fill="rgba(37, 99, 235, 0.25)" stroke="#2563eb" stroke-width="3" filter="url(#glow-cyan)" />

    ${dimensions.map(d => {
      const pt = getPt(d.angle, d.score / 100);
      return `
        <circle cx="${pt.x}" cy="${pt.y}" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
        <rect x="${pt.x - 22}" y="${pt.y - 28}" width="44" height="20" rx="4" fill="#0f172a" />
        <text x="${pt.x}" y="${pt.y - 14}" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">${d.score}</text>
      `;
    }).join('')}

    ${dimensions.map(d => {
      const pt = getPt(d.angle, 1.18);
      return `
        <g transform="translate(${pt.x}, ${pt.y})">
          <text x="0" y="0" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">${d.name}</text>
          <text x="0" y="16" fill="${d.color}" font-size="10.5" font-weight="600" text-anchor="middle">Weight: ${d.weight}</text>
        </g>
      `;
    }).join('')}
  </g>
  `;

  svg += `
  <g transform="translate(850, 130)">
    <g filter="url(#shadow-md)">
      <rect width="690" height="150" rx="12" fill="#0f172a" />
      <g transform="translate(30, 24)">
        <circle cx="50" cy="50" r="45" fill="#1e293b" stroke="#38bdf8" stroke-width="4" stroke-dasharray="240" stroke-dashoffset="30" />
        <text x="50" y="47" fill="#ffffff" font-size="28" font-weight="800" text-anchor="middle">87</text>
        <text x="50" y="65" fill="#38bdf8" font-size="11" font-weight="700" text-anchor="middle">/ 100</text>

        <g transform="translate(125, 12)">
          <rect x="0" y="0" width="160" height="22" rx="4" fill="#059669" />
          <text x="80" y="15" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle">VERY STRONG POTENTIAL</text>
          
          <text x="0" y="46" fill="#ffffff" font-size="18" font-weight="800">Composite AI Startup Score™</text>
          <text x="0" y="66" fill="#94a3b8" font-size="11.5">Evaluated Case: Autonomous Micro-Cold Chain Logistics Hub</text>
          <text x="0" y="82" fill="#38bdf8" font-size="11" font-weight="600">Break-Even: Month 14 • Survival Probability: 84.5% • Initial Cap: ₹22.5L</text>
        </g>
      </g>
    </g>

    <g transform="translate(0, 175)" filter="url(#shadow-sm)">
      <rect width="690" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
      <rect x="0" y="0" width="690" height="38" rx="10" fill="#f8fafc" />
      <path d="M 0 25 L 690 25 L 690 38 L 0 38 Z" fill="#f8fafc" />
      
      <text x="20" y="24" fill="#0f172a" font-size="12" font-weight="700">DIMENSION</text>
      <text x="240" y="24" fill="#0f172a" font-size="12" font-weight="700">WEIGHT</text>
      <text x="340" y="24" fill="#0f172a" font-size="12" font-weight="700">BENCHMARK</text>
      <text x="470" y="24" fill="#0f172a" font-size="12" font-weight="700">ACHIEVED</text>
      <text x="590" y="24" fill="#0f172a" font-size="12" font-weight="700">CONTRIBUTION</text>

      <g transform="translate(20, 50)">
        ${dimensions.map((d, idx) => {
          const contrib = ((d.score * parseFloat(d.weight)) / 100).toFixed(1);
          return `
          <g transform="translate(0, ${idx * 68})">
            <rect width="650" height="54" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
            <circle cx="12" cy="27" r="4" fill="${d.color}" />
            <text x="26" y="24" fill="#0f172a" font-size="12.5" font-weight="700">${d.name}</text>
            <text x="26" y="42" fill="#64748b" font-size="10.5">${idx === 0 ? 'TAM/SAM/SOM market depth' : idx === 1 ? 'Gross margins &amp; unit CAC/LTV' : idx === 2 ? 'Defensibility against rivals' : idx === 3 ? 'SOP maturity &amp; tech stack' : idx === 4 ? 'DPDP &amp; MCA compliance' : 'CapEx runway &amp; deck readiness'}</text>

            <text x="220" y="32" fill="#475569" font-size="12" font-weight="600">${d.weight}</text>
            <text x="320" y="32" fill="#94a3b8" font-size="12" font-weight="600">${d.target} / 100</text>
            
            <rect x="440" y="18" width="60" height="24" rx="4" fill="${d.color}" />
            <text x="470" y="34" fill="#ffffff" font-size="12" font-weight="800" text-anchor="middle">${d.score}</text>

            <text x="580" y="32" fill="#0f172a" font-size="13" font-weight="800">+${contrib} pts</text>
          </g>
          `;
        }).join('')}

        <g transform="translate(0, 420)">
          <rect width="650" height="42" rx="6" fill="#0f172a" />
          <text x="24" y="26" fill="#ffffff" font-size="13" font-weight="800">TOTAL WEIGHTED COMPOSITE SCORE:</text>
          <text x="575" y="26" fill="#38bdf8" font-size="16" font-weight="800">87.2 / 100</text>
        </g>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig9_ai_startup_score_radar', svg };
}

// 10. Fig 10: DPDP Act 2023 Privacy Lifecycle & Crypto-Shredding Protocol
function generatePrivacyLifecycleFlowchart() {
  const width = 1600;
  const height = 900;
  let svg = SVG_HEADER(width, height, 'DPDP Act Privacy Lifecycle');
  svg += renderHeader(
    width,
    'DPDP Act 2023 Data Principal Lifecycle &amp; Crypto-Shredding Protocol',
    'Statutory Data Protection Architecture: Explicit Notice, Ephemeral Processing, Audit Registry, and Irreversible DEK Shredding',
    'STATUTORY PROTOCOL'
  );

  const stages = [
    {
      num: '01',
      title: 'Consent Notice &amp; Capture',
      badge: 'SEC 6 DPDP',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#93c5fd',
      points: [
        'Itemized notice before processing',
        'Unconditional affirmative action (checkbox)',
        'Multilingual notice specification',
        'Timestamp &amp; purpose scope recorded'
      ]
    },
    {
      num: '02',
      title: 'Purpose-Limited Inference',
      badge: 'SEC 4 PURPOSE',
      color: '#059669',
      bg: '#ecfdf5',
      border: '#6ee7b7',
      points: [
        'Strictly confined to startup dossier synthesis',
        'Zero secondary model training usage',
        'Air-gapped local SLM inference (localhost)',
        'Network egress blocking policy (0 bytes out)'
      ]
    },
    {
      num: '03',
      title: 'Immutable Audit Trail',
      badge: 'SEC 8 FIDUCIARY',
      color: '#7c3aed',
      bg: '#faf5ff',
      border: '#c084fc',
      points: [
        'Append-only access_logs storage',
        'Every DEK unwrap &amp; inference logged',
        'User-facing audit log retrieval API',
        'Cryptographic hash binding to proof'
      ]
    },
    {
      num: '04',
      title: 'Grievance Redressal',
      badge: 'SEC 13 RIGHTS',
      color: '#d97706',
      bg: '#fffbeb',
      border: '#fcd34d',
      points: [
        'Designated Data Protection Officer portal',
        'Statutory 72-hour grievance resolution SLA',
        'Direct founder ticket escalation workflow',
        'Official statutory audit compliance report'
      ]
    },
    {
      num: '05',
      title: 'Right to Erasure (Crypto-Shred)',
      badge: 'SEC 12 ERASURE',
      color: '#dc2626',
      bg: '#fef2f2',
      border: '#fca5a5',
      points: [
        'Founder clicks "Delete My Data"',
        'Per-user DEK permanently purged from PostgreSQL',
        'Ciphertext becomes irrecoverable noise across backups',
        'Cryptographic shredding certificate issued'
      ]
    }
  ];

  const colW = 274;
  const startX = 65;
  const gap = 32;
  const colY = 135;

  stages.forEach((st, idx) => {
    const x = startX + idx * (colW + gap);
    svg += `
    <g transform="translate(${x}, ${colY})" filter="url(#shadow-md)">
      <rect width="${colW}" height="560" rx="12" fill="#ffffff" stroke="${st.border}" stroke-width="2" />
      <path d="M 0 12 Q 0 0 12 0 L ${colW - 12} 0 Q ${colW} 0 ${colW} 12 L ${colW} 10 L 0 10 Z" fill="${st.color}" />

      <g transform="translate(18, 24)">
        <rect x="0" y="0" width="90" height="22" rx="4" fill="${st.bg}" stroke="${st.color}" stroke-width="1" />
        <text x="45" y="15" fill="${st.color}" text-anchor="middle" class="badge-text">${st.badge}</text>
        <text x="${colW - 36}" y="20" fill="#cbd5e1" font-size="28" font-weight="800" text-anchor="end">${st.num}</text>

        <text x="0" y="52" fill="#0f172a" font-size="16" font-weight="700">
          ${st.title.includes('&amp;') ? 
            `<tspan x="0" dy="0">${st.title.split('&amp;')[0]} &amp;</tspan><tspan x="0" dy="20">${st.title.split('&amp;')[1]}</tspan>` : 
            `<tspan x="0" dy="0">${st.title}</tspan>`}
        </text>
      </g>

      <line x1="18" y1="120" x2="${colW - 18}" y2="120" stroke="#f1f5f9" stroke-width="1.5" />

      <g transform="translate(18, 140)">
        ${st.points.map((pt, pIdx) => `
          <g transform="translate(0, ${pIdx * 90})">
            <rect width="${colW - 36}" height="76" rx="6" fill="${st.bg}" stroke="${st.border}" stroke-width="0.8" />
            <circle cx="12" cy="18" r="4" fill="${st.color}" />
            <text x="24" y="22" fill="#1e293b" font-size="11.5" font-weight="600">${wrapText(pt, 26, 16, 24)}</text>
          </g>
        `).join('')}
      </g>
    </g>
    `;

    if (idx < stages.length - 1) {
      const arrX = x + colW + 3;
      const arrY = colY + 280;
      svg += `
      <g transform="translate(${arrX}, ${arrY})">
        <circle cx="13" cy="0" r="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <path d="M 6 0 L 15 0" stroke="${st.color}" stroke-width="2.5" />
        <polygon points="15,-5 23,0 15,5" fill="${st.color}" />
      </g>
      `;
    }
  });

  svg += `
  <g transform="translate(65, 725)">
    <rect width="${width - 130}" height="135" rx="10" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.5" />
    <g transform="translate(30, 24)">
      <rect x="0" y="0" width="160" height="22" rx="4" fill="#312e81" />
      <text x="80" y="15" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">MATHEMATICAL SECURITY</text>
      <text x="175" y="16" fill="#ffffff" font-size="15" font-weight="700">Cryptographic Shredding vs Conventional Database Deletion</text>
      <text x="0" y="44" fill="#c7d2fe" font-size="11.5">
        In traditional SaaS architectures, "deleting" a row leaves unencrypted remnants in database transaction WAL logs, hourly snapshots, and cold offsite backups for months.
      </text>
      <text x="0" y="64" fill="#c7d2fe" font-size="11.5">
        VentureForge AI solves this fundamentally via Envelope Encryption: deleting the founder's 256-bit DEK renders all encrypted blobs across every backup mathematically unrecoverable (2^256 brute force difficulty), achieving instant, verifiable compliance under Section 12 of India's DPDP Act 2023.
      </text>
      <g transform="translate(0, 84)">
        <text x="0" y="12" fill="#34d399" font-size="11" font-weight="700">✓ Instantaneous across all backups</text>
        <text x="260" y="12" fill="#34d399" font-size="11" font-weight="700">✓ Zero forensic data recovery possible</text>
        <text x="560" y="12" fill="#34d399" font-size="11" font-weight="700">✓ Cryptographically verifiable certificate</text>
        <text x="880" y="12" fill="#34d399" font-size="11" font-weight="700">✓ Protects against rogue DBA dump access</text>
      </g>
    </g>
  </g>
  </svg>
  `;

  return { name: 'fig10_dpdp_privacy_lifecycle', svg };
}

// Utility: wrap text
function wrapText(text, maxChars = 30, lineHeight = 16, startX = 0) {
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

  return lines.map((l, i) => `<tspan x="${startX}" dy="${i === 0 ? 0 : lineHeight}">${escapeXml(l)}</tspan>`).join('');
}

function escapeXml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Main Execution
async function main() {
  console.log('Generating high-resolution vector flowcharts & diagrams...');
  
  const generators = [
    generateMethodologyFlowchart,
    generateSystemArchitectureDiagram,
    generateProvenanceCryptographyFlowchart,
    generateMultiAgentPipelineFlowchart,
    generateDFDWorkflow,
    generateStatutoryDecisionTree,
    generateLegacyVsVentureForge,
    generateBenchmarkCharts,
    generateRadarDiagram,
    generatePrivacyLifecycleFlowchart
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

  console.log(`\nSuccessfully created ${results.length} publication-grade PNG diagrams in ${OUTPUT_DIR}/!`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
