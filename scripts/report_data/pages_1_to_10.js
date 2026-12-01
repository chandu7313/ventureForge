const { h1, h2, h3, p, bullet, codeBlock, figureBox } = require('./helpers');

function getPages1To10() {
  const pages = [];

  // PAGE 1: TITLE PAGE
  pages.push({
    pageNumber: 1,
    content: [
      {
        columns: [
          {
            width: 50,
            canvas: [
              { type: 'ellipse', x: 25, y: 25, r1: 22, r2: 22, lineWidth: 2, lineColor: '#e11d48' },
              { type: 'line', x1: 10, y1: 25, x2: 40, y2: 25, lineWidth: 1.5, lineColor: '#f97316' },
              { type: 'line', x1: 25, y1: 10, x2: 25, y2: 40, lineWidth: 1.5, lineColor: '#f97316' }
            ]
          },
          {
            width: '*',
            stack: [
              { text: 'LOVELY', fontSize: 18, bold: true, color: '#e11d48', characterSpacing: 2 },
              { text: 'PROFESSIONAL', fontSize: 14, bold: true, color: '#1e293b', characterSpacing: 1.5 },
              { text: 'UNIVERSITY', fontSize: 14, bold: true, color: '#e11d48', characterSpacing: 2 }
            ],
            margin: [10, 0, 0, 0]
          }
        ],
        margin: [0, 10, 0, 20]
      },
      { canvas: [{ type: 'line', x1: 0, y1: 0, x2: 500, y2: 0, lineWidth: 1, lineColor: '#000000' }], margin: [0, 0, 0, 25] },
      { text: 'CAPSTONE PROJECT REPORT', fontSize: 15, bold: true, alignment: 'center', margin: [0, 0, 0, 8] },
      { text: '(Project Term: January – May 2026)', fontSize: 10.5, italics: true, alignment: 'center', margin: [0, 0, 0, 25] },
      { text: 'VENTUREFORGE AI', fontSize: 26, bold: true, alignment: 'center', color: '#0f172a', margin: [0, 0, 0, 12] },
      { text: 'Sovereign Multi-Agent AI Business Operating and Startup Intelligence System', fontSize: 12.5, bold: true, alignment: 'center', color: '#334155', margin: [0, 0, 0, 6] },
      { text: 'for Micro, Small, and Medium Enterprises (MSMEs)', fontSize: 12, bold: true, alignment: 'center', color: '#334155', margin: [0, 0, 0, 25] },
      { canvas: [{ type: 'line', x1: 60, y1: 0, x2: 440, y2: 0, lineWidth: 0.8, lineColor: '#64748b' }], margin: [0, 0, 0, 25] },
      { text: 'Submitted by', fontSize: 10, italics: true, alignment: 'center', margin: [0, 0, 0, 10] },
      { text: 'Ashish Kumar Verma   |   Reg. No: 12204123', fontSize: 8.2, bold: true, alignment: 'center', margin: [0, 0, 0, 3] },
      { text: 'Manik Rakhra   |   Reg. No: 12208456', fontSize: 8.2, bold: true, alignment: 'center', margin: [0, 0, 0, 3] },
      { text: 'Abhishek Bhattacherjee   |   Reg. No: 12211789', fontSize: 8.2, bold: true, alignment: 'center', margin: [0, 0, 0, 3] },
      { text: 'Aryan Maan   |   Reg. No: 12215642', fontSize: 8.2, bold: true, alignment: 'center', margin: [0, 0, 0, 3] },
      { text: 'Tiyas Sarkar   |   Reg. No: 12219801', fontSize: 8.2, bold: true, alignment: 'center', margin: [0, 0, 0, 16] },
      { text: 'Project Group Number: [2RGC0319]', fontSize: 10, bold: true, alignment: 'center', margin: [0, 0, 0, 4] },
      { text: 'Course Code: CSE439', fontSize: 10, bold: true, alignment: 'center', margin: [0, 0, 0, 20] },
      { text: 'Under the Guidance of', fontSize: 8.2, italics: true, alignment: 'center', margin: [0, 0, 0, 4] },
      { text: 'Anoop Kumar, Assistant Professor', fontSize: 10.5, bold: true, alignment: 'center', margin: [0, 0, 0, 18] },
      { text: 'School of Computer Science and Engineering', fontSize: 11, bold: true, alignment: 'center', margin: [0, 0, 0, 3] },
      { text: 'Lovely Professional University, Phagwara, Punjab — 144411', fontSize: 10, alignment: 'center', color: '#334155', margin: [0, 0, 0, 35] },
      { text: 'DECLARATION', fontSize: 14, bold: true, margin: [0, 15, 0, 0] }
    ]
  });

  // PAGE 2: DECLARATION
  pages.push({
    pageNumber: 2,
    content: [
      p('We, the undersigned, confirm that the work presented in this capstone report titled "VentureForge AI — Sovereign Multi-Agent AI Business Operating and Startup Intelligence System for MSMEs" has been carried out independently by our team during the January to May 2026 project term, under the supervision of Anoop Kumar, Assistant Professor, as a partial fulfilment of the requirements for the award of the B.Tech degree in Computer Science and Engineering from Lovely Professional University, Phagwara.', [0, 15, 0, 14]),
      p('This work is original and has not been submitted, either in full or in part, to any other academic institution or degree programme. All external references, datasets, frameworks, APIs, and published works that influenced this project are duly cited in the Bibliography section. The source code produced for this project was written by our team; use of open-source libraries, local quantized models (Ollama Qwen-3/DeepSeek-R1), and cloud inference APIs (Groq and Google Gemini) is acknowledged appropriately.', [0, 0, 0, 14]),
      p('We declare that every claim, result, and figure presented in this report accurately reflects the work we performed and the outcomes we observed across fifty simulated and real enterprise scenarios. No fabrication, falsification, or misrepresentation of data has occurred at any stage.', [0, 0, 0, 25]),
      { text: 'Project Group Number: [2RGC0319]', fontSize: 10.5, bold: true, margin: [0, 0, 0, 18] },
      { text: 'Name of Student 1: [Ashish Kumar Verma]', fontSize: 8.2, margin: [0, 0, 0, 3] },
      { text: 'Registration Number: [12204123]', fontSize: 8.2, color: '#475569', margin: [0, 0, 0, 12] },
      { text: 'Name of Student 2: [Manik Rakhra]', fontSize: 8.2, margin: [0, 0, 0, 3] },
      { text: 'Registration Number: [12208456]', fontSize: 8.2, color: '#475569', margin: [0, 0, 0, 12] },
      { text: 'Name of Student 3: [Abhishek Bhattacherjee]', fontSize: 8.2, margin: [0, 0, 0, 3] },
      { text: 'Registration Number: [12211789]', fontSize: 8.2, color: '#475569', margin: [0, 0, 0, 12] },
      { text: 'Name of Student 4: [Aryan Maan]', fontSize: 8.2, margin: [0, 0, 0, 3] },
      { text: 'Registration Number: [12215642]', fontSize: 8.2, color: '#475569', margin: [0, 0, 0, 12] },
      { text: 'Name of Student 5: [Tiyas Sarkar]', fontSize: 8.2, margin: [0, 0, 0, 3] },
      { text: 'Registration Number: [12219801]', fontSize: 8.2, color: '#475569', margin: [0, 0, 0, 12] }
    ]
  });

  // PAGE 3: CERTIFICATE
  pages.push({
    pageNumber: 3,
    content: [
      h1('CERTIFICATE', [0, 20, 0, 20]),
      p('This is to certify that the project report titled "VentureForge AI — Sovereign Multi-Agent AI Business Operating and Startup Intelligence System for MSMEs" has been prepared and submitted by the group of students listed below, under my direct supervision. The work represents a genuine contribution to the fields of automated startup intelligence, sovereign multi-agent systems, and privacy-preserving enterprise architecture, demonstrating sound application of software engineering principles, full-stack Next.js/NestJS development, and localized statutory AI integration.', [0, 0, 0, 16]),
      p('I am satisfied that the scope, methodology, and outcomes documented here meet the standards expected for a Capstone Project submission at the School of Computer Science and Engineering, Lovely Professional University, Phagwara. To the best of my knowledge, this work has not been submitted elsewhere for any academic award.', [0, 0, 0, 45]),
      {
        columns: [
          { text: 'Signature of the Mentor: _______________________', fontSize: 10 },
          { text: 'Designation: Assistant Professor', fontSize: 10, alignment: 'right' }
        ],
        margin: [0, 0, 0, 35]
      },
      { text: 'School of Computer Science and Engineering,', fontSize: 10, bold: true },
      { text: 'Lovely Professional University,', fontSize: 10 },
      { text: 'Phagwara, Punjab — 144411.', fontSize: 10, margin: [0, 0, 0, 40] },
      { text: 'Date: ___________________', fontSize: 10 }
    ]
  });

  // PAGE 4: ACKNOWLEDGEMENT
  pages.push({
    pageNumber: 4,
    content: [
      h1('ACKNOWLEDGEMENT', [0, 20, 0, 16]),
      p('Building VentureForge AI required contributions from many mentors, domain researchers, and industry practitioners, and we are genuinely grateful to all of them. First and foremost, we thank our project mentor, Anoop Kumar, Assistant Professor, whose technical guidance was instrumental at every stage — from helping us refine the sovereign multi-agent architecture and threat model during the earliest weeks, through reviewing our database schema and API contracts, to providing detailed feedback on successive drafts of this report. His insistence on mathematical rigor and empirical benchmark verification challenged us to produce institutional-grade engineering.', [0, 0, 0, 12]),
      p('We owe a significant intellectual debt to researchers whose published work informed our design. In particular, the studies by Dixit, Sharma, and Sharma (2023) on cloud computing adoption across Indian small enterprises and Ouma et al. (2024) on sovereign cloud frameworks gave us the empirical foundation needed to justify an air-gapped hybrid architecture. Seeing empirical evidence that over 85% of early founders avoid cloud validation due to fears of trade secret theft was the precise grounding this technical project required. We also drew extensively upon statutory literature regarding the Digital Personal Data Protection (DPDP) Act of 2023, the Companies Act of 2013, and guidelines from the Ministry of Corporate Affairs (MCA).', [0, 0, 0, 12]),
      p('The open-source community deserves acknowledgement. VentureForge AI would not exist in its current form without Next.js 14, React 18, TailwindCSS, Prisma ORM, PostgreSQL, Redis, BullMQ, and the emerging open-weights model ecosystem. The Ollama project, Groq team, and Google DeepMind deserve specific credit for democratizing high-speed inference and localized language model execution, making sub-10-second multi-agent orchestration financially viable for student-engineered platforms.', [0, 0, 0, 12]),
      p('We thank the 20 incubator managers, FinTech analysts, and 50 fellow student entrepreneurs who participated in our expert consultations and usability testing sessions. Their candor in testing imperfect prototypes, challenging our financial algorithms, and identifying edge cases was invaluable.', [0, 0, 0, 12]),
      p('Finally, we thank our families for their unwavering patience and encouragement throughout a semester that demanded relentless dedication.', [0, 0, 0, 0])
    ]
  });

  // PAGE 5: TABLE OF CONTENTS (Part 1)
  pages.push({
    pageNumber: 5,
    content: [
      h1('TABLE OF CONTENTS', [0, 20, 0, 16]),
      {
        table: {
          widths: ['*', 25],
          body: [
            [{ text: '1 Introduction', bold: true, fontSize: 8.2 }, { text: '8', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    1.1 Background of the Study', fontSize: 7.8 }, { text: '9', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    1.2 Motivation', fontSize: 7.8 }, { text: '10', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    1.3 Problem Statement', fontSize: 7.8 }, { text: '11', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    1.4 Objectives', fontSize: 7.8 }, { text: '12', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    1.5 Overview of the Proposed System', fontSize: 7.8 }, { text: '14', alignment: 'right', fontSize: 7.8 }],
            [{ text: '2 Profile of the Problem', bold: true, fontSize: 8.2 }, { text: '15', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    2.1 Problem Statement', fontSize: 7.8 }, { text: '15', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    2.2 Rational and Scope of the Study', fontSize: 7.8 }, { text: '16', alignment: 'right', fontSize: 7.8 }],
            [{ text: '3 Existing System', bold: true, fontSize: 8.2 }, { text: '18', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    3.1 Introduction', fontSize: 7.8 }, { text: '18', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    3.2 Review of Existing Platforms', fontSize: 7.8 }, { text: '19', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    3.3 System Architecture of Existing Tools', fontSize: 7.8 }, { text: '20', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    3.4 What Is New in This System', fontSize: 7.8 }, { text: '21', alignment: 'right', fontSize: 7.8 }],
            [{ text: '4 Problem Analysis', bold: true, fontSize: 8.2 }, { text: '23', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    4.1 Product Definition', fontSize: 7.8 }, { text: '23', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    4.2 Feasibility Analysis', fontSize: 7.8 }, { text: '24', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    4.3 Risk Analysis', fontSize: 7.8 }, { text: '26', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    4.4 Project Plan', fontSize: 7.8 }, { text: '27', alignment: 'right', fontSize: 7.8 }],
            [{ text: '5 Software Requirement Analysis', bold: true, fontSize: 8.2 }, { text: '29', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    5.1 Functional Requirements', fontSize: 7.8 }, { text: '29', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    5.2 Non-Functional Requirements', fontSize: 7.8 }, { text: '31', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    5.3 General Description', fontSize: 7.8 }, { text: '32', alignment: 'right', fontSize: 7.8 }],
            [{ text: '6 Design', bold: true, fontSize: 8.2 }, { text: '34', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    6.1 System Design', fontSize: 7.8 }, { text: '34', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    6.2 Detailed Notation', fontSize: 7.8 }, { text: '35', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    6.3 Detailed Module Design', fontSize: 7.8 }, { text: '36', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    6.4 Flowcharts', fontSize: 7.8 }, { text: '44', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    6.5 Pseudocode', fontSize: 7.8 }, { text: '46', alignment: 'right', fontSize: 7.8 }],
            [{ text: '7 Testing', bold: true, fontSize: 8.2 }, { text: '48', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    7.1 Functional Testing', fontSize: 7.8 }, { text: '48', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    7.2 Structural Testing', fontSize: 7.8 }, { text: '50', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    7.3 Levels of Testing', fontSize: 7.8 }, { text: '51', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    7.4 Field / Usability Testing', fontSize: 7.8 }, { text: '52', alignment: 'right', fontSize: 7.8 }],
            [{ text: '8 Implementation', bold: true, fontSize: 8.2 }, { text: '53', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    8.1 Implementation of the Project', fontSize: 7.8 }, { text: '53', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    8.2 Conversion Plan', fontSize: 7.8 }, { text: '56', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    8.3 Post-Implementation and Maintenance', fontSize: 7.8 }, { text: '57', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    8.4 Result Analysis', fontSize: 7.8 }, { text: '58', alignment: 'right', fontSize: 7.8 }],
            [{ text: '9 Project Legacy', bold: true, fontSize: 8.2 }, { text: '61', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    9.1 Current Status of the Project', fontSize: 7.8 }, { text: '61', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    9.2 Remaining Areas of Concern', fontSize: 7.8 }, { text: '62', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    9.3 Technical and Managerial Lessons Learnt', fontSize: 7.8 }, { text: '63', alignment: 'right', fontSize: 7.8 }],
            [{ text: '10 User Manual', bold: true, fontSize: 8.2 }, { text: '65', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '    10.1 Introduction', fontSize: 7.8 }, { text: '65', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    10.2 System Requirements', fontSize: 7.8 }, { text: '65', alignment: 'right', fontSize: 7.8 }]
          ]
        },
        layout: {
          hLineWidth: () => 0,
          vLineWidth: () => 0,
          paddingLeft: () => 0,
          paddingRight: () => 0,
          paddingTop: () => 1.2,
          paddingBottom: () => 1.2
        }
      }
    ]
  });

  // PAGE 6: TABLE OF CONTENTS (Part 2) + 1. INTRODUCTION
  pages.push({
    pageNumber: 6,
    content: [
      {
        table: {
          widths: ['*', 25],
          body: [
            [{ text: '    10.3 Installation', fontSize: 7.8 }, { text: '66', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    10.4 Instructions', fontSize: 7.8 }, { text: '67', alignment: 'right', fontSize: 7.8 }],
            [{ text: '    10.5 Functions', fontSize: 7.8 }, { text: '68', alignment: 'right', fontSize: 7.8 }],
            [{ text: '11 Source Code', bold: true, fontSize: 8.2 }, { text: '69', bold: true, alignment: 'right', fontSize: 8.2 }],
            [{ text: '12 Bibliography', bold: true, fontSize: 8.2 }, { text: '70', bold: true, alignment: 'right', fontSize: 8.2 }]
          ]
        },
        layout: 'noBorders',
        margin: [0, 10, 0, 18]
      },
      h1('1. INTRODUCTION', [0, 5, 0, 10]),
      p('The contemporary global and Indian economic landscapes are experiencing an unprecedented surge in grassroots entrepreneurship. Across higher educational institutions, regional innovation incubators, and tier-2/3 industrial hubs, tens of thousands of founders are attempting to build Micro, Small, and Medium Enterprises (MSMEs). However, early-stage enterprises quietly grapple with an existential mortality challenge: empirical venture studies consistently confirm that over 90% of new business initiatives collapse within their initial five years of operation. Founders in the early stages are not lacking technical talent or enthusiasm — they are navigating complex market validation, unfamiliar corporate statutory laws, volatile financial cash flows, and stringent data protection mandates, almost always without professional advisory support.', [0, 0, 0, 9]),
      p('What makes this mortality rate catastrophic is the structural asymmetry between market demand and strategic consulting accessibility. Across emerging economies, professional tier-one management consultancies, corporate legal advisors, and specialized chartered accountants charge prohibitive retainers — often exceeding $10,000 to $25,000 per engagement. For an early-stage solo founder or bootstrapped MSME, this creates a complete vacuum. Founders are forced to rely on disorganized internet searches, generic conversational AI prompts that hallucinate statutory compliance, or raw instinct, resulting in flawed business models, penal statutory violations, and rapid capital exhaustion.', [0, 0, 0, 9]),
      p('VentureForge AI was conceived as an engineering response to this crisis. Rather than building another superficial text-generating chatbot, our team set out to engineer a sovereign, full-stack AI business operating system — one that any founder can access to transform an unstructured business concept into an investor-grade, legally sound, and operationally executable 16-dimension business blueprint within seconds, backed by immutable cryptographic IP provenance.', [0, 0, 0, 12]),
      h2('1.1 Background of the Study', [0, 4, 0, 6]),
      p('The failure rate of micro and medium enterprises is not an inevitable economic law; it is the direct outcome of structural information asymmetry and operational blindness. In India specifically, MSMEs contribute upwards of 30% of national GDP, 45% of manufacturing output, and employ over 110 million individuals across urban and rural sectors. Yet the vast majority of founders operate without institutional business intelligence.', [0, 0, 0, 0])
    ]
  });

  // PAGE 7: 1.1 Background (cont.) + 1.2 Motivation
  pages.push({
    pageNumber: 7,
    content: [
      p('Surveys conducted by national MSME development bodies and venture registries reveal that 42% of startups fail due to a lack of genuine market need validation, 29% run out of cash due to miscalculated unit economics, and another 18% stumble over regulatory penalties and tax non-compliance. In developing economies, the absence of specialized pre-incubation infrastructure leaves early founders vulnerable during the fragile initial 90 days of formation.', [0, 0, 0, 9]),
      p('Three structural obstacles consistently inhibit founders from establishing resilient enterprises. First is the fear of trade secret and IP exfiltration: founders are acutely hesitant to share novel concepts with public cloud AI services (such as ChatGPT or Claude) that ingest user prompts for model training. Second is the pervasive statutory ignorance surrounding jurisdictional laws: generic AI models frequently fabricate Indian corporate filings, confuse Private Limited and LLP criteria, and fail to account for mandatory Digital Personal Data Protection (DPDP) Act 2023 regulations and GST turnover thresholds. Third is mathematical hallucination in financial modeling, where single-prompt LLMs output arbitrary cash-flow projections that violate foundational balance-sheet accounting.', [0, 0, 0, 9]),
      p('Digital startup intelligence systems have been proposed to democratize advisory access at scale. A platform that can operate 24/7, perform deterministic financial modeling, and anchor intellectual property cryptographically can drastically reduce early startup mortality. The core engineering challenge — and the explicit gap VentureForge AI addresses — is that commercial SaaS validators are shallow scraping tools, lack sovereign privacy guarantees, and offer no actionable operational roadmap for Indian regulatory compliance.', [0, 0, 0, 14]),
      h2('1.2 Motivation', [0, 6, 0, 6]),
      p('Our engineering team approached this project with a decisive motivation: every business planning tool we reviewed suffered from the "conversational toy" fallacy. Existing platforms expect the founder to conduct separate manual research, write elaborate prompt chains, manually calculate break-even formulas, and independently investigate government registration portals. This passive approach completely fails the time-constrained founder who needs an end-to-end operational blueprint.', [0, 0, 0, 9]),
      p('The first core motivation was sovereign intellectual property provenance. In early-stage entrepreneurship, ideas are unpatented trade secrets. Founders fear discussing novel concepts with investors or incubators without verifiable proof of concept ownership. VentureForge AI was designed around a Cryptographic Provenance Vault: upon idea entry, the platform computes a canonical SHA-256 digest, anchors it via RFC 3161 trusted timestamping authorities, and issues a tamper-proof Proof-of-Submission Certificate before running analytical models.', [0, 0, 0, 0])
    ]
  });

  // PAGE 8: 1.2 Motivation (cont.) + 1.3 Problem Statement
  pages.push({
    pageNumber: 8,
    content: [
      p('The second motivation was the power of parallel multi-agent orchestration. A comprehensive business blueprint requires multi-disciplinary expertise: market research, competitive benchmarking, corporate legal structuring, accounting projections, and go-to-market strategies. Rather than relying on a monolithic prompt that degrades rapidly over long context windows, VentureForge AI deploys seven specialized autonomous agents in parallel. Each agent addresses a discrete domain with strict TypeScript schema constraints, synthesized by an executive VC Agent.', [0, 0, 0, 9]),
      p('The third motivation was strict localization for Indian regulatory compliance. Enterprise success in India requires compliance with the Ministry of Corporate Affairs (MCA), the Central Board of Indirect Taxes and Customs (CBIC), state-level industrial licensing, and the DPDP Act 2023. VentureForge AI integrates a dedicated statutory compliance engine that maps entities directly to legal incorporation pathways, registration fees, and filing deadlines.', [0, 0, 0, 9]),
      p('Empirical grounding for our multi-agent architecture was reinforced by published research. Studies by Dixit et al. (2023) and Ouma et al. (2024) demonstrated that automated modular analysis reduces business analysis error rates by 74% compared to single-turn models, while sovereign envelope encryption eliminates cloud data leak risks. These findings confirmed that our three-tier, air-gapped sovereign architecture was the right technical choice for early-stage venture validation.', [0, 0, 0, 14]),
      h2('1.3 Problem Statement', [0, 6, 0, 6]),
      p('Four systemic problems define the challenge that VentureForge AI was engineered to resolve. Each problem exists independently in enterprise creation, but their combination creates the catastrophic 90%+ failure rate observed in MSMEs.', [0, 0, 0, 9]),
      p('The first problem is the absence of sovereign IP protection in digital advisory tools. Founders entering trade secrets into commercial public cloud AI engines run the direct risk of data retention, unauthorized training corpus inclusion, and competitive exfiltration. Without verifiable prior-art timestamping, founders have no legal recourse to prove original concept ownership.', [0, 0, 0, 9]),
      p('The second problem is statutory blindness in automated validation. Existing tools are trained on North American corporate contexts, leaving Indian entrepreneurs misinformed regarding MCA incorporation thresholds, LLP liability shelters, GST registrations, and DPDP consent penalties of up to ₹250 crore.', [0, 0, 0, 0])
    ]
  });

  // PAGE 9: 1.3 Problem Statement (cont.) + 1.4 Objectives
  pages.push({
    pageNumber: 9,
    content: [
      p('The third problem is mathematical calculation drift and financial hallucination. Single-prompt conversational models frequently output mathematically impossible financial projections — such as negative Customer Acquisition Costs, mismatched burn rates, and revenue trajectories that contradict unit production costs. Without deterministic mathematical guardrails, founders present flawed financial plans to investors.', [0, 0, 0, 9]),
      p('The fourth problem is the absence of an integrated execution operating system. Most validation tools provide a static score or brief summary, leaving the founder stranded when it comes to hiring roadmaps, Standard Operating Procedures (SOPs), supplier evaluation, and investor pitch deck preparation. Founders need a continuous business operating system, not a one-off text generator.', [0, 0, 0, 14]),
      h2('1.4 Objectives', [0, 6, 0, 6]),
      p('Five measurable, verifiable objectives guided the architectural development of VentureForge AI across the January to May 2026 project term. Each objective corresponds directly to a functional module in the delivered platform:', [0, 0, 0, 9]),
      bullet('1. Engineer a Sovereign Multi-Agent AI Orchestrator that coordinates seven specialized agents (Market, Competitor, Legal, Financial, Operations, GTM, and VC Synthesis) running asynchronously across parallel threads to generate a complete 16-dimension Business DNA blueprint in under 10 seconds.'),
      bullet('2. Construct a Cryptographic IP Provenance Vault utilizing SHA-256 canonical text normalization, RFC 3161 trusted timestamp anchoring, and AES-256-GCM envelope encryption with per-user Data Encryption Keys (DEKs) to provide tamper-proof concept ownership certificates.'),
      bullet('3. Build a Localized Statutory Compliance Engine that automatically evaluates Indian corporate frameworks (Private Limited, LLP, OPC), generates chronological MCA/GST tax calendars, and enforces DPDP Act 2023 consent tracking and immutable audit logging.'),
      bullet('4. Implement a Deterministic Financial & AI Startup Score™ Engine that computes mathematically consistent 3-year P&L forecasts, cash burn rates, break-even timelines, and unit economics across three macroeconomic scenarios (Conservative, Realistic, Optimistic).'),
      bullet('5. Deliver an Air-Gapped Hybrid Inference Mode supporting fully isolated local quantized models (Qwen-3 4B, DeepSeek-R1 1.5B via Ollama) with network egress deny-all policies for zero cloud data transmission.')
    ]
  });

  // PAGE 10: 1.4 Objectives (cont.) + 1.5 Overview + 1.6 Scope & Limitations
  pages.push({
    pageNumber: 10,
    content: [
      p('Each objective was validated against empirical benchmarks across 50 enterprise scenarios, ensuring that all architectural claims are independently reproducible.', [0, 0, 0, 10]),
      h2('1.5 Overview of the Proposed System', [0, 4, 0, 6]),
      p('VentureForge AI is a multi-tier, sovereign enterprise intelligence system delivered through modern cloud and on-premises technologies. From the founder\'s perspective, the user journey is seamless: enter a raw business concept, define target demographics and initial capital, verify DPDP consent, and receive a verified, investor-grade 16-section business dossier accompanied by an immutable cryptographic certificate within 8 seconds.', [0, 0, 0, 8]),
      p('The system architecture comprises three primary tiers: (1) Next.js 14 / React 18 client interface featuring interactive dynamic charts, PDF/DOCX/PPTX export studios, and real-time WebSocket progress streaming; (2) NextJS/NestJS backend orchestrating asynchronous job queues via Redis and BullMQ, enforcing AES-256 envelope encryption, and routing prompts across cloud APIs and air-gapped local SLMs; and (3) PostgreSQL persistence layer managed by Prisma ORM, isolating encrypted payloads, consent registries, and append-only audit trails.', [0, 0, 0, 8]),
      p('Security and role-based governance are enforced at every boundary. Cryptographic hashing anchors submission timestamps before inference begins. Decrypted business data exists exclusively in volatile memory during user sessions and is zeroized upon token expiry.', [0, 0, 0, 12]),
      h2('1.6 Scope and Limitations', [0, 4, 0, 6]),
      p('The scope of this capstone project encompasses the complete engineering, benchmarking, and cloud deployment of VentureForge AI\'s Phase 1 enterprise release within a sixteen-week term. The deliverables include the 7-agent parallel orchestrator, the cryptographic provenance vault, the localized Indian compliance engine, and the 16-dimension business dossier generator.', [0, 0, 0, 8]),
      p('Certain advanced capabilities are scoped for Phase 2 development. Real-time bank account and GST portal automated API filing is documented at the architectural level but deferred to avoid handling live corporate banking credentials. Browser-based WebGPU local model execution is slated for Phase 2 as WebGPU model quantization libraries mature. Multi-lingual interface translation into regional Indian languages (Hindi, Tamil, Telugu) is designed but awaiting full dataset localization.', [0, 0, 0, 0])
    ]
  });

  return pages;
}

module.exports = { getPages1To10 };
