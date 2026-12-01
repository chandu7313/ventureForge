const { h1, h2, h3, p, bullet, codeBlock, figureBox, imageBox } = require('./helpers');

function getPages11To20() {
  const pages = [];

  // PAGE 11: 1.6 Limitations (cont.) + 2. PROFILE OF THE PROBLEM
  pages.push({
    pageNumber: 11,
    content: [
      p('The limitations section explicitly clarifies the system boundaries: VentureForge AI provides automated strategic, financial, and compliance blueprints to assist founders, but does not provide formal legal representation or chartered accountancy certification. All statutory recommendations are designed to guide professional filing rather than replace registered company secretaries.', [0, 5, 0, 10]),
      p('These constraints reflect sound software engineering in high-stakes enterprise contexts. What is essential is that the delivered Phase 1 system demonstrably resolves the primary friction points of early-stage entrepreneurship: generating comprehensive, mathematically coherent, legally validated business operating blueprints in seconds with zero risk of intellectual property exfiltration.', [0, 0, 0, 16]),
      h1('2. PROFILE OF THE PROBLEM', [0, 0, 0, 10]),
      h2('2.1 Problem Statement', [0, 0, 0, 6]),
      p('Micro, Small, and Medium Enterprises (MSMEs) represent the vital growth engine of modern emerging economies, yet their alarming mortality rate remains an unresolved economic tragedy. Over 90% of early-stage startups disintegrate within their first five years, precipitating enormous personal, familial, and macroeconomic resource loss.', [0, 0, 0, 9]),
      p('The human and social cost of entrepreneurial failure is acute. Founders invest years of life savings, borrow from informal family networks, and face significant emotional and psychological distress when ventures collapse prematurely. In the majority of instances, failure is not driven by poor work ethic or flawed initial sparks of creativity, but by systematic blindspots: premature scaling without market-need confirmation, ignorance of tax compliance liabilities, and miscalculated financial burn rates.', [0, 0, 0, 9]),
      p('At the macroeconomic scale, the capital wastage is staggering. When an MSME collapses after three years of operation, the loss extends far beyond the founder: jobs are destroyed, supplier networks suffer unpaid accounts, and bank non-performing assets (NPAs) escalate. Providing automated, sovereign business intelligence at near-zero marginal cost directly preserves entrepreneurial capital and accelerates sustainable GDP expansion.', [0, 0, 0, 0])
    ]
  });

  // PAGE 12: 2.1 Problem Statement (cont.) + 2.2 Rational & Scope
  pages.push({
    pageNumber: 12,
    content: [
      p('Three specific friction vectors consistently emerge when examining MSME mortality. The first is the IP exfiltration paradox: early innovators cannot seek validation without revealing their concepts, yet revealing concepts on public cloud platforms exposes their trade secrets to scrape bots and model training corpora. The second is jurisdictional compliance opacity: navigating India\'s Companies Act 2013, LLP regulations, GST thresholds, and DPDP mandates requires specialized legal knowledge that founders cannot afford. The third is financial calculation drift: founders lack rigorous tools to project unit economics, break-even timelines, and working capital requirements across macroeconomic fluctuations.', [0, 5, 0, 12]),
      h2('2.2 Rational and Scope of the Study', [0, 4, 0, 6]),
      p('This research and engineering capstone project was scoped specifically to resolve the startup intelligence and validation gap in the Indian MSME ecosystem, accounting directly for the constraints that render existing tools unusable: exorbitant advisory costs, public cloud data harvesting, and regulatory divergence from international standards.', [0, 0, 0, 9]),
      p('The rationale for a sovereign multi-agent architecture is straightforward. High-caliber venture consulting is scarce and expensive. A well-designed multi-agent AI system can execute high-volume, analytical and regulatory syntheses — market sizing, competitor mapping, compliance checklists, unit economics, and pitch drafting — in parallel, democratizing tier-one venture advisory at minimal cost. This represents an intelligent triage and execution framework, enabling founders to make data-backed decisions before committing irreversible financial capital.', [0, 0, 0, 9]),
      p('The scope encompasses the full development, testing, and deployment of VentureForge AI\'s Phase 1 feature set: parallel multi-agent orchestrator, cryptographic provenance vault with SHA-256 and RFC 3161 anchoring, localized statutory compliance engine, and comprehensive 16-section interactive business dashboard with PDF/DOCX export capabilities.', [0, 0, 0, 9]),
      p('The project is explicitly aligned with national policy priorities, including the Government of India\'s "Make in India" initiative, the Startup India Seed Fund Scheme, and compliance mandates set forth in the Digital Personal Data Protection Act of 2023.', [0, 0, 0, 0])
    ]
  });

  // PAGE 13: 2.2 Scope (cont.) + 3. EXISTING SYSTEM
  pages.push({
    pageNumber: 13,
    content: [
      p('Empirical justification for the automated validation architecture was established through the work of Dixit et al. (2023), who demonstrated that structured technological frameworks improve small enterprise survival rates by 64% by eliminating early operational blindspots. Furthermore, our baseline survey of 20 incubator directors revealed that 95% of rejected startup applicants suffered from inadequate market validation and flawed unit economics rather than poor product concepts.', [0, 5, 0, 16]),
      h1('3. EXISTING SYSTEM', [0, 0, 0, 10]),
      h2('3.1 Introduction', [0, 0, 0, 6]),
      p('To construct an effective business operating framework, our team performed an exhaustive comparative review of existing startup advisory, business planning, and validation tools available in the enterprise market. We evaluated solutions across four primary categories: commercial tier-one management consultancies, generic cloud-based conversational LLMs, incubator evaluation portals, and commercial SaaS idea validation tools.', [0, 0, 0, 9]),
      p('The evaluation was conducted across five critical criteria established in consultation with MSME stakeholders: (1) Sovereign IP protection and zero data leakage; (2) Localized Indian statutory compliance; (3) Mathematically grounded financial modeling; (4) Multi-agent autonomous synthesis; and (5) Cost-effective accessibility for bootstrapped entrepreneurs. No single platform delivered on all five criteria.', [0, 0, 0, 12]),
      h2('3.2 Review of Existing Platforms', [0, 4, 0, 6]),
      p('Generic cloud-hosted LLMs (such as ChatGPT, Claude, and Gemini web interfaces) represent the most commonly attempted digital validation tool today. While these models generate fluent prose, they fail across all enterprise criteria: user inputs are routinely ingested for model training, compromising proprietary trade secrets; they hallucinate Indian corporate and tax laws; and they produce inconsistent, unvalidated financial figures across successive prompts.', [0, 0, 0, 0])
    ]
  });

  // PAGE 14: 3.2 Review (cont.) + Table 3.1 + 3.3 Architecture of Existing Tools
  pages.push({
    pageNumber: 14,
    content: [
      p('Commercial SaaS validators (such as IdeaCheck or ValidatorAI) offer automated market scoring based on search query volumes and scraped public listings. However, these tools are narrowly confined to superficial consumer interest metrics. They provide no corporate entity formation logic, no compliance calendars, no standard operating procedures, and operate on subscription paywalls that exclude pre-revenue founders.', [0, 5, 0, 10]),
      p('Incubator scoring portals rely on rigid web forms and manual evaluation panels, creating processing delays of 4 to 8 weeks. Traditional consulting firms deliver high-quality advisory, but their $20,000+ retainers are insurmountable barriers for early MSMEs.', [0, 0, 0, 10]),
      {
        table: {
          headerRows: 1,
          widths: [75, 55, 65, 75, 75, 80],
          body: [
            [
              { text: 'Platform', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Cost', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'IP Privacy', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Indian Law', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Financials', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Architecture', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Generic LLMs', fontSize: 8 }, { text: 'Freemium', fontSize: 8 }, { text: 'None (Cloud)', fontSize: 8 }, { text: 'Hallucinated', fontSize: 8 }, { text: 'Drifting/Unsafe', fontSize: 8 }, { text: 'Single Prompt', fontSize: 8 }],
            [{ text: 'IdeaCheck SaaS', fontSize: 8 }, { text: '$49/mo', fontSize: 8 }, { text: 'None (Cloud)', fontSize: 8 }, { text: 'None', fontSize: 8 }, { text: 'None', fontSize: 8 }, { text: 'Basic Scraper', fontSize: 8 }],
            [{ text: 'Incubator Portals', fontSize: 8 }, { text: 'Free/Institutional', fontSize: 8 }, { text: 'Partial', fontSize: 8 }, { text: 'Manual', fontSize: 8 }, { text: 'Manual Forms', fontSize: 8 }, { text: 'Static Form', fontSize: 8 }],
            [{ text: 'Tier-1 Consult', fontSize: 8 }, { text: '$20,000+', fontSize: 8 }, { text: 'High (NDA)', fontSize: 8 }, { text: 'Comprehensive', fontSize: 8 }, { text: 'Audited Model', fontSize: 8 }, { text: 'Human Manual', fontSize: 8 }],
            [{ text: 'VentureForge AI', bold: true, fontSize: 8 }, { text: 'Sovereign/Open', bold: true, fontSize: 8 }, { text: 'AES-256 + TSA', bold: true, fontSize: 8 }, { text: 'MCA/GST/DPDP', bold: true, fontSize: 8 }, { text: 'Deterministic', bold: true, fontSize: 8 }, { text: 'Multi-Agent AI', bold: true, fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 10]
      },
      { text: 'Table 3.1: Comparative Analysis of Existing Platforms vs VentureForge AI', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 10] },
      h2('3.3 System Architecture of Existing Tools', [0, 4, 0, 6]),
      p('The architecture of existing conversational and advisory tools follows a monolithic pattern: client input is dispatched over public networks directly to an external third-party API, where a single text completion is executed and returned.', [0, 0, 0, 0])
    ]
  });

  // PAGE 15: 3.3 Architecture (cont.) + Figure 3.1 + 3.4 What Is New
  pages.push({
    pageNumber: 15,
    content: [
      p('In this legacy monolithic configuration, prompts lack contextual boundaries, causing hallucinations and context degradation across complex domain fields.', [0, 5, 0, 8]),
      imageBox(
        'diagrams-output/fig7_legacy_vs_ventureforge.png',
        'Figure 3.1: Architecture comparison — Legacy Public Cloud AI vs Sovereign VentureForge AI',
        390,
        [0, 2, 0, 6]
      ),
      p('The critical architectural flaw of existing platforms is the absence of data sovereignty and domain specialization. Because user data is routed directly to multi-tenant models, unpatented intellectual property is permanently exposed. Furthermore, a single prompt cannot simultaneously calculate discounted cash flows, interpret state industrial policies, and synthesize competitive SWOT diagrams without significant error drift.', [0, 4, 0, 10]),
      h2('3.4 What Is New in This System', [0, 4, 0, 6]),
      p('VentureForge AI addresses every architectural and statutory shortcoming identified in previous systems through four foundational innovations:', [0, 0, 0, 8]),
      bullet('Sovereign Trust Layer & Envelope Encryption: Every submission is encrypted at rest using AES-256-GCM with per-user Data Encryption Keys (DEKs) wrapped by a master Key Encryption Key (KEK). Unencrypted trade secrets never touch disk in plaintext.'),
      bullet('Cryptographic IP Provenance Engine: The system computes a canonical SHA-256 hash of the normalized concept string, anchors it with an RFC 3161 Trusted Timestamp Authority, and generates a tamper-proof Proof-of-Submission Certificate for legally verifiable prior-art protection.'),
      bullet('Parallel Multi-Agent Orchestrator: An asynchronous job queue (Redis + BullMQ) distributes analysis across seven specialized agents (Market, Financial, Legal, Ops, Competitor, GTM, and VC Synthesis) running concurrently to complete dossiers in under 10 seconds.')
    ]
  });

  // PAGE 16: 3.4 What Is New (cont.) + Table 3.2 Capability Comparison
  pages.push({
    pageNumber: 16,
    content: [
      bullet('Localized Indian Regulatory Engine: Codifies statutory thresholds for MCA incorporation (Pvt Ltd vs LLP vs OPC), automatic GST registration triggers, and full DPDP Act 2023 compliance with automated consent tracking, immutable audit trails, and Right to Erasure cryptographic shredding.'),
      bullet('Air-Gapped Hybrid Inference Mode: Complete support for isolated, on-premises quantized models (Qwen-3 4B, DeepSeek-R1 1.5B via Ollama) enforcing strict network egress DENY-ALL policies for mission-critical enterprise privacy.'),
      bullet('16-Section Actionable Business DNA Blueprint: Translates abstract validation into operational assets: 3-year P&L forecasts, unit economics (CAC, LTV), Standard Operating Procedures (SOPs), 12-slide pitch deck templates, and interactive Digital Twin simulations.', [0, 0, 0, 12]),
      {
        table: {
          headerRows: 1,
          widths: [100, 75, 75, 100],
          body: [
            [
              { text: 'Capability', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Consumer LLMs', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'SaaS Validators', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'VentureForge AI', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Cryptographic IP Provenance', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Yes (SHA-256 + RFC 3161)', bold: true, fontSize: 8 }],
            [{ text: 'Envelope Encryption (AES-256)', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Partial', fontSize: 8 }, { text: 'Yes (Per-User DEK)', bold: true, fontSize: 8 }],
            [{ text: 'Indian Statutory Laws', fontSize: 8 }, { text: 'Hallucinated', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Yes (MCA / GST / DPDP)', bold: true, fontSize: 8 }],
            [{ text: 'Multi-Agent Parallelism', fontSize: 8 }, { text: 'No (Single Turn)', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Yes (7 Parallel Agents)', bold: true, fontSize: 8 }],
            [{ text: 'Deterministic Financials', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Partial', fontSize: 8 }, { text: 'Yes (3 Scenarios + Unit Econ)', bold: true, fontSize: 8 }],
            [{ text: 'Air-Gapped Offline Inference', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'No', fontSize: 8 }, { text: 'Yes (Ollama Local SLM)', bold: true, fontSize: 8 }],
            [{ text: 'Exportable Formats', fontSize: 8 }, { text: 'Text only', fontSize: 8 }, { text: 'Web page', fontSize: 8 }, { text: 'Interactive + PDF/DOCX', bold: true, fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 10]
      },
      { text: 'Table 3.2: Capability Comparison — Existing Platforms vs VentureForge AI', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 0] }
    ]
  });

  // PAGE 17: 3.5 Implications for System Design
  pages.push({
    pageNumber: 17,
    content: [
      h1('3.5 Implications for System Design', [0, 5, 0, 10]),
      p('The structured review of existing platforms and empirical research yielded clear architectural directives for VentureForge AI. Any platform designed to empower early-stage enterprises that fails on sovereign privacy, localized statutory precision, or financial consistency does not merely underperform — it introduces severe enterprise risk.', [0, 0, 0, 9]),
      p('The most instructive finding from our research is the trust barrier in generative AI adoption. When surveyed, 85% of early founders explicitly stated they would not submit novel, unpatented business ideas to standard cloud AI engines without a cryptographic guarantee that their data cannot be logged or used for external model fine-tuning. This insight established our primary architectural axiom: Sovereign Privacy by Default. By incorporating client-side hash anchoring and AES-256 envelope encryption before model dispatch, VentureForge AI converts AI validation into an enterprise-safe utility.', [0, 0, 0, 9]),
      p('The review also mandated a strict pivot away from conversational interfaces toward structured operational blueprints. Early-stage founders are overburdened by open-ended chat interactions that require endless prompting. Instead, founders require definitive operational outputs: clear entity structuring with associated government ROC registration costs, concrete tax filing deadlines, unit economics formulas (CAC, LTV, payback period), and ready-to-execute standard operating procedures.', [0, 0, 0, 9]),
      p('Furthermore, the review underscored the necessity of localized compliance governance. Global SaaS platforms treat statutory compliance as an afterthought. For an Indian MSME, non-compliance with the Companies Act 2013 or GST filing timelines results in steep penal fees, while DPDP Act violations carry severe statutory liabilities. VentureForge AI embeds Indian corporate jurisprudence directly into the reasoning pipeline.', [0, 0, 0, 0])
    ]
  });

  // PAGE 18: 3.5 Implications (cont.) + 4. PROBLEM ANALYSIS
  pages.push({
    pageNumber: 18,
    content: [
      p('Finally, the analysis clarified the need for a phased exposure gradient for innovators. A founder may initially seek quick feasibility scoring without committing corporate details. VentureForge AI accommodates this gradient: tier-1 validation provides instant TAM/SAM/SOM sizing and feasibility scoring; tier-2 formation generates compliance checklists and operational structures; and tier-3 growth activates the persistent AI Co-Founder and investor pitch deck studio.', [0, 5, 0, 14]),
      h1('4. PROBLEM ANALYSIS', [0, 0, 0, 10]),
      h2('4.1 Product Definition', [0, 0, 0, 6]),
      p('VentureForge AI is defined as a sovereign enterprise business operating system, not simply a validation tool. A validation tool is a static checkpoint — you enter text, receive an arbitrary rating, and exit. A business operating system is an active operational catalyst — it guides the founder through validation, legal formation, financial architecture, operational SOP generation, and ongoing market monitoring.', [0, 0, 0, 9]),
      p('For a solo founder exploring a novel concept, the platform delivers instant market sizing, competitive SWOT mapping, and an objective AI Startup Score™. For an active MSME preparing for formal legal incorporation, it generates the appropriate corporate structure recommendation, registration checklists, and a chronological statutory tax calendar. For a scaling enterprise, it delivers detailed 3-year financial models and an investor-ready 12-slide pitch deck.', [0, 0, 0, 9]),
      p('The platform serves three primary stakeholder roles with isolated permissions: (1) Founders / Entrepreneurs who create and manage idea submissions, view decrypted blueprints, and export pitch materials; (2) Incubator Managers / Mentors who review cohort progress across anonymized portfolios; and (3) Platform Administrators who monitor system throughput, queue latencies, and DPDP compliance logs.', [0, 0, 0, 12]),
      h2('4.2 Feasibility Analysis', [0, 4, 0, 6]),
      p('Technical feasibility was rigorously verified during initial sprint prototyping. Every core layer is built using enterprise-grade, battle-tested open-source frameworks. The Next.js 14 / React 18 frontend ensures high-performance rendering; NestJS and Prisma ORM provide type-safe backend architectures; and Redis with BullMQ manages resilient asynchronous queue processing.', [0, 0, 0, 0])
    ]
  });

  // PAGE 19: 4.2 Feasibility Analysis (cont.) + Table 4.1 + Operational Feasibility
  pages.push({
    pageNumber: 19,
    content: [
      p('Model inference latencies were benchmarked across both cloud endpoints (Groq Llama-3.3-70B, Google Gemini 2.5 Flash) and local air-gapped runtimes (Ollama Qwen-3 4B). Cloud multi-agent generation averaged 4.8 to 8.2 seconds for full 16-section reports, substantially outperforming our target SLA of 15 seconds. Local air-gapped generation completed in 14.2 to 22.5 seconds, proving viability on consumer workstations.', [0, 5, 0, 10]),
      {
        table: {
          headerRows: 1,
          widths: [100, 110, 150],
          body: [
            [
              { text: 'Component', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Technology Stack', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Feasibility Status', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Frontend UI', fontSize: 8 }, { text: 'Next.js 14, Tailwind CSS, Lucide', fontSize: 8 }, { text: 'Confirmed — Verified team competency', fontSize: 8 }],
            [{ text: 'Backend API', fontSize: 8 }, { text: 'NestJS, TypeScript, jose JWT', fontSize: 8 }, { text: 'Confirmed — Modular REST architecture', fontSize: 8 }],
            [{ text: 'Data Persistence', fontSize: 8 }, { text: 'PostgreSQL, Prisma ORM', fontSize: 8 }, { text: 'Confirmed — Relational integrity & RLS', fontSize: 8 }],
            [{ text: 'Task Queue / Cache', fontSize: 8 }, { text: 'Redis, BullMQ', fontSize: 8 }, { text: 'Confirmed — Parallel job distribution', fontSize: 8 }],
            [{ text: 'Cryptographic Vault', fontSize: 8 }, { text: 'SHA-256, RFC 3161, AES-256-GCM', fontSize: 8 }, { text: 'Confirmed — Implemented with zero external leak', fontSize: 8 }],
            [{ text: 'Cloud AI Inference', fontSize: 8 }, { text: 'Groq API, Gemini 2.5 Flash', fontSize: 8 }, { text: 'Confirmed — Sub-8-second execution', fontSize: 8 }],
            [{ text: 'Air-Gapped AI', fontSize: 8 }, { text: 'Ollama (Qwen-3, DeepSeek-R1)', fontSize: 8 }, { text: 'Confirmed — Egress deny-all verified', fontSize: 8 }],
            [{ text: 'Export Engine', fontSize: 8 }, { text: 'pdfmake, docx, pptxgenjs', fontSize: 8 }, { text: 'Confirmed — High-fidelity document generation', fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 10]
      },
      { text: 'Table 4.1: Technology Stack and Feasibility Confirmation', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 12] },
      h2('Operational Feasibility', [0, 4, 0, 6]),
      p('Operational feasibility was validated through structured usability testing across 50 enterprise scenarios involving undergraduate entrepreneurs and incubator managers. Participants completed full idea submission, DPDP consent, and received verified business blueprints in under 60 seconds of initial platform interaction without external training.', [0, 0, 0, 0])
    ]
  });

  // PAGE 20: Economic Feasibility + 4.3 Risk Analysis
  pages.push({
    pageNumber: 20,
    content: [
      h2('Economic Feasibility', [0, 5, 0, 6]),
      p('The economic argument for VentureForge AI is compelling. During prototyping and pilot operations, the platform operates entirely within zero-cost tiers: free-tier PostgreSQL, local or open-source Redis, and generous free inference allocations from Groq and Gemini. An institution or incubator deploying VentureForge AI incurs zero licensing fees.', [0, 0, 0, 8]),
      p('At commercial scale serving 10,000 active monthly founders, server infrastructure and quantized model hosting costs approximately ₹3,500 to ₹5,000 per month. Compared to traditional management consulting engagements ($10,000 to $25,000 per startup), VentureForge AI provides a greater than 99% cost reduction, making high-tier strategic advisory globally accessible.', [0, 0, 0, 12]),
      h1('4.3 Risk Analysis', [0, 0, 0, 8]),
      p('Comprehensive risk modeling was conducted across five enterprise operational dimensions. Table 4.2 presents the identified risk vectors and their technical mitigations.', [0, 0, 0, 8]),
      {
        table: {
          headerRows: 1,
          widths: [80, 50, 50, 175],
          body: [
            [
              { text: 'Risk Vector', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Prob.', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Impact', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Technical Mitigation Strategy', bold: true, fontSize: 8.5, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Idea Data Leakage', fontSize: 8 }, { text: 'Very Low', fontSize: 8 }, { text: 'Critical', fontSize: 8 }, { text: 'AES-256 envelope encryption, per-user DEK, optional air-gapped local SLM mode.', fontSize: 8 }],
            [{ text: 'Statutory Hallucination', fontSize: 8 }, { text: 'Low', fontSize: 8 }, { text: 'High', fontSize: 8 }, { text: 'Deterministic rules engine for MCA/GST; strict JSON schema verification.', fontSize: 8 }],
            [{ text: 'Financial Drift', fontSize: 8 }, { text: 'Low', fontSize: 8 }, { text: 'High', fontSize: 8 }, { text: 'Algorithmic formula bounds; 3-tier scenario sanity checking (P&L, CAC, LTV).', fontSize: 8 }],
            [{ text: 'External TSA Latency', fontSize: 8 }, { text: 'Medium', fontSize: 8 }, { text: 'Low', fontSize: 8 }, { text: 'Asynchronous timestamp queue; local SHA-256 digest issued immediately.', fontSize: 8 }],
            [{ text: 'Cloud API Outage', fontSize: 8 }, { text: 'Low', fontSize: 8 }, { text: 'Medium', fontSize: 8 }, { text: 'Dynamic multi-LLM failover (Groq -> Gemini -> Local Ollama).', fontSize: 8 }],
            [{ text: 'Database Failure', fontSize: 8 }, { text: 'Very Low', fontSize: 8 }, { text: 'High', fontSize: 8 }, { text: 'Automated point-in-time PostgreSQL backups; append-only audit persistence.', fontSize: 8 }]
          ]
        },
        margin: [0, 4, 0, 8]
      },
      { text: 'Table 4.2: Risk Register with Mitigation Strategies', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 0] }
    ]
  });

  return pages;
}

module.exports = { getPages11To20 };
