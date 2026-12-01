# VENTUREFORGE AI: FORMAL DATA FLOW DIAGRAM (DFD) SPECIFICATION & ARCHITECTURAL REFERENCE MANUAL
**System Identification:** VentureForge AI — Sovereign Multi-Agent Startup Intelligence & Enterprise Operating System  
**Document Classification:** Publication-Ready Enterprise Systems Architecture Specification  
**Methodological Standards:** Gane-Sarson & Yourdon-DeMarco Structural Systems Analysis  
**Statutory Alignment:** India Digital Personal Data Protection (DPDP) Act 2023 | RFC 3161 Trusted Timestamping  

---

## 1. ARCHITECTURAL OVERVIEW & FORMAL DFD CONVENTIONS

### 1.1 Architectural Context & Purpose
VentureForge AI is an automated, sovereign startup intelligence platform and business operating system engineered to eliminate intellectual property leakage, hallucinated financial modeling, and statutory non-compliance for early-stage founders and Micro, Small, and Medium Enterprises (MSMEs). 

Traditional AI advisory platforms ingest proprietary startup ideas as cleartext and route them through centralized, public Large Language Model (LLM) APIs, risking public model retraining and corporate espionage. VentureForge AI resolves this via a multi-layered sovereign architecture:
1. **Cryptographic IP Provenance:** Mathematical prior-art proof via canonical string normalization, SHA-256 hashing, and external RFC 3161 Trusted Timestamp Authority (TSA) / OpenTimestamps public ledger anchoring.
2. **Dual-Key Envelope Encryption:** Sensitive idea payloads are encrypted client-side/edge using an ephemeral 256-bit Data Encryption Key (DEK) wrapped by a master Key Encryption Key (KEK) via AES-256-GCM, enabling instantaneous cryptographic shredding under Section 12 of India's DPDP Act 2023.
3. **Deterministic Multi-Agent Orchestration:** Specialized agents (Market, Financial, Compliance, Operations, and Executive VC) operate in parallel through Redis/BullMQ queues with strict TypeScript JSON schemas and deterministic financial sanity boundaries, supported by an air-gapped local model execution fallback (Ollama with network egress `DENY-ALL`).

```
+========================================================================================================+
|                                    VENTUREFORGE AI SYSTEM TOPOLOGY                                     |
+========================================================================================================+
|  [FOUNDER CLIENT]  <--HTTPS/TLS 1.3-->  [NEXT.JS 14 EDGE GATEWAY]  <--JWT/Session-->  [CONSENT LEDGER]  |
|         |                                      |                                            |          |
|         v                                      v                                            v          |
|  [CANONICALIZER]   ----SHA-256 Digest---->  [RFC 3161 TSA / OTS]  ----Merkle Proof---->  [D2: PROOFS]  |
|         |                                      |                                                       |
|         v                                      v                                                       |
|  [AES-256-GCM DEK] ----Ciphertext Blob--->  [POSTGRESQL / PRISMA] <---Audit Logs---  [D5: ACCESS_LOGS] |
|         |                                                                                              |
|         v                                                                                              |
|  [BULLMQ / REDIS]  ====Parallel Jobs=====>  [MARKET] [FINANCIAL] [COMPLIANCE] [GTM]  (or OLLAMA LOCAL)  |
|                                                        |                                               |
|                                                        v                                               |
|  [PDFMAKE / CANVAS] <--Vector Dossier--- [VC SYNTHESIS & DETERMINISTIC RECONCILER] <---D4: REPORTS---- |
+========================================================================================================+
```

---

### 1.2 Formal Diagramming Conventions (Gane-Sarson & Yourdon-DeMarco)
This specification codifies system data movement using formal Gane-Sarson and Yourdon-DeMarco notations, adapted for render-ready Mermaid.js visualization:

| Modeling Element | Gane-Sarson Graphic | Yourdon-DeMarco Graphic | Mermaid Syntax Representation | Formal Structural Definition |
| :--- | :--- | :--- | :--- | :--- |
| **External Entity** | Double-bordered rectangle | Square box | `EntityID["[Entity Name]"]` with dark stroke | Net originator or consumer of data external to system boundary. |
| **Process** | Rounded rectangle with upper partition ID | Circle / Bubble with ID | `ProcessID(["Process ID: Name"])` | Algorithmic transformation of data flows; must obey Conservation of Data. |
| **Data Store** | Open-ended horizontal bar | Parallel lines | `StoreID[("Store ID: Name")]` | Static repository of data at rest; requires a process to read or write. |
| **Data Flow** | Directed line with arrow | Directed curve with arrow | `Source -->\|Flow Label\| Destination` | Named packet of structured information flowing between elements. |

#### Semantic Rules of Data Flow Conservation
- **Rule of No Black Holes:** A process cannot receive data inputs without producing at least one dependent data output ($I \neq \emptyset \implies O \neq \emptyset$).
- **Rule of No Miracles:** A process cannot emit data outputs without receiving antecedent input flows ($O \neq \emptyset \implies I \neq \emptyset$).
- **Rule of No Grey Holes:** The data elements of process outputs must be deterministically calculable from its inputs and accessible data stores.
- **Rule of Entity Isolation:** External entities cannot transmit data directly to each other or directly to data stores without an intermediary process.
- **Level Balancing Principle:** The set of inbound and outbound flows across the system boundary at Level $N$ must exactly equal the boundary flows at Level $N+1$.

---

## 2. DFD LEVEL 0: CONTEXT DIAGRAM (SYSTEM BOUNDARY)

### 2.1 Architectural Description & Boundary Isolation
The Level 0 Context Diagram establishes the macroscopic perimeter of the VentureForge AI Sovereign Multi-Agent Operating System (Process 0.0). Process 0.0 encapsulates the entire application tier, middleware, cryptographic engine, queuing infrastructure, persistence vault, and analytical synthesizers. 

The system interacts directly with five primary External Entities:
1. **EE1: Founder / Entrepreneur (Data Principal):** The early-stage innovator or enterprise operator who submits business concepts, configures CapEx parameters, gives DPDP consent, manages subscription tiers, and receives certified intelligence deliverables.
2. **EE2: RFC 3161 TSA & OpenTimestamps Public Ledger:** External trust authorities and blockchain calendar servers that receive cryptographic nonces and return cryptographically signed timestamp receipts and Merkle tree inclusion proofs.
3. **EE3: Multi-Provider LLM Inference Infrastructure:** Distributed inference backends including cloud specialist endpoints (Groq Llama-3-70B, DeepSeek-R1, Google Gemini 2.5) and local quantized inference nodes (Ollama hosting `qwen3:4b` and `deepseek-r1:1.5b` with strict zero-egress isolation).
4. **EE4: Razorpay Payment & Billing Gateway:** Commercial banking gateway executing PCI-DSS Level 1 payment transactions, verifying webhooks, and managing recurring subscription lifecycles.
5. **EE5: Regulatory Authority & Data Protection Officer (DPDP / MCA21):** Statutory oversight entities receiving compliance manifests, inspecting access logs, and verifying cryptographic shredding audits under India DPDP Act 2023.

---

### 2.2 DFD Level 0 Context Diagram (Mermaid)

```mermaid
flowchart TD
    %% Styling Definitions
    classDef entity fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc,font-weight:bold;
    classDef process fill:#1e1b4b,stroke:#818cf8,stroke-width:3px,color:#ffffff,font-weight:bold;
    classDef store fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5,font-weight:bold;

    %% External Entities
    EE1["EE1: Founder / Entrepreneur<br/>(Data Principal)"]:::entity
    EE2["EE2: RFC 3161 TSA & OpenTimestamps<br/>(Public Trust Ledger)"]:::entity
    EE3["EE3: Multi-Provider LLM Infrastructure<br/>(Groq / Gemini / DeepSeek / Ollama)"]:::entity
    EE4["EE4: Razorpay Payment Gateway<br/>(Subscription & Webhooks)"]:::entity
    EE5["EE5: Regulatory Authority & DPO<br/>(DPDP Board / MCA21 Registry)"]:::entity

    %% Central Process 0.0
    P0(["Process 0.0<br/>VENTUREFORGE AI SOVEREIGN OPERATING SYSTEM<br/>(Multi-Agent Intelligence, Provenance & Governance)"]):::process

    %% Inbound Data Flows to Process 0.0
    EE1 -->|DF0.1: Auth Credentials & DPDP Consent| P0
    EE1 -->|DF0.2: Raw Startup Concept & Operational Parameters| P0
    EE1 -->|DF0.3: Subscription Selection & Checkout Request| P0
    EE1 -->|DF0.4: Section 12 Right-to-Erasure Request| P0
    EE2 -->|DF0.5: Signed TSA Token & Merkle Block Receipt| P0
    EE3 -->|DF0.6: Structured Specialist Agent JSON Responses| P0
    EE4 -->|DF0.7: Payment Authorization & Webhook Signature| P0
    EE5 -->|DF0.8: Statutory Audit & Compliance Inspection Query| P0

    %% Outbound Data Flows from Process 0.0
    P0 -->|DF0.9: Session JWT & DPDP Consent Acknowledgment| EE1
    P0 -->|DF0.10: Verifiable PDF Proof-of-Submission Certificate| EE1
    P0 -->|DF0.11: 16-Section Business DNA Dossier & Pitch Deck| EE1
    P0 -->|DF0.12: Cryptographic Shredding Attestation Receipt| EE1
    P0 -->|DF0.13: SHA-256 Concept Hash & Nonce Timestamp Request| EE2
    P0 -->|DF0.14: Sanitized Specialist Prompts & Air-Gap Invocations| EE3
    P0 -->|DF0.15: Order Initialization Payload (Paise, Plan, Currency)| EE4
    P0 -->|DF0.16: Immutable Audit Logs & DPDP Compliance Registry| EE5
```

---

## 3. DFD LEVEL 1: SYSTEM DECOMPOSITION DIAGRAM

### 3.1 Architectural Decomposition of Process 0.0
To expose internal architectural dynamics without violating encapsulation, Process 0.0 is decomposed into six cohesive functional sub-processes (Processes 1.0 to 6.0) coupled with five explicit Data Stores (D1 to D5):

- **Process 1.0: Ingress, Identity & DPDP Consent Gate:** Executes Next.js 14 edge route handling, verifies `jose` JWTs, validates bcrypt password hashes, and enforces explicit pre-flight DPDP Act 2023 consent capture.
- **Process 2.0: Canonical Text Normalization & Provenance Anchoring Engine:** Normalizes raw concept strings, calculates SHA-256 digests, dispatches asynchronous timestamp requests to external RFC 3161 TSAs, and generates verifiable proof certificates.
- **Process 3.0: Sovereign Envelope Encryption & Cryptographic Shredding Engine:** Generates ephemeral per-user Data Encryption Keys (DEKs), encrypts sensitive fields via AES-256-GCM, wraps DEKs with the master KEK, and executes instant crypto-shredding upon erasure requests.
- **Process 4.0: Asynchronous Job Dispatcher & Multi-Agent Inference Router:** Manages Redis/BullMQ queues, determines air-gap routing vs. cloud specialist distribution, and coordinates parallel agent workers.
- **Process 5.0: JSON Validation, Deterministic Financial Sanity Checking & Dossier Synthesis Engine:** Enforces strict TypeScript schemas, reconciles financial boundaries ($\text{Burn} = \text{Opex} - \text{Rev}$, $\text{CAC} \le \text{LTV}$), scores ventures across 6 dimensions (0–100), and compiles the 16-section Business DNA.
- **Process 6.0: Subscription Lifecycle & Payment Gateway Engine:** Interfaces with Razorpay, validates HMAC-SHA256 signatures, manages credit quotas, and updates user subscription tiers.

---

### 3.2 Explicit Data Store Codification (D1 – D5)
- **D1: User Identity & DPDP Consent Ledger:** Relational store containing authenticated accounts, salted credentials, and immutable pre-flight consent records.
- **D2: Cryptographic Provenance & Proof Store:** Relational repository storing SHA-256 digests, millisecond timestamps, TSA RFC 3161 tokens, and Merkle root certificates.
- **D3: Sovereign Encrypted Idea Vault:** Persistence table storing AES-256-GCM ciphertext blobs, initialization vectors (IV), authentication tags, and KEK-wrapped DEKs.
- **D4: Modular Intelligence Dossier & Report Store:** JSONB document store housing the 16 modular intelligence sections, AI Startup Score™ metrics, and vector pitch decks.
- **D5: Immutable Append-Only Audit Trail (`access_logs`):** Append-only audit database logging every cryptographic operation, user decryption event, administrative read, and erasure shred.

---

### 3.3 DFD Level 1 Decomposition Diagram (Mermaid)

```mermaid
flowchart TB
    %% Styling Definitions
    classDef entity fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc,font-weight:bold;
    classDef process fill:#1e1b4b,stroke:#818cf8,stroke-width:2.5px,color:#ffffff,font-weight:bold;
    classDef store fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5,font-weight:bold;

    %% External Entities
    EE1["EE1: Founder / Entrepreneur<br/>(Data Principal)"]:::entity
    EE2["EE2: RFC 3161 TSA & OpenTimestamps<br/>(Public Trust Ledger)"]:::entity
    EE3["EE3: Multi-Provider LLM Infrastructure<br/>(Groq / Gemini / DeepSeek / Ollama)"]:::entity
    EE4["EE4: Razorpay Payment Gateway<br/>(Subscription & Webhooks)"]:::entity
    EE5["EE5: Regulatory Authority & DPO<br/>(DPDP Board / MCA21 Registry)"]:::entity

    %% Sub-processes 1.0 to 6.0
    P1(["1.0: Ingress, Identity &<br/>DPDP Consent Gate"]):::process
    P2(["2.0: Canonical Normalization &<br/>Provenance Anchoring"]):::process
    P3(["3.0: Sovereign Envelope<br/>Encryption & Shredding"]):::process
    P4(["4.0: Async Job Dispatcher &<br/>Multi-Agent Router"]):::process
    P5(["5.0: JSON Validation, Sanity Check<br/>& Dossier Synthesizer"]):::process
    P6(["6.0: Subscription Lifecycle &<br/>Payment Engine"]):::process

    %% Explicit Data Stores
    D1[("D1: User Identity &<br/>DPDP Consent Ledger")]:::store
    D2[("D2: Cryptographic Provenance<br/>& Proof Store")]:::store
    D3[("D3: Sovereign Encrypted<br/>Idea Vault")]:::store
    D4[("D4: Modular Intelligence<br/>Dossier & Report Store")]:::store
    D5[("D5: Immutable Append-Only<br/>Audit Trail (access_logs)")]:::store

    %% Inter-Process & Store Data Flows
    %% Auth & Ingress Flows
    EE1 -->|Credentials & DPDP Consent Scope| P1
    P1 -->|Write User & Consent Record| D1
    D1 -->|Read Salted Credentials & Consent State| P1
    P1 -->|Session JWT & Consent Token| EE1
    P1 -->|Log Auth / Consent Event| D5

    %% Idea Submission & Provenance Flows
    EE1 -->|Raw Startup Concept Text| P2
    P2 -->|SHA-256 Concept Hash & Nonce| EE2
    EE2 -->|Signed TSA Token & Merkle Block Receipt| P2
    P2 -->|Store Hash, Timestamp & TSA Receipt| D2
    P2 -->|Verifiable Proof-of-Submission PDF| EE1
    P2 -->|Normalized Concept Payload & Proof ID| P3

    %% Envelope Encryption Flows
    P3 -->|Write AES-256 Ciphertext & Wrapped DEK| D3
    EE1 -->|Section 12 Right to Erasure Request| P3
    P3 -->|Purge DEK (Crypto-Shred Idea Payload)| D3
    P3 -->|Cryptographic Shredding Confirmation| EE1
    P3 -->|Log Encryption & Crypto-Shred Event| D5
    P3 -->|Job Trigger (Encrypted Record ID)| P4

    %% Queuing & Multi-Agent Inference Flows
    D3 -->|Fetch Ciphertext & Wrapped DEK| P4
    P4 -->|Sanitized Specialist Prompts & Air-Gap Job| EE3
    EE3 -->|Raw Multi-Agent LLM JSON Payloads| P4
    P4 -->|Consolidated Agent Payloads (Market, Fin, Legal)| P5

    %% Sanity Checking, VC Scoring & Synthesis Flows
    P5 -->|Write Verified 16-Section Report & Score| D4
    D4 -->|Retrieve Report Sections for Client| P5
    P5 -->|16-Section Dossier & Vector Pitch Deck| EE1
    P5 -->|Log Report Generation & Token Usage| D5

    %% Payment & Billing Flows
    EE1 -->|Subscription Upgrade Request| P6
    P6 -->|Create Order Payload (Paise, Plan)| EE4
    EE4 -->|Webhook Notification & Payment Signature| P6
    P6 -->|Update Subscription Tier & Credits| D1
    P6 -->|Log Payment Audit Transaction| D5

    %% Statutory Audit Flows
    EE5 -->|DPDP Compliance Audit Query| P1
    D5 -->|Read Append-Only Audit Records| P1
    P1 -->|Immutable Access Trail & Proof Logs| EE5
```

---

## 4. DFD LEVEL 2: DEEP-DIVE MICRO PROCESS DECOMPOSITIONS

### 4.1 Sub-process 2.0 & 3.0: Cryptographic Provenance & Sovereign Trust Layer
Sub-processes 2.0 and 3.0 guarantee that raw enterprise concepts cannot be stolen, leaked, or inspected by unauthorized infrastructure operators. 

#### Decomposition Breakdown:
- **Process 2.1 (Canonical Text Normalizer):** Ingests raw UTF-8 string input, strips non-printable control bytes, collapses contiguous whitespace characters into single spaces, and enforces lowercase canonical representations.
- **Process 2.2 (SHA-256 Digest Computor):** Concatenates canonical text with the authenticated `User_ID` and millisecond-precision Unix timestamp:
  $$\text{Digest} = \text{SHA-256}(\text{Normalized\_Text} \parallel \text{User\_ID} \parallel \text{Timestamp})$$
- **Process 2.3 (RFC 3161 TSA & OTS Anchoring Dispatcher):** Formulates an RFC 3161 `TimeStampReq` structure containing the SHA-256 digest and a cryptographic nonce, transmitting it to external TSA calendar nodes. It verifies the returned `TimeStampResp` and stores the immutable proof.
- **Process 2.4 (Verifiable PDF Certificate Engine):** Utilizes `pdfmake` to compile a verifiable Proof-of-Submission document containing the hash, transaction hash, and SHA-256 QR validation link for the founder.
- **Process 3.1 (Dynamic DEK Generator):** Uses Node.js `crypto.randomBytes(32)` CSPRNG to instantiate a unique 256-bit Data Encryption Key for the submission.
- **Process 3.2 (AES-256-GCM Envelope Encryption Engine):** Encrypts sensitive fields (`problem`, `solution`, `targetUsers`) using the ephemeral DEK and a 96-bit Initialization Vector (IV), generating the ciphertext and a 128-bit authentication tag.
- **Process 3.3 (Master KEK Key-Wrapping Engine):** Encrypts the ephemeral DEK with the master Key Encryption Key (KEK) using AES-256 Key Wrap (RFC 3394) or AES-256-GCM.
- **Process 3.4 (DPDP Cryptographic Shredding & Audit Logger):** Handles statutory Right to Erasure requests. When invoked, it purges the wrapped DEK from D3. Without the 256-bit key, existing ciphertext blobs across all database snapshots become mathematically undecipherable ($2^{256}$ brute-force work factor), executing instant data erasure in compliance with DPDP Act Section 12.

```mermaid
flowchart TD
    %% Styling Definitions
    classDef entity fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc,font-weight:bold;
    classDef process fill:#1e1b4b,stroke:#818cf8,stroke-width:2.5px,color:#ffffff,font-weight:bold;
    classDef store fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5,font-weight:bold;

    %% Boundaries & Entities
    EE1["EE1: Founder User (Data Principal)"]:::entity
    EE2["EE2: RFC 3161 TSA / OpenTimestamps"]:::entity

    %% Stores
    D2[("D2: Cryptographic Provenance<br/>& Proof Store")]:::store
    D3[("D3: Encrypted Idea Vault<br/>(PostgreSQL)")]:::store
    D5[("D5: Immutable Audit Trail<br/>(access_logs)")]:::store

    %% Sub-processes
    P2_1(["2.1: Canonical Text<br/>Normalizer"]):::process
    P2_2(["2.2: SHA-256 Digest<br/>Computor"]):::process
    P2_3(["2.3: RFC 3161 TSA & OTS<br/>Anchoring Dispatcher"]):::process
    P2_4(["2.4: Verifiable PDF<br/>Certificate Engine"]):::process

    P3_1(["3.1: CSPRNG Dynamic<br/>DEK Generator"]):::process
    P3_2(["3.2: AES-256-GCM<br/>Envelope Encryption"]):::process
    P3_3(["3.3: Master KEK<br/>Key-Wrapping Engine"]):::process
    P3_4(["3.4: DPDP Shredding &<br/>Audit Logger"]):::process

    %% Flows: Provenance Pipeline
    EE1 -->|Raw Idea String & Metadata| P2_1
    P2_1 -->|Canonical String UTF-8| P2_2
    P2_2 -->|HashPayload: String + UserID + Timestamp| P2_3
    P2_3 -->|RFC 3161 TimeStampReq (Nonce)| EE2
    EE2 -->|TimeStampResp (Signed Token & Merkle Root)| P2_3
    P2_3 -->|Insert Digest, Nonce, TSA Token| D2
    P2_2 -->|SHA-256 Hash Digest| P2_4
    P2_3 -->|TSA Timestamp & Transaction Receipt| P2_4
    P2_4 -->|Verifiable Vector Proof PDF| EE1

    %% Flows: Envelope Encryption Pipeline
    P2_1 -->|Normalized Plaintext Payload| P3_2
    P3_1 -->|256-bit Ephemeral DEK| P3_2
    P3_1 -->|Ephemeral DEK (Unwrapped)| P3_3
    P3_3 -->|Wrapped DEK (KEK-Protected)| P3_2
    P3_2 -->|Ciphertext, IV, AuthTag & Wrapped DEK| D3

    %% Flows: DPDP Shredding & Audit
    EE1 -->|Section 12 DPDP Erasure Trigger| P3_4
    P3_4 -->|Purge Wrapped DEK Record| D3
    P3_4 -->|Cryptographic Erasure Receipt| EE1
    P2_3 -->|Log Provenance Anchoring Event| D5
    P3_2 -->|Log Encryption & Key Wrap Event| D5
    P3_4 -->|Log DEK Purge & Shredding Operation| D5
```

---

### 4.2 Sub-process 4.0 & 5.0: Multi-Agent Job Queuing, Specialist Execution & Synthesis
Sub-processes 4.0 and 5.0 govern the asynchronous intelligence pipeline that transforms encrypted concepts into comprehensive, 16-section Business DNA dossiers.

#### Decomposition Breakdown:
- **Process 4.1 (BullMQ Job Producer & Redis Ingestion):** Decrypts the submission within an ephemeral execution sandbox using the session DEK, bundles the payload with prompt instructions, and writes an asynchronous job to Redis with concurrency limits and exponential backoff retry parameters.
- **Process 4.2 (Inference Router & Privacy Policy Controller):** Evaluates user data sovereignty preferences:
  - If `airGapMode == true`, routes exclusively to local quantized model workers (Ollama) with host network egress locked to `DENY-ALL`.
  - If `airGapMode == false`, fans out parallel requests across cloud specialist endpoints via zero-retention TLS 1.3 channels.
- **Specialist Agent Workers (Processes 4.3a – 4.3d):**
  - **4.3a: Market Agent (Groq / Llama-3-70B):** Computes Indian and Global TAM/SAM/SOM in ₹ Cr and \$M, identifies ideal customer profiles (ICPs), and maps competitor SWOT.
  - **4.3b: Financial Agent (DeepSeek-R1):** Generates 3-year P&L forecasts across Conservative, Realistic, and Optimistic scenarios, computing monthly burn rate, CapEx/OpEx, and unit economics (CAC, LTV).
  - **4.3c: Compliance & Legal Agent (Gemini 2.5):** Compares corporate structures (Private Limited vs. LLP vs. OPC), outlines Ministry of Corporate Affairs (MCA) registration fees, and generates statutory GST and ROC compliance calendars.
  - **4.3d: Operations & GTM Agent:** Synthesizes standard operating procedures (SOPs) and 30/60/90-day execution milestones.
  - **4.3e: Air-Gapped Local Model Worker (Ollama):** Executes `qwen3:4b` and `deepseek-r1:1.5b` sequentially within offline containers.
- **Process 5.1 (Strict JSON Schema Validator & Coercion Engine):** Parses streaming agent responses against rigorous TypeScript Zod schemas, verifying typing and triggering targeted re-prompts upon schema corruption.
- **Process 5.2 (Deterministic Financial Sanity Checker & Boundary Reconciler):** Runs deterministic mathematical assertions on agent numbers to eliminate LLM drift:
  $$\text{Net Burn} = \text{Monthly OpEx} - \text{Monthly Revenue}$$
  $$\text{LTV/CAC Ratio} = \frac{\text{LTV}}{\text{CAC}} \ge 3.0 \quad (\text{Sustainable Target})$$
  $$\text{TAM} \ge \text{SAM} \ge \text{SOM}$$
- **Process 5.3 (Executive VC Synthesis & Scoring Engine):** Calculates the proprietary **AI Startup Score™ (0–100)** across 6 weighted dimensions: Overall, Market, Revenue, Moat, Risk, and Investor Readiness; assigns the investment verdict (`FUND`, `WATCH`, or `PASS`); and constructs a 12-slide pitch deck blueprint.
- **Process 5.4 (16-Section Dossier Assembler):** Integrates agent outputs into the relational `Report` entity JSONB columns in D4.
- **Process 5.5 (Vector Export & Client Dispatcher):** Generates client-side vector PDFs via `pdfmake`, compiles DOCX/PPTX downloads, and streams UI updates to the Next.js React frontend.

```mermaid
flowchart TD
    %% Styling Definitions
    classDef entity fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc,font-weight:bold;
    classDef process fill:#1e1b4b,stroke:#818cf8,stroke-width:2.5px,color:#ffffff,font-weight:bold;
    classDef store fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5,font-weight:bold;

    %% Entities & Stores
    EE1["EE1: Founder User (Dashboard & Exports)"]:::entity
    EE3["EE3: Multi-Provider LLM Endpoints"]:::entity
    D3[("D3: Encrypted Idea Vault")]:::store
    D4[("D4: Modular Intelligence Dossier Store")]:::store
    D5[("D5: Immutable Audit Trail")]:::store

    %% Sub-processes 4.x
    P4_1(["4.1: BullMQ Producer &<br/>Redis Job Ingestion"]):::process
    P4_2(["4.2: Inference Router &<br/>Sovereignty Controller"]):::process
    P4_3A(["4.3a: Market Agent<br/>(Groq Llama-3 TAM/SAM)"]):::process
    P4_3B(["4.3b: Financial Agent<br/>(DeepSeek-R1 P&L / CAC)"]):::process
    P4_3C(["4.3c: Compliance Agent<br/>(Gemini 2.5 MCA / GST)"]):::process
    P4_3D(["4.3d: Operations Agent<br/>(SOP & GTM Roadmap)"]):::process
    P4_3E(["4.3e: Local Air-Gap Worker<br/>(Ollama Quantized SLM)"]):::process

    %% Sub-processes 5.x
    P5_1(["5.1: Strict JSON Schema<br/>Validator & Coercion"]):::process
    P5_2(["5.2: Deterministic Financial<br/>Sanity Checker"]):::process
    P5_3(["5.3: Executive VC Scoring<br/>& Verdict Engine"]):::process
    P5_4(["5.4: 16-Section Modular<br/>Dossier Assembler"]):::process
    P5_5(["5.5: Vector Export Engine<br/>& Client Streamer"]):::process

    %% Process Connections
    D3 -->|Encrypted Payload & DEK Identifier| P4_1
    P4_1 -->|Queued Job with Sovereignty Flag| P4_2

    %% Router to Agents
    P4_2 -->|Cloud Route: Market Prompt| P4_3A
    P4_2 -->|Cloud Route: Financial Prompt| P4_3B
    P4_2 -->|Cloud Route: Legal Prompt| P4_3C
    P4_2 -->|Cloud Route: Ops & GTM Prompt| P4_3D
    P4_2 -->|Air-Gap Route: Full Prompt| P4_3E

    %% Agents to External Infrastructure
    P4_3A <-->|Zero-Retention TLS 1.3 Payloads| EE3
    P4_3B <-->|Zero-Retention TLS 1.3 Payloads| EE3
    P4_3C <-->|Zero-Retention TLS 1.3 Payloads| EE3
    P4_3D <-->|Zero-Retention TLS 1.3 Payloads| EE3
    P4_3E <-->|Local Container IPC Egress Denied| EE3

    %% Aggregation into Schema Validation
    P4_3A -->|Raw Market JSON| P5_1
    P4_3B -->|Raw Financial JSON| P5_1
    P4_3C -->|Raw Legal JSON| P5_1
    P4_3D -->|Raw Ops JSON| P5_1
    P4_3E -->|Raw Local SLM JSON| P5_1

    %% Post-processing Pipeline
    P5_1 -->|Validated Typed JSON AST| P5_2
    P5_2 -->|Reconciled Financial Bounds & Scenarios| P5_3
    P5_3 -->|AI Startup Score & 12-Slide Pitch Deck| P5_4
    P5_4 -->|Store 16-Section JSONB Report Record| D4
    D4 -->|Stream Generated Sections| P5_5
    P5_5 -->|Vector PDF, DOCX, PPTX & Dashboard Stream| EE1

    %% Audit Flows
    P4_1 -->|Log Job Dispatch Event| D5
    P5_3 -->|Log VC Scoring & Token Metrics| D5
    P5_5 -->|Log Deliverable Export Event| D5
```

---

## 5. FORMAL DATA DICTIONARY & SPECIFICATION TABLES

### 5.1 External Entity Dictionary
The following dictionary codifies all external system actors, their operational interfaces, and data boundaries:

| Entity ID | Entity Name | Description | Inbound Data Flows (Inputs to Entity) | Outbound Data Flows (Outputs from Entity) | Protocol & Transport |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **EE1** | **Founder User (Data Principal)** | Enterprise founder, startup co-founder, or MSME business proprietor initiating validation. | `DF0.9` (Session JWT & Consent Token)<br/>`DF0.10` (Proof-of-Submission PDF)<br/>`DF0.11` (16-Section Dossier & Pitch Deck)<br/>`DF0.12` (Crypto-Shredding Receipt) | `DF0.1` (Auth Credentials & DPDP Notice Consent)<br/>`DF0.2` (Raw Startup Concept & Parameters)<br/>`DF0.3` (Subscription Plan Selection)<br/>`DF0.4` (Right-to-Erasure Request) | HTTPS / TLS 1.3, Next.js Server Actions, HTTP-Only Cookies |
| **EE2** | **RFC 3161 TSA & OpenTimestamps** | Publicly accessible RFC 3161 Timestamp Authority servers and decentralized blockchain calendars. | `DF0.13` (Canonical SHA-256 Digest & Nonce Request) | `DF0.5` (Signed TSA Token & Merkle Block Receipt) | HTTPS / RFC 3161 Binary ASN.1 DER over TCP |
| **EE3** | **Multi-Provider LLM Infrastructure** | Cloud API inference clusters (Groq, Google Gemini, DeepSeek via OpenRouter) and local Ollama daemon. | `DF0.14` (Sanitized Specialist Prompts & Air-Gap Container Commands) | `DF0.6` (Structured Specialist Agent JSON Payloads) | TLS 1.3 HTTPS REST API / Local Container Unix Socket |
| **EE4** | **Razorpay Payment Gateway** | PCI-DSS Level 1 payment processor handling subscription payments and credit top-ups. | `DF0.15` (Order Initialization: Amount in Paise, Currency, Plan ID) | `DF0.7` (Payment Authorization Token & Webhook Signature Payload) | HTTPS REST API, HMAC-SHA256 Webhook Callbacks |
| **EE5** | **Regulatory Authority & DPO** | Data Protection Board of India, Registrar of Companies (MCA21), and institutional DPO auditors. | `DF0.16` (Immutable Access Logs & Cryptographic Erasure Proofs) | `DF0.8` (Statutory Compliance & Data Audit Inspection Query) | Secure Admin Portal / Encrypted Audit Export API |

---

### 5.2 Data Store Dictionary
The persistent data tier stores information at rest across distinct relational and append-only schemas:

| Store ID | Logical Name | Physical Medium & Engine | Primary Key & Indexes | Data Schema & Core Attributes | DPDP Act Retention & Security Policy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **D1** | **User & DPDP Consent Ledger** | PostgreSQL (Prisma ORM) | `id` (CUID)<br/>Indexes: `email`, `createdAt`, `plan` | `email`: String (Unique)<br/>`password`: Bcrypt Salted Hash<br/>`credits`: Integer (Default: 1000)<br/>`plan`: Enum (FREE, STARTER, PRO, ENTERPRISE)<br/>`consentNoticeId`: String<br/>`consentTimestamp`: DateTime | Retained throughout user lifecycle; anonymized upon account closure under Section 12. |
| **D2** | **Cryptographic Provenance Store** | PostgreSQL (Prisma ORM) | `id` (CUID)<br/>Indexes: `canonicalHash`, `ideaId`, `timestamp` | `ideaId`: CUID (FK to Idea)<br/>`canonicalHash`: SHA-256 Hex String (64 chars)<br/>`generatedTimestamp`: Int64 (Unix ms)<br/>`tsaToken`: ASN.1 Binary Base64<br/>`merkleRoot`: String (Blockchain Anchor Receipt)<br/>`proofCertPath`: String (Internal Storage URI) | Immutable; legal prior-art record permanently preserved unless explicit judicial order. |
| **D3** | **Sovereign Encrypted Idea Vault** | PostgreSQL (Prisma ORM) | `id` (CUID)<br/>Indexes: `userId`, `industry`, `createdAt` | `userId`: CUID (FK to User)<br/>`ciphertextProblem`: AES-256 Hex Blob<br/>`ciphertextSolution`: AES-256 Hex Blob<br/>`iv`: Hex (96-bit Initialization Vector)<br/>`authTag`: Hex (128-bit GCM Tag)<br/>`wrappedDEK`: Hex (KEK-Wrapped User DEK)<br/>`stage`: String, `budget`: String | Subject to instant crypto-shredding (purging `wrappedDEK` renders ciphertext unrecoverable). |
| **D4** | **Modular Intelligence Dossier Store** | PostgreSQL (Prisma ORM) | `id` (CUID)<br/>Indexes: `ideaId`, `userId`, `status`, `reportType` | `status`: Enum (PENDING, PROCESSING, DONE, FAILED)<br/>`overallScore`: Int (0–100)<br/>`verdict`: Enum (FUND, WATCH, PASS)<br/>`marketData`: JSONB (TAM/SAM/SOM, ICP)<br/>`financialData`: JSONB (3-yr P&L, Burn, CapEx)<br/>`complianceData`: JSONB (ROC, GST, Entity)<br/>`sopData`: JSONB (Execution Workflows)<br/>`pitchDeckData`: JSONB (12 Slides Structure) | Stored encrypted at rest; soft-delete flag available; deleted on Right to Erasure invocation. |
| **D5** | **Immutable Append-Only Audit Trail** | PostgreSQL (Prisma ORM) | `id` (CUID)<br/>Indexes: `userId`, `action`, `createdAt` | `userId`: CUID (FK to User)<br/>`action`: String (e.g., `idea.create`, `crypto.shred`)<br/>`actorIpHash`: SHA-256 Salted Hash<br/>`metadata`: JSONB (Report ID, Agent Name, Millisecond Latency, Key ID)<br/>`createdAt`: DateTime (Immutable `now()`) | Strictly append-only (`GRANT INSERT, SELECT ONLY`); maintained for 7 years per DPDP mandate. |

---

### 5.3 Data Flow Dictionary
The following dictionary catalogues every data flow circulating within VentureForge AI:

| Flow ID | Flow Label | Originating Source | Terminating Destination | Data Elements & Type Specification | Transport Security Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DF0.1** | Auth Credentials & DPDP Consent | EE1 (Founder User) | P1.0 (Ingress Gate) | `{ email: String, passwordRaw: String, consentCategories: ["ai_analysis", "storage"], dpdpAccepted: Boolean, timestamp: Int64 }` | TLS 1.3 / HTTPS POST |
| **DF0.2** | Raw Startup Concept & Operational Parameters | EE1 (Founder User) | P2.0 (Provenance Engine) | `{ name: String, problem: String, solution: String, targetUsers: String, industry: Enum, geography: Enum, budget: String, teamSize: Int }` | TLS 1.3 / HTTPS POST |
| **DF0.3** | Subscription Selection | EE1 (Founder User) | P6.0 (Payment Engine) | `{ plan: Enum, billingCycle: "monthly" | "yearly", returnUrl: String }` | TLS 1.3 / HTTPS POST |
| **DF0.4** | Section 12 Right to Erasure Request | EE1 (Founder User) | P3.0 (Shredding Engine) | `{ userId: CUID, reason: String, confirmationNonce: String, deleteReports: Boolean }` | Signed JWT / Session Authenticated |
| **DF0.5** | Signed TSA Token & Merkle Block Receipt | EE2 (Public TSA) | P2.0 (Provenance Engine) | `{ tsaStatus: "granted", timeStampToken: ASN.1 DER Blob, calendarRoot: Hex64, bitcoinBlockHeight: Int }` | HTTPS Binary Response |
| **DF0.6** | Structured Specialist Agent JSON Payloads | EE3 (LLM Infrastructure) | P4.0 / P5.0 (Synthesizer) | `{ agentId: String, sectionName: String, data: JSONB, tokensUsed: Int, latencyMs: Int }` | Zero-Retention TLS 1.3 / IPC |
| **DF0.7** | Payment Authorization & Webhook Signature | EE4 (Razorpay) | P6.0 (Payment Engine) | `{ razorpayOrderId: String, razorpayPaymentId: String, razorpaySignature: Hex, amount: Int, currency: "INR" }` | HMAC-SHA256 Webhook |
| **DF0.8** | Statutory Compliance Audit Query | EE5 (Regulatory DPO) | P1.0 (Ingress Gate) | `{ auditPeriodStart: ISO8601, auditPeriodEnd: ISO8601, targetEntity: "consent" | "shredding" }` | Mutual TLS (mTLS) Admin |
| **DF0.9** | Session JWT & Consent Token | P1.0 (Ingress Gate) | EE1 (Founder User) | `Set-Cookie: token=JWT(HS256/RS256); HttpOnly; Secure; SameSite=Strict; Max-Age=604800` | HTTPS Response Header |
| **DF0.10** | Verifiable PDF Proof Certificate | P2.0 (Provenance Engine) | EE1 (Founder User) | Vector PDF document containing SHA-256 Digest, Millisecond Timestamp, TSA Signature, and Verification QR | Binary PDF Stream |
| **DF0.11** | 16-Section Dossier & Pitch Deck | P5.0 (Synthesizer) | EE1 (Founder User) | `{ overallScore: 87, verdict: "FUND", sections: JSONB[16], pitchDeck: Slide[12], charts: EChartsConfig[] }` | Vector PDF / JSON / PPTX Stream |
| **DF0.12** | Crypto-Shredding Attestation Receipt | P3.0 (Shredding Engine) | EE1 (Founder User) | `{ shreddedAt: ISO8601, userId: CUID, purgedDEKId: String, status: "MATHEMATICALLY_UNRECOVERABLE" }` | JSON Payload |
| **DF0.13** | SHA-256 Concept Hash & Nonce | P2.0 (Provenance Engine) | EE2 (Public TSA) | `TimeStampReq ::= SEQUENCE { version: INTEGER(1), messageImprint: MessageImprint(sha256, DigestHex), nonce: INTEGER }` | RFC 3161 Over HTTPS |
| **DF0.14** | Sanitized Specialist Prompts | P4.0 (Job Dispatcher) | EE3 (LLM Infrastructure) | `{ model: String, messages: [{ role: "system", content: SchemaPrompt }, { role: "user", content: SanitizedContext }], temperature: 0.2 }` | Encrypted REST Call |
| **DF0.15** | Order Initialization Payload | P6.0 (Payment Engine) | EE4 (Razorpay) | `{ amount: Int (paise), currency: "INR", receipt: CUID, notes: { userId: CUID, plan: "PRO" } }` | HTTPS Basic Auth API |
| **DF0.16** | Immutable Audit Logs & DPDP Records | P1.0 (Ingress Gate) | EE5 (Regulatory DPO) | `{ exportBatchId: UUID, auditEntries: [{ timestamp: ISO8601, action: String, actor: String, result: "SUCCESS" }] }` | Encrypted CSV / JSON Archive |

---

## 6. FORMAL PROCESS SPECIFICATIONS (P-SPECS)

### P-SPEC 2.2: SHA-256 Provenance Digest Calculation
```
PROCESS: 2.2 - Compute Canonical SHA-256 Provenance Digest
INPUTS: 
    ideaText: String (Raw Concept Description)
    userId: String (Authenticated CUID)
OUTPUTS:
    provenanceDigest: Record { canonicalHash: HexString, timestamp: Int64, normalizedLength: Int }

ALGORITHMIC LOGIC:
    1. normalizedIdea := ideaText.TRIM()
    2. normalizedIdea := REGEX_REPLACE(normalizedIdea, "\\s+", " ")
    3. normalizedIdea := TO_LOWER_CASE(normalizedIdea)
    4. timestamp := CURRENT_UNIX_TIMESTAMP_MILLISECONDS()
    5. hashPayload := CONCATENATE(normalizedIdea, "|", userId, "|", timestamp)
    6. canonicalHash := CRYPTO_SHA256_HEX(hashPayload)
    7. RETURN { canonicalHash: canonicalHash, timestamp: timestamp, normalizedLength: LENGTH(normalizedIdea) }
```

---

### P-SPEC 3.2: AES-256-GCM Dual-Key Envelope Encryption
```
PROCESS: 3.2 - AES-256-GCM Envelope Encryption & KEK Wrapping
INPUTS:
    plaintext: String (Sensitive Submission Fields)
    masterKEK: 256-bit Binary Buffer (Isolated Server Secret)
OUTPUTS:
    encryptedRecord: Record { ciphertext: HexString, iv: HexString, authTag: HexString, wrappedDEK: HexString }

ALGORITHMIC LOGIC:
    1. ephemeralDEK := CRYPTO_CSPRNG_RANDOM_BYTES(32) // Generate fresh 256-bit DEK
    2. initializationVector := CRYPTO_CSPRNG_RANDOM_BYTES(12) // 96-bit standard GCM IV
    3. cipher := INITIALIZE_CIPHER("aes-256-gcm", ephemeralDEK, initializationVector)
    4. ciphertext := cipher.UPDATE(plaintext, "utf8", "hex") + cipher.FINAL("hex")
    5. authTag := cipher.GET_AUTHENTICATION_TAG("hex") // 128-bit authentication tag
    6. kekCipher := INITIALIZE_CIPHER("aes-256-gcm", masterKEK, initializationVector)
    7. wrappedDEK := kekCipher.UPDATE(ephemeralDEK, "binary", "hex") + kekCipher.FINAL("hex")
    8. SECURE_WIPE_FROM_MEMORY(ephemeralDEK) // Clear plaintext key buffer
    9. RETURN { ciphertext, iv: initializationVector, authTag, wrappedDEK }
```

---

### P-SPEC 5.2: Deterministic Financial Boundary & Sanity Reconciler
```
PROCESS: 5.2 - Deterministic Financial Sanity Checking & Boundary Reconciliation
INPUTS:
    rawFinancialJSON: JSONB (Financial Agent Predictions)
    rawMarketJSON: JSONB (Market Agent Predictions)
OUTPUTS:
    reconciledFinancials: JSONB (Mathematically Verified Projections)

ALGORITHMIC LOGIC:
    1. Parse rawFinancialJSON into { capex, monthlyOpex, scenarioRevenues, cac, ltv }
    2. Parse rawMarketJSON into { tam, sam, som }
    3. ASSERT(tam >= sam AND sam >= som) 
       ELSE FLAG "ERR_MARKET_INVERSION" AND CLAMP som := MIN(som, sam)
    4. FOR EACH scenario IN [Conservative, Realistic, Optimistic]:
          projectedRevenue := scenarioRevenues[scenario].year1 / 12
          netBurn := monthlyOpex - projectedRevenue
          ASSERT(scenarioRevenues[scenario].netMonthlyBurn == netBurn)
          ELSE OVERWRITE scenarioRevenues[scenario].netMonthlyBurn := netBurn
    5. ltvCacRatio := ltv / cac
    6. ASSERT(ltvCacRatio > 0)
    7. IF (ltvCacRatio < 1.0) THEN unitEconomicsHealth := "CRITICAL_DEFICIT"
       ELSE IF (ltvCacRatio < 3.0) THEN unitEconomicsHealth := "SUB_OPTIMAL"
       ELSE unitEconomicsHealth := "HEALTHY_SCALABLE"
    8. RETURN { capex, monthlyOpex, scenarioRevenues, cac, ltv, ltvCacRatio, unitEconomicsHealth }
```

---

### P-SPEC 5.3: AI Startup Score™ (0–100) Multi-Dimensional Algorithm
```
PROCESS: 5.3 - Calculate Proprietary AI Startup Score™ & Verdict
INPUTS:
    marketData, financialData, complianceData, moatData, riskData: JSONB Objects
OUTPUTS:
    evaluation: Record { ideaScore, marketScore, revenueScore, moatScore, riskScore, investorScore, overallScore, verdict }

ALGORITHMIC LOGIC:
    1. ideaScore     := CALCULATE_CLARITY_SCORE(marketData.problemClarity, marketData.solutionFit)       // Weight: 10%
    2. marketScore   := CALCULATE_TAM_CAGR_SCORE(marketData.tam, marketData.cagr, marketData.tailwinds) // Weight: 25%
    3. revenueScore  := CALCULATE_UNIT_ECONOMICS(financialData.ltvCacRatio, financialData.breakEven)     // Weight: 20%
    4. moatScore     := CALCULATE_DEFENSIBILITY(moatData.ipStrength, moatData.networkEffects)            // Weight: 15%
    5. riskScore     := CALCULATE_RISK_INDEX(riskData.regulatoryRisk, riskData.executionRisk)           // Weight: 15%
    6. investorScore := CALCULATE_CAPITAL_EFFICIENCY(financialData.capex, financialData.runwayMonths)    // Weight: 15%

    7. overallScore := ROUND(
           (ideaScore * 0.10) +
           (marketScore * 0.25) +
           (revenueScore * 0.20) +
           (moatScore * 0.15) +
           (riskScore * 0.15) +
           (investorScore * 0.15)
       )

    8. IF (overallScore >= 80 AND riskScore >= 60) THEN verdict := "FUND"
       ELSE IF (overallScore >= 60) THEN verdict := "WATCH"
       ELSE verdict := "PASS"

    9. RETURN { ideaScore, marketScore, revenueScore, moatScore, riskScore, investorScore, overallScore, verdict }
```

---

## 7. DATA INTEGRITY & BALANCING VERIFICATION MATRIX

### 7.1 Mathematical Conservation & Balancing Proof
To prove publication-grade structural validity, every data flow crossing the boundary at DFD Level 0 is mathematically verified against child processes and data stores at DFD Level 1 and Level 2:

| Flow ID | Direction | External Entity | Level 0 Binding | Level 1 Resolved Process | Level 2 Resolved Micro-Process | Data Store Associated | Conservation Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **DF0.1** | Inbound | EE1 (Founder) | Process 0.0 | Process 1.0 | Sub-process 1.1 (Auth / Consent Ingress) | Writes to `D1`, Logs to `D5` | **BALANCED** |
| **DF0.2** | Inbound | EE1 (Founder) | Process 0.0 | Process 2.0 | Sub-process 2.1 (Canonicalizer) | Input to `P2.2`, `P3.2` | **BALANCED** |
| **DF0.3** | Inbound | EE1 (Founder) | Process 0.0 | Process 6.0 | Sub-process 6.1 (Order Initiator) | Intermediary to `EE4` | **BALANCED** |
| **DF0.4** | Inbound | EE1 (Founder) | Process 0.0 | Process 3.0 | Sub-process 3.4 (DPDP Shredder) | Modifies `D3`, Logs to `D5` | **BALANCED** |
| **DF0.5** | Inbound | EE2 (Public TSA) | Process 0.0 | Process 2.0 | Sub-process 2.3 (TSA Receipt Ingestion) | Writes to `D2` | **BALANCED** |
| **DF0.6** | Inbound | EE3 (LLMs) | Process 0.0 | Process 4.0 / 5.0 | Sub-process 5.1 (Schema Validator) | Input to `P5.2`, `P5.4` | **BALANCED** |
| **DF0.7** | Inbound | EE4 (Razorpay) | Process 0.0 | Process 6.0 | Sub-process 6.2 (Webhook Validator) | Updates `D1`, Logs to `D5` | **BALANCED** |
| **DF0.8** | Inbound | EE5 (DPO / Reg) | Process 0.0 | Process 1.0 | Sub-process 1.3 (Audit Query Handler) | Reads from `D5` | **BALANCED** |
| **DF0.9** | Outbound | EE1 (Founder) | Process 0.0 | Process 1.0 | Sub-process 1.2 (Session Issuer) | Derived from `D1` Auth | **BALANCED** |
| **DF0.10** | Outbound | EE1 (Founder) | Process 0.0 | Process 2.0 | Sub-process 2.4 (PDF Certificate Engine) | Derived from `D2` Provenance | **BALANCED** |
| **DF0.11** | Outbound | EE1 (Founder) | Process 0.0 | Process 5.0 | Sub-process 5.5 (Dossier Dispatcher) | Derived from `D4` Reports | **BALANCED** |
| **DF0.12** | Outbound | EE1 (Founder) | Process 0.0 | Process 3.0 | Sub-process 3.4 (Shredding Attestation) | Emitted after `D3` DEK Purge | **BALANCED** |
| **DF0.13** | Outbound | EE2 (Public TSA) | Process 0.0 | Process 2.0 | Sub-process 2.3 (TSA Anchor Dispatcher) | Derived from `P2.2` Hash | **BALANCED** |
| **DF0.14** | Outbound | EE3 (LLMs) | Process 0.0 | Process 4.0 | Sub-process 4.2 / 4.3 (Specialist Agent Dispatch) | Decrypted from `D3` | **BALANCED** |
| **DF0.15** | Outbound | EE4 (Razorpay) | Process 0.0 | Process 6.0 | Sub-process 6.1 (Order Creation Gateway) | Derived from `DF0.3` Input | **BALANCED** |
| **DF0.16** | Outbound | EE5 (DPO / Reg) | Process 0.0 | Process 1.0 | Sub-process 1.3 (Statutory Audit Dispatcher) | Read from `D5` Audit Logs | **BALANCED** |

---

### 7.2 Verification of Zero Architectural Anomalies
1. **Zero Black Holes Verified:** Every functional process (1.0 to 6.0 and 2.1 to 5.5) receives structured input streams and emits verifiable outbound flows or persistence mutations.
2. **Zero Miracles Verified:** No process or data store creates outputs spontaneously. All cryptographic proofs, encrypted records, and synthesized intelligence sections are strictly calculated from validated user inputs and verified ledger records.
3. **Zero Grey Holes Verified:** Every financial calculation and score generated by Process 5.0 is deterministically traceable through P-Specs 5.2 and 5.3, eliminating unaccounted algorithmic drift.
4. **Zero Direct Entity-to-Store or Entity-to-Entity Violations:** All external entity communications cross through formal application processes (Process 1.0, 2.0, 3.0, 4.0, 6.0) before interacting with internal data stores.

---
*End of Formal Data Flow Diagram (DFD) Specification for VentureForge AI.*
