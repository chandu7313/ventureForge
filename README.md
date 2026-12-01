# VentureForge AI — The Complete AI Business Operating System

VentureForge AI is an AI-powered startup intelligence and business operating system built specifically for Indian founders, MSMEs, incubators, and innovation teams. 

It transforms any raw business idea into a fully validated, legally structured, operationally ready, and investor-grade business blueprint — **in minutes**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fchandu7313%2FVentureForge&env=DATABASE_URL,JWT_SECRET,NEXT_PUBLIC_APP_URL,OPENROUTER_API_KEY,GROQ_API_KEY,GEMINI_API_KEY,NEXT_PUBLIC_GOOGLE_CLIENT_ID,RAZORPAY_KEY_ID,RAZORPAY_KEY_SECRET,RAZORPAY_WEBHOOK_SECRET&envDescription=See%20.env.example)

## What Makes VentureForge AI Different?

Where most tools stop at simple idea validation, VentureForge AI goes all the way from the first spark of an idea to a 12-month execution roadmap. It's built with deep context on the Indian market, regulations, compliance, and funding ecosystem.

### The 3-Layer Intelligence Architecture

#### Layer 1: Validation Intelligence
*Is this idea worth pursuing?*
- **Idea Clarity Score**: Analyzes problem-solution fit.
- **AI Startup Score™**: 6-dimension proprietary scoring system.
- **Market Size Analyzer**: TAM/SAM/SOM calculation in ₹ Crore and USD.
- **Competitor Intelligence**: Direct & indirect competitor mapping, pricing analysis, and SWOT.
- **Risk Intelligence**: 5-category risk matrix with severity tracking.
- **Success Predictor**: Survival and funding probability modeling.

#### Layer 2: Business Formation Engine
*How do I legally and operationally start?*
- **Business Formation Guide**: Legal structure recommendation (Private Limited, LLP, OPC, etc.).
- **Registration & Compliance**: State and industry-specific compliance checklist with costs/links.
- **Tax & Accounting Planner**: GST, TDS, advance tax calendar, and software recommendations.
- **Business Banking Setup**: Recommendations for accounts, payment gateways, and UPI.
- **Infrastructure Planner**: Office/factory requirements, equipment lists, and utility estimates.
- **Team Builder AI**: Org structure generation, year-wise hiring roadmap, and salary benchmarking.
- **Technology Stack**: Custom tech stack generation for both tech and non-tech businesses.
- **Supplier Intelligence**: Procurement strategy and supply chain risk assessment.
- **SOP Generator**: Ready-to-use Standard Operating Procedures (SOPs).
- **Financial Projections**: 3-year P&L, cash flow, unit economics, and break-even analysis.
- **Funding Plan**: Recommendations across PMEGP, Mudra, Startup India, Angels, and VCs.
- **AI Go-To-Market**: 30/60/90-day acquisition roadmap.
- **Pitch Deck Generator**: 12-slide investor-ready pitch structure.

#### Layer 3: Growth & Monitoring
*How do I scale and stay updated?*
- **AI Co-Founder**: Persistent, context-aware chatbot (Powered by Gemini).
- **Startup Digital Twin**: Live simulation engine for modeling scenarios.
- **Launch Checklist**: Dependency-ordered execution roadmap.

## Tech Stack

| Layer | Technology |
| --- | --- |
| App | Next.js 14 (App Router), React 18, TypeScript |
| UI | Tailwind CSS, Framer Motion, Recharts, Lucide icons |
| Data | PostgreSQL + Prisma ORM |
| Auth | Email/password (bcrypt) + Google OAuth, JWT in an httpOnly cookie, edge middleware |
| AI | Multi-provider router — OpenRouter, Groq, Gemini (optional local Ollama) with automatic fallback |
| Research | Tavily live web search — market, competitor, legal and funding sections cite real sources |
| Security | Cloudflare Turnstile bot protection, Postgres-backed rate limiting, bcrypt, httpOnly sessions revoked on password change |
| Email | SMTP (Brevo) — password reset, welcome email, contact-form notifications |
| Ops | `/api/health` checks, Vercel Analytics & Speed Insights, GitHub Actions CI (typecheck + build) |
| Payments | Razorpay orders, signature verification and webhooks |
| Hosting | Vercel (serverless functions with background work via `waitUntil`) |

## Architecture

```
Browser ──► Next.js middleware (JWT check) ──► App pages (dashboard, wizard, report workspace)
   │
   └──► Route handlers /api/v1/*  ── validation · rate limits · ownership checks
            │
            ├── POST /reports  → atomically charge 100 credits → create idea + report
            │        └── background: AI orchestrator
            │              ├── live web research (Tavily) for market · competitors · legal · funding
            │              │     → numbered sources injected as untrusted data; model cites numbers,
            │              │       which are resolved back to the real URLs (no invented links)
            │              ├── 13 specialist sections in parallel (concurrency 4)
            │              │     market · competitors · personas · financials · SWOT/PESTLE
            │              │     business model · GTM · risks · legal · team · ops · funding · roadmap
            │              ├── each: prompt → JSON → normalizer → saved to its own column (live progress)
            │              └── executive summary written last from a digest of the others
            │              (fewer than 9 sections succeed → report FAILED + credits refunded)
            ├── GET  /reports/:id/status   → polled by the live progress screen
            ├── POST /reports/:id/retry/:section · /chat · /share
            ├── GET  /reports/compare      → AI investment-committee comparison (cached)
            └── /payments/*                → Razorpay checkout + webhook (idempotent crediting)
```

Key files: `src/lib/report/schema.ts` (section types, prompts, normalizers), `src/lib/ai/orchestrator.ts`,
`src/lib/ai/providers.ts`, `src/lib/server/http.ts` (errors, validation, rate limiting), `src/middleware.ts`.

## Production hardening

- **Bot protection:** Cloudflare Turnstile on sign-in, sign-up, password reset and the contact form (verified server-side, bound to IP and action).
- **Rate limiting:** fixed-window counters stored in Postgres, so limits hold across every serverless instance; fails open if the store is down.
- **Self-healing generation:** reports stuck after a server timeout are failed and refunded exactly once; a run can't finalise a report it no longer owns.
- **Accounts:** password reset with single-use, 30-minute, hashed tokens; resetting or changing a password signs out all other sessions.
- **Trust pages:** Privacy Policy, Terms, Refund Policy and Contact (required by Razorpay for live payments).
- **SEO:** metadata, sitemap, robots rules and a generated social-share image.

## Quick Start (Development)

```bash
pnpm install
cp .env.example .env        # fill in DATABASE_URL, JWT_SECRET and at least one AI key
npx prisma db push          # create / sync tables
pnpm dev                    # http://localhost:3000
```

## Deploying to production

1. Create a PostgreSQL database (Supabase, Neon or RDS) and set `DATABASE_URL`.
2. Generate a strong `JWT_SECRET` (32+ chars) — the app refuses to start in production without one.
3. Add at least one AI provider key. Set `NEXT_PUBLIC_APP_URL` to your domain.
4. Optional: Google OAuth client ID (add your domain to *Authorized JavaScript origins*) and Razorpay **live** keys + webhook
   (`https://your-domain.com/api/v1/payments/webhook`, events `payment.captured`, `order.paid`).
5. Deploy on Vercel and run `npx prisma db push` against the production database.

## Pricing

Pay-as-you-go credits — every new account gets **1,000 free credits** (10 reports). One full report costs 100 credits.

| Pack | Price | Credits |
| --- | --- | --- |
| Starter | ₹499 | 500 |
| Pro | ₹1,499 | 2,000 |
| Agency | ₹2,999 | 5,000 |

## Contributing

We welcome contributions! Please see our contributing guidelines for details on how to submit pull requests, report issues, and suggest features.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
