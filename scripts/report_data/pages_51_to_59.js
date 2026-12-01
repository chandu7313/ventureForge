const { h1, h2, h3, p, bullet, codeBlock, figureBox } = require('./helpers');

function getPages51To59() {
  const pages = [];

  // PAGE 51: Listing 11.1 (cont.) + 11.2 Authentication Controller
  pages.push({
    pageNumber: 51,
    content: [
      codeBlock(
`model IdeaSubmission {
  id                String            @id @default(uuid())
  userId            String
  user              User              @relation(fields: [userId], references: [id])
  canonicalHash     String
  encryptedPayload  String
  iv                String
  authTag           String
  provenanceRecord  ProvenanceRecord?
  report            BusinessDnaReport?
  createdAt         DateTime          @default(now())
}`
      ),
      h2('11.2 Backend — Authentication & Consent Controller', [0, 8, 0, 4]),
      p('Listing 11.2: Founder Registration and DEK Generation (app/api/auth/signup/route.ts — excerpt)', [0, 0, 0, 4]),
      codeBlock(
`import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateUserDEK, encryptDEKWithMasterKEK } from '@/lib/security/crypto';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
  try {
    const { email, password, role = 'FOUNDER' } = await req.json();
    if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ error: 'User already exists' }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 10);
    const rawDEK = generateUserDEK();
    const dekCiphertext = encryptDEKWithMasterKEK(rawDEK);

    const user = await prisma.user.create({
      data: { email, passwordHash, role, dekCiphertext }
    });

    return NextResponse.json({ success: true, userId: user.id }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}`
      )
    ]
  });

  // PAGE 52: 11.3 AI Orchestrator + 11.4 Provenance & Envelope Encryption
  pages.push({
    pageNumber: 52,
    content: [
      h2('11.3 Backend — Multi-Agent AI Orchestrator', [0, 5, 0, 4]),
      p('Listing 11.3: Asynchronous Parallel Multi-Agent Dispatch (src/lib/ai/orchestrator.ts — excerpt)', [0, 0, 0, 4]),
      codeBlock(
`export async function orchestrateBusinessIntelligence(ideaContext: string, useAirGap = false) {
  if (useAirGap) {
    const localPrompt = \`Analyze startup idea. Output strict JSON: \${ideaContext}\`;
    return await generateWithOllama('qwen3:4b', localPrompt);
  }

  // Parallel multi-agent execution across specialized endpoints
  const [marketAgentRes, financialAgentRes, complianceAgentRes] = await Promise.all([
    executePrompt('groq', \`Analyze Market TAM/SAM/SOM & Competitors: \${ideaContext}\`),
    executePrompt('openrouter', \`Formulate Financials, Unit Economics & SOPs: \${ideaContext}\`),
    executePrompt('gemini', \`Evaluate Entity Structuring, Tax & DPDP Compliance: \${ideaContext}\`)
  ]);

  return { ...marketAgentRes, ...financialAgentRes, ...complianceAgentRes, synthesizedAt: new Date().toISOString() };
}`
      ),
      h2('11.4 Backend — Envelope Encryption & Provenance Service', [0, 6, 0, 4]),
      p('Listing 11.4: Provenance Digest & Envelope Cipher (src/lib/security/provenance.ts — excerpt)', [0, 0, 0, 4]),
      codeBlock(
`import { createHash, randomBytes, createCipheriv } from 'crypto';

export function generateIdeaProvenance(ideaText: string, userId: string) {
  const normalized = ideaText.trim().toLowerCase().replace(/\\s+/g, ' ');
  const timestamp = Date.now();
  const hashPayload = \`\${normalized}|\${userId}|\${timestamp}\`;
  const canonicalHash = createHash('sha256').update(hashPayload).digest('hex');
  return { canonicalHash, generatedTimestamp: timestamp };
}`
      )
    ]
  });

  // PAGE 53: Listing 11.4 (cont.) + 11.5 React Blueprint Dashboard Component
  pages.push({
    pageNumber: 53,
    content: [
      codeBlock(
`export function encryptPayloadWithDEK(plaintext: string, userDEK: Buffer) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', userDEK, iv);
  let ciphertext = cipher.update(plaintext, 'utf8', 'hex');
  ciphertext += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return { ciphertext, iv: iv.toString('hex'), authTag };
}`
      ),
      h2('11.5 Frontend — React Blueprint Dashboard Component', [0, 6, 0, 4]),
      p('Listing 11.5: Report Viewer and KPI Component (src/app/(dashboard)/report/[id]/page.tsx — excerpt)', [0, 0, 0, 4]),
      codeBlock(
`'use client';
import React, { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';

export default function ReportPage({ params }: { params: { id: string } }) {
  const [report, setReport] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    apiClient.get(\`/reports/\${params.id}\`).then(res => setReport(res.data));
  }, [params.id]);

  if (!report) return <div className="p-8 text-center text-slate-400">Loading Business DNA...</div>;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-50">
      <nav className="w-64 border-r border-slate-800 p-4 space-y-2">
        <button onClick={() => setActiveTab('market')} className="w-full text-left p-2 rounded">
          1. Market Sizing (TAM/SAM/SOM)
        </button>
        <button onClick={() => setActiveTab('financials')} className="w-full text-left p-2 rounded">
          2. 3-Year Financial Forecast
        </button>
      </nav>
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">{report.title}</h1>
        <div className="text-emerald-400 font-semibold">AI Startup Score: {report.score}/100</div>
      </main>
    </div>
  );
}`
      )
    ]
  });

  // PAGE 54: 11.6 Frontend API Interceptor + 11.7 ETHICS, DATA PRIVACY
  pages.push({
    pageNumber: 54,
    content: [
      h2('11.6 Frontend — API Client Interceptor', [0, 5, 0, 4]),
      p('Listing 11.6: JWT Auto-Injection Interceptor (src/lib/api-client.ts)', [0, 0, 0, 4]),
      codeBlock(
`import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
});

apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});`
      ),
      h1('11.7. ETHICS, DATA PRIVACY AND IMPLEMENTATION ROADMAP', [0, 8, 0, 8]),
      p('Platforms handling sensitive entrepreneurial intellectual property bear heavy ethical and statutory responsibilities. VentureForge AI was designed around privacy-preserving and non-exploitative axioms from the earliest design sprints.', [0, 0, 0, 8]),
      h2('11.7.1 Ethical Framework', [0, 2, 0, 4]),
      p('The ethical architecture of VentureForge AI draws upon four fundamental principles of information technology ethics: Autonomy, Beneficence, Non-Maleficence, and Justice:', [0, 0, 0, 6]),
      bullet('Autonomy: Founders retain complete, unilateral ownership of their intellectual property. Idea processing requires explicit pre-flight consent. Founders can invoke their Right to Erasure at any point, triggering permanent cryptographic DEK shredding.'),
      bullet('Beneficence: Features are evaluated strictly by whether they bolster founder resilience and prevent capital destruction. Algorithmic financial modeling enforces conservative baseline assumptions rather than inflated venture hype.', [0, 0, 0, 0])
    ]
  });

  // PAGE 55: 11.7.1 Ethical Framework (cont.) + 11.7.2 Data Privacy (Table 11.1)
  pages.push({
    pageNumber: 55,
    content: [
      bullet('Non-Maleficence: Zero trade secret exfiltration. By combining SHA-256 canonical hashing, RFC 3161 timestamping, and optional local air-gapped inference, the system protects vulnerable innovators against corporate espionage and predatory idea misappropriation.'),
      bullet('Justice: Demarginalizing high-tier strategic intelligence. High-quality corporate structuring and financial models are made accessible to bootstrapped founders, tier-2/3 MSMEs, and student innovators regardless of financial privilege.', [0, 0, 0, 10]),
      h1('11.7.2 Data Privacy Measures', [0, 0, 0, 8]),
      p('VentureForge AI implements stringent technical controls aligned directly with national and international data privacy benchmarks. Table 11.1 details the privacy controls.', [0, 0, 0, 8]),
      {
        table: {
          headerRows: 1,
          widths: [100, 150, 110],
          body: [
            [
              { text: 'Data Entity / Scope', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Implemented Technical Measure', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Statutory Standard', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Founder Identity', fontSize: 7.5 }, { text: 'Email hashed; session tokens stored in secure HTTP-only cookies; zero telemetry linkage.', fontSize: 7.5 }, { text: 'DPDP Act 2023 Sec. 4', fontSize: 7.5 }],
            [{ text: 'Startup Idea Text', fontSize: 7.5 }, { text: 'AES-256-GCM envelope encryption with per-user dynamic DEK; zero plaintext persistent on disk.', fontSize: 7.5 }, { text: 'ISO/IEC 27001 / OWASP', fontSize: 7.5 }],
            [{ text: 'IP Ownership Proof', fontSize: 7.5 }, { text: 'Canonical SHA-256 hash anchored to RFC 3161 TSA; verifiable certificate issued without exposing text.', fontSize: 7.5 }, { text: 'Indian Evidence Act Sec. 65B', fontSize: 7.5 }],
            [{ text: 'Inference Workload', fontSize: 7.5 }, { text: 'Zero-retention enterprise cloud agreements; local Ollama air-gapped fallback option.', fontSize: 7.5 }, { text: 'DPDP Act Sec. 6 (Purpose)', fontSize: 7.5 }],
            [{ text: 'Erasure & Shredding', fontSize: 7.5 }, { text: 'Cryptographic erasure endpoint immediately destroys user DEK, rendering data permanently unreadable.', fontSize: 7.5 }, { text: 'DPDP Act 2023 Sec. 12', fontSize: 7.5 }]
          ]
        },
        margin: [0, 4, 0, 8]
      },
      { text: 'Table 11.1: Data Privacy Measures and Compliance Standards', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 0] }
    ]
  });

  // PAGE 56: 11.7.3 Failure Recovery Protocol + 11.7.4 Roadmap (Table 11.3 Part 1)
  pages.push({
    pageNumber: 56,
    content: [
      h1('11.7.3 Failure Recovery and Integrity Protocol', [0, 5, 0, 6]),
      p('The failure recovery protocol defines system behavior during unexpected pipeline exceptions or model anomalies. Table 11.2 specifies operational recovery triggers.', [0, 0, 0, 6]),
      {
        table: {
          headerRows: 1,
          widths: [100, 140, 120],
          body: [
            [
              { text: 'Trigger Condition', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Platform Automated Response', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'System Escalation Action', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Cloud AI Timeout (>15s)', fontSize: 7.5 }, { text: 'Auto-retry with exponential backoff on backup provider (Gemini -> Groq).', fontSize: 7.5 }, { text: 'Switch to secondary cloud LLM; log timeout event in Redis.', fontSize: 7.5 }],
            [{ text: 'Network Egress Blocked', fontSize: 7.5 }, { text: 'Seamlessly route prompt to local on-premises Ollama instance.', fontSize: 7.5 }, { text: 'Emit air-gapped badge on frontend; alert system administrator.', fontSize: 7.5 }],
            [{ text: 'Financial Drift Detected', fontSize: 7.5 }, { text: 'VC Agent overrides contradictory figures using deterministic unit formulas.', fontSize: 7.5 }, { text: 'Flag report sections for recalculation; record anomaly log.', fontSize: 7.5 }],
            [{ text: 'DPDP Consent Revoked', fontSize: 7.5 }, { text: 'Immediate cryptographic DEK shredding and active session termination.', fontSize: 7.5 }, { text: 'Write immutable erasure record in access_logs table.', fontSize: 7.5 }]
          ]
        },
        margin: [0, 4, 0, 8]
      },
      { text: 'Table 11.2: Failure Recovery and Integrity Protocol', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 8] },
      h1('11.7.4 Phase 2 Implementation Roadmap', [0, 0, 0, 6]),
      p('The Phase 2 engineering roadmap outlines upcoming capabilities scheduled for deployment across the subsequent academic term. Table 11.3 outlines milestone targets.', [0, 0, 0, 6]),
      {
        table: {
          headerRows: 1,
          widths: [75, 65, 120, 100],
          body: [
            [
              { text: 'Phase Stage', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Timeline', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Core Engineering Activities', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' },
              { text: 'Target Deliverables', bold: true, fontSize: 8, fillColor: '#0f172a', color: '#ffffff' }
            ],
            [{ text: 'Phase 0 — MoUs', fontSize: 7.5 }, { text: 'Months 1–2', fontSize: 7.5 }, { text: 'Institutional partnerships with 5 university incubators; pilot cohort onboarding.', fontSize: 7.5 }, { text: '5 partner incubators; ethics clearance approved.', fontSize: 7.5 }],
            [{ text: 'Phase 1 — Core', fontSize: 7.5 }, { text: 'Months 3–6', fontSize: 7.5 }, { text: 'Browser WebGPU inference; Hindi/Tamil UI translation; automated ROC filing sync.', fontSize: 7.5 }, { text: 'Zero-install local AI; 2 regional languages added.', fontSize: 7.5 }]
          ]
        },
        margin: [0, 4, 0, 0]
      }
    ]
  });

  // PAGE 57: Table 11.3 (cont.) + Federated Learning & On-Premises Privacy
  pages.push({
    pageNumber: 57,
    content: [
      {
        table: {
          widths: [75, 65, 120, 100],
          body: [
            [{ text: 'Phase 2 — Pilot', fontSize: 7.5 }, { text: 'Months 7–10', fontSize: 7.5 }, { text: 'Longitudinal study across 500 MSMEs tracking survival rates & funding success.', fontSize: 7.5 }, { text: 'Empirical efficacy paper; institutional validation data.', fontSize: 7.5 }],
            [{ text: 'Phase 3 — Rollout', fontSize: 7.5 }, { text: 'Months 11–18', fontSize: 7.5 }, { text: 'National incubator deployment (50+ hubs); MCA21 portal API direct integration.', fontSize: 7.5 }, { text: 'Pan-India deployment; open-source v2.0 release.', fontSize: 7.5 }]
          ]
        },
        margin: [0, 5, 0, 8]
      },
      { text: 'Table 11.3: VentureForge AI Phase 2 Implementation Roadmap', fontSize: 8.5, italics: true, alignment: 'center', margin: [0, 0, 0, 12] },
      h1('Federated Learning and Sovereign On-Premises Privacy', [0, 0, 0, 8]),
      p('The federated learning framework planned for Phase 2 resolves an essential tension in automated enterprise intelligence. As thousands of MSMEs utilize VentureForge AI, analyzing collective entrepreneurial outcomes creates an unprecedented opportunity to refine predictive financial and market models. However, pooling raw startup concepts centrally would violate our foundational privacy guarantees.', [0, 0, 0, 8]),
      p('Federated learning resolves this paradox completely: each incubator or local node computes parameter gradient updates locally based on anonymized venture traction. Only mathematical model weight differentials — never raw business concepts or financial figures — are transmitted to the aggregation server. Through differential privacy noise injection (epsilon < 1.0), the global AI model improves continuously while ensuring zero enterprise data exfiltration.', [0, 0, 0, 0])
    ]
  });

  // PAGE 58: 12. BIBLIOGRAPHY (Citations [1] to [16])
  pages.push({
    pageNumber: 58,
    content: [
      h1('12. BIBLIOGRAPHY', [0, 5, 0, 8]),
      p('The following academic works, statutory gazettes, and technical specifications were consulted and are cited within this report:', [0, 0, 0, 8]),
      p('[1] H. Yaseen, A. S. Al-Adwan, M. Nofal, et al., "Factors influencing cloud computing adoption among SMEs: The Jordanian context," Information Development, vol. 39, no. 2, pp. 317–332, 2023.', [0, 0, 0, 5]),
      p('[2] F. Aligarh, B. Sutopo, and W. Widarjo, "The antecedents of cloud computing adoption and its consequences for MSMEs\' performance," Cogent Business & Management, vol. 10, no. 2, p. 2220190, 2023.', [0, 0, 0, 5]),
      p('[3] B. Al-Mutawa and M. M. Saeed Al Mubarak, "Impact of cloud computing as a digital technology on SMEs sustainability," Competitiveness Review, vol. 34, no. 1, pp. 72–91, 2024.', [0, 0, 0, 5]),
      p('[4] A. Dixit, D. P. Sharma, and S. K. Sharma, "Technological support framework for Indian small and medium scale enterprises over clouds," Journal of Data Acquisition and Processing, vol. 38, no. 1, p. 1117, 2023.', [0, 0, 0, 5]),
      p('[5] J. P. Shetty and R. Panda, "Cloud adoption in Indian SMEs–an empirical analysis," Benchmarking: An International Journal, vol. 30, no. 4, pp. 1345–1366, 2023.', [0, 0, 0, 5]),
      p('[6] G. Ouma, M. Awuor, K. P. Wamuyu, and B. Maake, "Applicability of cloud security frameworks and models in the banking sector: A review," African Journal of Emerging Issues, vol. 6, no. 9, pp. 81–99, 2024.', [0, 0, 0, 5]),
      p('[7] H. Rehan, "Revolutionizing America\'s cloud computing: The pivotal role of AI in driving innovation and security," Journal of Artificial Intelligence General Science, vol. 2, no. 1, pp. 239–240, 2024.', [0, 0, 0, 5]),
      p('[8] K. AL-Dosari and N. Fetais, "Risk-management framework and information-security systems for small and medium enterprises (SMEs)," Electronics, vol. 12, no. 17, p. 3629, 2023.', [0, 0, 0, 5]),
      p('[9] Ministry of Law and Justice, Government of India, "The Digital Personal Data Protection Act, 2023," The Gazette of India, Extraordinary, Part II, Section 1, No. 22, Aug. 2023.', [0, 0, 0, 5]),
      p('[10] A. Mujalli, M. J. G. Wani, A. Almgrashi, et al., "Investigating the factors affecting the adoption of cloud accounting in small and medium-sized enterprises," Journal of Open Innovation, vol. 10, no. 1, p. 100314, 2024.', [0, 0, 0, 5]),
      p('[11] M. R. A. Bakar, N. A. M. Razali, K. K. Ishak, et al., "Adoption of Industry 4.0 with cloud computing as a mediator: Evaluation using TOE framework," JOIV, vol. 8, no. 2, pp. 554–563, 2024.', [0, 0, 0, 5]),
      p('[12] A. Waqar, K. Skrzypkowski, H. Almujibah, et al., "Success of implementing cloud computing for smart development in small construction projects," Applied Sciences, vol. 13, no. 9, p. 5713, 2023.', [0, 0, 0, 5]),
      p('[13] N. S. Natrajan, R. Sanjeev, and R. U. Jain, "Sustainability in small and medium enterprises: A circular economy approach," Business Strategy & Development, vol. 7, no. 2, p. e370, 2024.', [0, 0, 0, 5]),
      p('[14] H. Vo Van, M. Abu Afifa, and I. Saleh, "Accounting information systems and organizational performance in the cloud computing era," SAMPJ, vol. 15, no. 3, pp. 612–635, 2024.', [0, 0, 0, 5]),
      p('[15] E. Johnson, O. B. Seyi-Lande, G. S. Adeleke, et al., "Developing scalable data solutions for small and medium enterprises," IJMER, vol. 6, no. 6, pp. 1910–1935, 2024.', [0, 0, 0, 5]),
      p('[16] R. Jain, D. Palaniappan, Y. Bekuma, and K. Parmar, "Cloud-based management information systems model for medium and small enterprises," Journal of Cloud Computing, vol. 5, no. 1, pp. 14–29, 2024.', [0, 0, 0, 0])
    ]
  });

  // PAGE 59: 12. BIBLIOGRAPHY (Citations [17] to [30])
  pages.push({
    pageNumber: 59,
    content: [
      p('[17] T. Sarkar, M. Rakhra, V. Sharma, et al., "Comparative study of object recognition utilizing machine learning techniques," in Proc. IEEE IC3SE, Gautam Buddha Nagar, India, 2024, pp. 726–731.', [0, 5, 0, 5]),
      p('[18] P. Chakrabarty, T. Sarkar, M. Rakhra, et al., "Enhanced data security framework using lightweight cryptography and multi-level encryption," in Proc. IEEE IC3SE, Gautam Buddha Nagar, India, 2024, pp. 720–725.', [0, 0, 0, 5]),
      p('[19] T. Sarkar, M. Rakhra, V. Sharma, and A. Singh, "An empirical comparison of machine learning techniques for bank loan approval prediction," in Proc. IEEE IC3SE, Gautam Buddha Nagar, India, 2024, pp. 137–143.', [0, 0, 0, 5]),
      p('[20] S. Talwani, M. Rakhra, and T. Sarkar, "Perspectives on the future of agriculture and recent developments in agricultural technology," in Proc. IEEE ICRITO, Noida, India, 2024, pp. 1–6.', [0, 0, 0, 5]),
      p('[21] T. Sarkar, B. Moharana, M. Rakhra, and G. S. Cheema, "Comparative analysis of empirical research on agile software development approaches," in Proc. IEEE ICRITO, Noida, India, 2024, pp. 1–6.', [0, 0, 0, 5]),
      p('[22] O. Odukoya, "The transformative impact of cloud computing on small and medium-sized enterprises (SMEs)," in Proc. IEEE SmartNets, Harrisonburg, VA, USA, 2024, pp. 1–5.', [0, 0, 0, 5]),
      p('[23] R. Nagahawatta, M. Warren, S. Salzman, and S. Lokuge, "Towards an understanding of cloud computing adoption in SMEs: Security and privacy factors," IJCWT, vol. 14, no. 1, pp. 1–13, 2024.', [0, 0, 0, 5]),
      p('[24] D. S. Silaban and S. Moedjiono, "Analysis of cloud computing characteristics, services and security against IT strategy for SMEs," Return: Study of Management, Economic & Business, vol. 3, no. 2, pp. 66–75, 2024.', [0, 0, 0, 5]),
      p('[25] E. N. Gethrude, "An end-user centred framework for data access management and security in enterprise public cloud," Ph.D. dissertation, University of Strathclyde, Glasgow, UK, 2024.', [0, 0, 0, 5]),
      p('[26] R. Oriza, "Adoption and impact of cloud computing in small and medium enterprises: A systematic review," Journal of Informatics, Education and Management, vol. 6, no. 2, pp. 8–15, 2024.', [0, 0, 0, 5]),
      p('[27] M. M. Minaee, M. Mohammadi, and H. Mehrmanesh, "Factors influencing the security framework in cloud computing: A case study," Journal of Information Technology Management, vol. 16, no. 2, pp. 206–222, 2024.', [0, 0, 0, 5]),
      p('[28] Next.js Documentation. Next.js 14 Official Documentation. Vercel, Inc., 2024. Available at: https://nextjs.org/docs', [0, 0, 0, 5]),
      p('[29] Prisma Documentation. Prisma ORM 5.0 Guide. Prisma Data, Inc., 2024. Available at: https://www.prisma.io/docs', [0, 0, 0, 5]),
      p('[30] Groq Developer Documentation. Groq Cloud LPU Inference Engine. Groq, Inc., 2024. Available at: https://console.groq.com/docs', [0, 0, 0, 0])
    ]
  });

  return pages;
}

module.exports = { getPages51To59 };
