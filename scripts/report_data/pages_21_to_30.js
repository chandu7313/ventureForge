const { h1, h2, h3, p, bullet, codeBlock, figureBox, imageBox } = require('./helpers');

function getPages21To30() {
  const pages = [];

  // PAGE 21: Table 4.2 (cont.) + 4.4 Project Plan + 5. SOFTWARE REQUIREMENT ANALYSIS
  pages.push({
    pageNumber: 21,
    content: [
      h1('4.4 Project Plan', [0, 5, 0, 8]),
      p('The VentureForge AI engineering lifecycle was executed across five structured phases spanning the sixteen-week January to May 2026 academic term, adhering strictly to Agile sprint methodology with bi-weekly milestone reviews.', [0, 0, 0, 8]),
      bullet('Phase 1 — Requirements & Statutory Codification (Weeks 1–2): Consultations with 20 incubator directors and MSME founders; comprehensive statutory review of the DPDP Act 2023, Companies Act 2013, and GST rules; user persona definitions and threat model formulation.'),
      bullet('Phase 2 — Architecture, Cryptography & Schema Design (Weeks 3–4): PostgreSQL entity-relationship modeling via Prisma ORM; construction of the SHA-256 canonical normalizer and AES-256-GCM envelope encryption proof-of-concept; TypeScript schema specifications for 7 specialist agents.'),
      bullet('Phase 3 — Core Pipeline & Parallel Orchestration Sprint 1 (Weeks 5–8): Implementation of jose JWT authentication and DPDP consent middleware; asynchronous Redis/BullMQ job queues; integration of Groq and Gemini multi-agent parallel dispatch pipelines; development of local Ollama SLM fallback handlers.'),
      bullet('Phase 4 — Feature Sprint 2 & 16-Dimension Blueprint Engine (Weeks 9–12): Development of the 16-section Business DNA dashboard, interactive financial modeling studio, ROC entity decision tree, and automated PDF/DOCX/PPTX export engines; UI implementation with Tailwind CSS and Next.js 14.'),
      bullet('Phase 5 — Benchmarking, Usability & Security Verification (Weeks 13–16): Stress testing across 50 simulated enterprise ideas; usability evaluations with 50 founders; end-to-end security audits of cryptographic key zeroization; deployment to production cloud infrastructure and capstone report preparation.', [0, 0, 0, 14]),
      h1('5. SOFTWARE REQUIREMENT ANALYSIS', [0, 0, 0, 8]),
      p('Software requirements analysis establishes the definitive boundary of system capabilities. In an enterprise system managing confidential corporate concepts and statutory filings, an ambiguous requirement can result in severe intellectual property exposure or legal non-compliance. Every requirement was verified against dual benchmarks: Does it empower the founder\'s operational readiness, and does it guarantee absolute data sovereignty?', [0, 0, 0, 0])
    ]
  });

  // PAGE 22: 5.1 Functional Requirements (Table 5.1 FR1 to FR10)
  pages.push({
    pageNumber: 22,
    content: [
      h1('5.1 Functional Requirements', [0, 5, 0, 8]),
      {
        table: {
          headerRows: 1,
          widths: [45, 90, 195, 45],
          body: [
            [
              { text: 'ID', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Requirement', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Description', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Priority', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'FR1', fontSize: 8 }, { text: 'Authentication & Roles', fontSize: 8 }, { text: 'Role-based JWT authentication (Founder, Mentor, Admin) using jose with secure HTTP-only cookies and session persistence.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR2', fontSize: 8 }, { text: 'DPDP Consent Engine', fontSize: 8 }, { text: 'Granular pre-flight consent verification complying with DPDP Act 2023 Section 6; append-only consent logging in PostgreSQL.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR3', fontSize: 8 }, { text: 'IP Provenance Hasher', fontSize: 8 }, { text: 'Canonical text normalization, SHA-256 cryptographic digest computation, and async RFC 3161 timestamp anchoring.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR4', fontSize: 8 }, { text: 'Envelope Encryption', fontSize: 8 }, { text: 'AES-256-GCM encryption of sensitive submission fields using dynamic per-user Data Encryption Keys (DEKs) wrapped by master KEK.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR5', fontSize: 8 }, { text: 'Multi-Agent AI', fontSize: 8 }, { text: 'Asynchronous parallel dispatch of 7 specialist agents (Market, Finance, Legal, Ops, etc.) via Redis/BullMQ with sub-10s synthesis.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR6', fontSize: 8 }, { text: 'Air-Gapped SLM Mode', fontSize: 8 }, { text: 'Local quantized model inference (Qwen-3 4B, DeepSeek-R1 1.5B via Ollama) with network egress DENY-ALL policy.', fontSize: 8 }, { text: 'Critical', bold: true, fontSize: 8 }],
            [{ text: 'FR7', fontSize: 8 }, { text: '16-Section Blueprint', fontSize: 8 }, { text: 'Full Business DNA generation spanning TAM/SAM/SOM, SWOT, unit economics, 3-year P&L, SOPs, and GTM milestones.', fontSize: 8 }, { text: 'High', fontSize: 8 }],
            [{ text: 'FR8', fontSize: 8 }, { text: 'Statutory Compliance', fontSize: 8 }, { text: 'Automated entity selection matrix (Pvt Ltd / LLP / OPC), registration cost estimation, and statutory tax calendar.', fontSize: 8 }, { text: 'High', fontSize: 8 }],
            [{ text: 'FR9', fontSize: 8 }, { text: 'Deterministic Finance', fontSize: 8 }, { text: 'Strict formula-based validation of startup capital, burn rates, break-even timelines, and CAC/LTV unit economics.', fontSize: 8 }, { text: 'High', fontSize: 8 }],
            [{ text: 'FR10', fontSize: 8 }, { text: 'AI Startup Score™', fontSize: 8 }, { text: 'Proprietary 6-dimension scoring matrix (Overall, Market, Revenue, Competition, Risk, Investor Readiness) on 0–100 scale.', fontSize: 8 }, { text: 'High', fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 8]
      },
      { text: 'Table 5.1: Functional Requirements Specification (Part 1)', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 0] }
    ]
  });

  // PAGE 23: Table 5.1 (cont.) + 5.2 Non-Functional Requirements (Table 5.2)
  pages.push({
    pageNumber: 23,
    content: [
      {
        table: {
          widths: [45, 90, 195, 45],
          body: [
            [{ text: 'FR11', fontSize: 8 }, { text: 'Export Studio', fontSize: 8 }, { text: 'High-fidelity export of verified blueprints to vector PDF, editable DOCX, and 12-slide investor pitch PPTX decks.', fontSize: 8 }, { text: 'High', fontSize: 8 }],
            [{ text: 'FR12', fontSize: 8 }, { text: 'Right to Erasure', fontSize: 8 }, { text: 'DPDP Section 12 compliant endpoint triggering cryptographic key shredding, permanently rendering stored ciphertext unrecoverable.', fontSize: 8 }, { text: 'High', fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 10]
      },
      { text: 'Table 5.1: Functional Requirements Specification (Part 2)', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 12] },
      h1('5.2 Non-Functional Requirements', [0, 0, 0, 8]),
      {
        table: {
          headerRows: 1,
          widths: [50, 85, 240],
          body: [
            [
              { text: 'ID', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Attribute', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Technical Specification', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'NFR1', fontSize: 8 }, { text: 'Performance', fontSize: 8 }, { text: 'Cloud multi-agent blueprint generation <= 10.0 seconds at P95; local air-gapped inference <= 25.0 seconds; page load <= 2.0 seconds.', fontSize: 8 }],
            [{ text: 'NFR2', fontSize: 8 }, { text: 'Security', fontSize: 8 }, { text: 'Enforce AES-256-GCM envelope encryption at rest, TLS 1.3 in transit, bcrypt salt rounds 10, and zero plaintext secret logging.', fontSize: 8 }],
            [{ text: 'NFR3', fontSize: 8 }, { text: 'Data Privacy', fontSize: 8 }, { text: 'Strict compliance with India DPDP Act 2023; zero data exfiltration to public model training; per-user DEK isolation.', fontSize: 8 }],
            [{ text: 'NFR4', fontSize: 8 }, { text: 'Reliability', fontSize: 8 }, { text: 'System availability >= 99.5%; multi-provider AI failover; Redis queue job auto-retry with exponential backoff.', fontSize: 8 }],
            [{ text: 'NFR5', fontSize: 8 }, { text: 'Usability', fontSize: 8 }, { text: 'Initial idea submission to blueprint generation completable in <= 60 seconds; responsive viewport support (320px to 2560px).', fontSize: 8 }],
            [{ text: 'NFR6', fontSize: 8 }, { text: 'Maintainability', fontSize: 8 }, { text: 'Modular NestJS / Next.js architecture; typed Prisma schemas; 100% environment-variable secret configuration.', fontSize: 8 }],
            [{ text: 'NFR7', fontSize: 8 }, { text: 'Scalability', fontSize: 8 }, { text: 'Stateless REST APIs horizontally scalable via container orchestration; BullMQ handles 1,000 concurrent jobs.', fontSize: 8 }],
            [{ text: 'NFR8', fontSize: 8 }, { text: 'Auditability', fontSize: 8 }, { text: 'Append-only PostgreSQL access_logs recording timestamps, actor IDs, and cryptographic hashes for all operations.', fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 8]
      },
      { text: 'Table 5.2: Non-Functional Requirements Specification', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 0] }
    ]
  });

  // PAGE 24: 5.3 General Description
  pages.push({
    pageNumber: 24,
    content: [
      h1('5.3 General Description', [0, 5, 0, 10]),
      h2('Product Perspective', [0, 0, 0, 6]),
      p('VentureForge AI occupies a distinct operational layer in the enterprise software ecosystem. At the user interface tier, it functions as an intuitive, high-velocity business creation studio — founders enter unstructured ideas and receive comprehensive blueprints, interactive financial charts, and verifiable certificates. At the architectural tier, it operates as a secure cryptographic middleware, insulating enterprise trade secrets from third-party model ingestion while enforcing national statutory data protection standards.', [0, 0, 0, 9]),
      p('Its modular REST API and TypeScript JSON schema interfaces allow seamless prospective integration with university incubator management portals, institutional angel investment databases, and national MSME filing systems.', [0, 0, 0, 9]),
      h2('User Characteristics', [0, 4, 0, 6]),
      p('The primary end users are early-stage founders and MSME entrepreneurs, typically 20 to 45 years of age. They possess high passion and technical or operational domain competence, but variable familiarity with corporate law, financial modeling, or venture capital metrics. They require unambiguous, authoritative blueprints with zero cognitive overhead and transparent explanations.', [0, 0, 0, 9]),
      p('The secondary user group comprises incubator managers and venture mentors who need standardized, objective evaluation metrics (AI Startup Score™) to review cohorts efficiently without manual grading bias.', [0, 0, 0, 9]),
      h2('Constraints and Assumptions', [0, 4, 0, 6]),
      p('The system assumes client access to a standard modern web browser with JavaScript enabled. Cloud inference modes require active internet connectivity, while air-gapped mode assumes an on-premises host equipped with at least 8 GB of RAM capable of executing 4-bit quantized SLMs via Ollama.', [0, 0, 0, 0])
    ]
  });

  // PAGE 25: Constraints (cont.) + 6. DESIGN (6.1 System Design & Figure 6.1)
  pages.push({
    pageNumber: 25,
    content: [
      p('Security constraints mandate that unencrypted submission text is never stored in persistent disk storage. Database administrators cannot view raw business models without access to the user\'s ephemeral session token and individual DEK.', [0, 5, 0, 12]),
      h1('6. DESIGN', [0, 0, 0, 8]),
      h2('6.1 System Design', [0, 0, 0, 6]),
      p('The architectural philosophy of VentureForge AI is anchored in three core engineering principles: Modularity (each agent and security utility operates as an independent service with typed contracts), Sovereignty-by-Default (cryptographic isolation and local inference capabilities eliminate single points of data compromise), and Graceful Failover (automatic failover between cloud providers and local quantized models ensures uninterrupted enterprise uptime).', [0, 0, 0, 10]),
      imageBox(
        'diagrams-output/fig2_system_architecture.png',
        'Figure 6.1: VentureForge AI — Three-Tier Sovereign Enterprise Architecture Diagram',
        430,
        [0, 6, 0, 8]
      ),
      p('Figure 6.1 illustrates the structural separation between client presentation, cryptographic security enforcement, asynchronous multi-agent inference, and encrypted persistence.', [0, 6, 0, 0])
    ]
  });

  // PAGE 26: 6.2 Detailed Notation & Table 6.1
  pages.push({
    pageNumber: 26,
    content: [
      h1('6.2 Detailed Notation', [0, 5, 0, 8]),
      h2('Data Entities', [0, 0, 0, 6]),
      p('The VentureForge AI persistence tier is modeled using Prisma ORM with strict relational constraints and PostgreSQL row-level isolation:', [0, 0, 0, 8]),
      bullet('User: Stores userId (UUID), email (String, unique), passwordHash (String), role (enum: FOUNDER, MENTOR, ADMIN), dekCiphertext (String, encrypted user DEK), createdAt, and updatedAt.'),
      bullet('IdeaSubmission: Stores submissionId (UUID), userId (UUID, ref: User), canonicalHash (String, SHA-256), encryptedPayload (String, AES-256-GCM ciphertext), iv (String), authTag (String), and submissionTimestamp (BigInt).'),
      bullet('ProvenanceRecord: Stores provenanceId (UUID), submissionId (UUID, ref: IdeaSubmission), tsaReceipt (JSON), merkleRoot (String), certSerial (String), and status (enum: PENDING, ANCHORED, VERIFIED).'),
      bullet('BusinessDnaReport: Stores reportId (UUID), submissionId (UUID), overallScore (Int), marketData (JSON), financialData (JSON), complianceData (JSON), and synthesizedAt (DateTime).'),
      bullet('AccessAuditLog: Stores logId (UUID), actorId (UUID), operation (String), resourceId (String), ipDigest (String), and timestamp (DateTime).', [0, 0, 0, 12]),
      h2('API Route Structure', [0, 0, 0, 6]),
      {
        table: {
          headerRows: 1,
          widths: [75, 95, 45, 65, 100],
          body: [
            [
              { text: 'Route Group', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Endpoint', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Method', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Access', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Operational Purpose', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: '/api/auth', fontSize: 7.5 }, { text: '/signup', fontSize: 7.5 }, { text: 'POST', fontSize: 7.5 }, { text: 'Public', fontSize: 7.5 }, { text: 'User registration with DEK generation', fontSize: 7.5 }],
            [{ text: '/api/auth', fontSize: 7.5 }, { text: '/login', fontSize: 7.5 }, { text: 'POST', fontSize: 7.5 }, { text: 'Public', fontSize: 7.5 }, { text: 'JWT issuance and HTTP-only cookie', fontSize: 7.5 }],
            [{ text: '/api/auth', fontSize: 7.5 }, { text: '/me', fontSize: 7.5 }, { text: 'GET', fontSize: 7.5 }, { text: 'Protected', fontSize: 7.5 }, { text: 'Current profile & DEK session status', fontSize: 7.5 }],
            [{ text: '/api/ideas', fontSize: 7.5 }, { text: '/submit', fontSize: 7.5 }, { text: 'POST', fontSize: 7.5 }, { text: 'Founder', fontSize: 7.5 }, { text: 'Provenance anchor & async queue job', fontSize: 7.5 }],
            [{ text: '/api/ideas', fontSize: 7.5 }, { text: '/:id/proof', fontSize: 7.5 }, { text: 'GET', fontSize: 7.5 }, { text: 'Founder', fontSize: 7.5 }, { text: 'Download verifiable proof certificate', fontSize: 7.5 }]
          ]
        },
        margin: [0, 4, 0, 0]
      }
    ]
  });

  // PAGE 27: Table 6.1 (cont.) + 6.3 Detailed Module Design (Module 1)
  pages.push({
    pageNumber: 27,
    content: [
      {
        table: {
          widths: [75, 95, 45, 65, 100],
          body: [
            [{ text: '/api/reports', fontSize: 7.5 }, { text: '/:id', fontSize: 7.5 }, { text: 'GET', fontSize: 7.5 }, { text: 'Founder', fontSize: 7.5 }, { text: 'Retrieve decrypted 16-section dossier', fontSize: 7.5 }],
            [{ text: '/api/reports', fontSize: 7.5 }, { text: '/:id/export', fontSize: 7.5 }, { text: 'POST', fontSize: 7.5 }, { text: 'Founder', fontSize: 7.5 }, { text: 'Generate vector PDF / DOCX / PPTX', fontSize: 7.5 }],
            [{ text: '/api/dpdp', fontSize: 7.5 }, { text: '/consent', fontSize: 7.5 }, { text: 'POST', fontSize: 7.5 }, { text: 'Protected', fontSize: 7.5 }, { text: 'Record or revoke granular consent', fontSize: 7.5 }],
            [{ text: '/api/dpdp', fontSize: 7.5 }, { text: '/erase', fontSize: 7.5 }, { text: 'DELETE', fontSize: 7.5 }, { text: 'Founder', fontSize: 7.5 }, { text: 'Execute cryptographic DEK shredding', fontSize: 7.5 }],
            [{ text: '/api/admin', fontSize: 7.5 }, { text: '/audit-logs', fontSize: 7.5 }, { text: 'GET', fontSize: 7.5 }, { text: 'Admin', fontSize: 7.5 }, { text: 'Inspect immutable DPDP access logs', fontSize: 7.5 }]
          ]
        },
        margin: [0, 5, 0, 8]
      },
      { text: 'Table 6.1: Complete API Route Specification', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 12] },
      h1('6.3 Detailed Module Design', [0, 0, 0, 8]),
      h2('Module 1 — Validation Intelligence Engine', [0, 0, 0, 6]),
      p('The Validation Intelligence Engine serves as the initial analytical assessment layer. When a raw concept is submitted, this module executes three critical analytical workflows:', [0, 0, 0, 8]),
      bullet('TAM/SAM/SOM Market Sizing: Decomposes the market opportunity into Total Addressable Market (TAM), Serviceable Available Market (SAM), and Serviceable Obtainable Market (SOM), calculating values in both INR Crores and USD Millions alongside 5-year Compound Annual Growth Rates (CAGR).'),
      bullet('Competitive Intelligence & SWOT: Maps top direct and indirect incumbents, analyzes pricing strategies, identifies market vulnerabilities, and generates a structured SWOT matrix.'),
      bullet('AI Startup Score™ Formulation: Evaluates the concept across six weighted dimensions (Overall, Market Opportunity, Revenue Feasibility, Competitive Moat, Risk Mitigation, and Investor Readiness) on a 0–100 scale, providing benchmark comparisons.', [0, 0, 0, 0])
    ]
  });

  // PAGE 28: Figure 6.2 + Module 1 (cont.) + Module 2
  pages.push({
    pageNumber: 28,
    content: [
      imageBox(
        'diagrams-output/workflow_1_end_to_end_user_journey.png',
        'Figure 6.2: End-to-End Enterprise Founder Validation Journey Workflow',
        430,
        [0, 2, 0, 6]
      ),
      p('The frontend validation view renders dynamic visual score gauges, radar diagrams, and market size breakdowns. Founders receive actionable insights highlighting immediate competitive threats and untapped market wedges.', [0, 4, 0, 10]),
      h2('Module 2 — Sovereign Trust Layer & Provenance Vault', [0, 4, 0, 6]),
      p('The Sovereign Trust Layer enforces data confidentiality and intellectual property provenance prior to any generative reasoning. It addresses the critical founder concern of idea exfiltration through a three-stage cryptographic protocol:', [0, 0, 0, 8]),
      bullet('Canonical Normalization: The submission payload is converted to lowercase UTF-8, whitespace characters are collapsed, and special delimiters are standardized to produce a canonical representation.'),
      bullet('SHA-256 Digest Computation: The canonical text is concatenated with the founder\'s unique identifier and millisecond-precision timestamp to compute an immutable SHA-256 cryptographic digest.'),
      bullet('RFC 3161 Ledger Anchoring: The digest is transmitted asynchronously to a Trusted Timestamp Authority (TSA) and anchored to public blockchain ledgers via OpenTimestamps. An immutable Proof-of-Submission Certificate is generated instantly.'),
      bullet('AES-256-GCM Envelope Encryption: A unique 256-bit Data Encryption Key (DEK) encrypts all concept fields. The DEK is wrapped by a master Key Encryption Key (KEK) and stored securely in PostgreSQL.', [0, 0, 0, 0])
    ]
  });

  // PAGE 29: Module 2 (cont.) + Figure 6.3 + Module 3
  pages.push({
    pageNumber: 29,
    content: [
      imageBox(
        'diagrams-output/workflow_3_cryptographic_trust_provenance.png',
        'Figure 6.3: Cryptographic IP Provenance & Sovereign Data Vault Workflow',
        430,
        [0, 2, 0, 6]
      ),
      p('The Provenance Vault allows founders to verify their ownership certificates at any time by independently computing the SHA-256 digest of their original concept text against the timestamped ledger receipt.', [0, 4, 0, 10]),
      h2('Module 3 — Multi-Agent Parallel Orchestrator', [0, 4, 0, 6]),
      p('The Multi-Agent Parallel Orchestrator represents the core analytical engine of VentureForge AI. In traditional single-prompt systems, querying an LLM for sixteen distinct business domains leads to severe hallucination and context collapse. VentureForge AI partitions the synthesis task across seven autonomous specialist agents coordinated through an asynchronous Redis/BullMQ queue:', [0, 0, 0, 8]),
      bullet('Market Agent: Evaluates market demand, TAM/SAM/SOM distributions, and customer personas.'),
      bullet('Competitor Agent: Maps incumbents, pricing structures, and competitive moats.'),
      bullet('Legal & Compliance Agent: Analyzes MCA corporate registration options and tax roadmaps.'),
      bullet('Financial Agent: Calculates capital expenditure, 3-year P&L, burn rates, and unit economics.'),
      bullet('Operations Agent: Generates Standard Operating Procedures (SOPs) and supply chain strategies.'),
      bullet('Go-To-Market Agent: Formulates 30/60/90-day acquisition milestones and growth channels.', [0, 0, 0, 0])
    ]
  });

  // PAGE 30: Figure 6.4 + Module 4 + Figure 6.5
  pages.push({
    pageNumber: 30,
    content: [
      imageBox(
        'diagrams-output/workflow_2_multi_agent_orchestration.png',
        'Figure 6.4: Parallel Multi-Agent Orchestration & Data Pipeline Workflow',
        430,
        [0, 2, 0, 6]
      ),
      h2('Module 4 — Business Formation & Compliance Engine', [0, 4, 0, 6]),
      p('The Business Formation Engine bridges the critical gap between conceptual validation and operational legality. Built specifically for the Indian statutory ecosystem, it incorporates:', [0, 0, 0, 8]),
      bullet('Entity Optimization Decision Tree: Analyzes capital requirements, founder liability thresholds, and foreign investment eligibility to recommend Private Limited, LLP, or One Person Company (OPC) structures.'),
      bullet('Statutory Cost & Filing Estimator: Calculates official MCA ROC fees, stamp duties, DIN/DSC costs, and mandatory annual audit expenditures.'),
      bullet('Tax & DPDP Compliance Calendar: Outlines monthly and quarterly filing deadlines for GST, TDS, and advance corporate tax, coupled with DPDP Act 2023 consent protocols.', [0, 0, 0, 8]),
      figureBox(
        'Idea Context ---> Entity Decision Matrix ---> Recommended Legal Structure (Pvt Ltd / LLP)\n                                             |\n                                             v\nDPDP Audit Registry <--- Compliance Calendar <--- Statutory ROC/GST Estimator',
        'Figure 6.5: Business Formation & Compliance Engine — Process Flow'
      )
    ]
  });

  return pages;
}

module.exports = { getPages21To30 };
