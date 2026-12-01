import React from "react";
import { LegalDoc } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Privacy Policy — VentureForge AI", description: "How VentureForge AI collects, uses and protects your data." };

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      intro={`This policy explains what ${LEGAL.name} ("we") collects when you use our website and services, why, and the choices you have. We follow India's Digital Personal Data Protection Act, 2023.`}
      sections={[
        { h: "Information we collect", body: <ul>
          <li><strong>Account data:</strong> name, email address, and a securely hashed password (or your Google profile name, email and photo if you sign in with Google).</li>
          <li><strong>Business ideas you submit:</strong> descriptions, target customers, industry, budget and similar details you enter, plus the reports and AI Co-Founder conversations generated from them.</li>
          <li><strong>Payment data:</strong> order and payment identifiers, amounts and status. Card, UPI and bank details are handled entirely by Razorpay — we never see or store them.</li>
          <li><strong>Technical data:</strong> IP address, browser type and usage logs used for security, rate limiting and fraud prevention.</li>
        </ul> },
        { h: "How we use it", body: <ul>
          <li>To create and secure your account and provide the service.</li>
          <li>To generate reports: your idea details are sent to our AI and research providers solely to produce your analysis.</li>
          <li>To process payments, issue credits and send transactional emails (e.g. password resets).</li>
          <li>To prevent abuse (bot protection, rate limits) and improve reliability.</li>
        </ul> },
        { h: "Service providers we share data with", body: <>
          <p>We share only what each provider needs to perform its function:</p>
          <ul>
            <li><strong>Hosting & database:</strong> Vercel (application hosting), Supabase (PostgreSQL database).</li>
            <li><strong>AI & research:</strong> OpenRouter, Groq and Google Gemini (report generation), Tavily (web search).</li>
            <li><strong>Payments:</strong> Razorpay. <strong>Authentication:</strong> Google (if you choose Google sign-in). <strong>Security:</strong> Cloudflare Turnstile. <strong>Email:</strong> Brevo.</li>
          </ul>
          <p>We do not sell your personal data, and we don&apos;t use your ideas to train AI models. AI providers process requests under their own API terms; review them if you plan to submit highly confidential information.</p>
        </> },
        { h: "Shared reports", body: <p>Reports are private by default. If you create a public share link, anyone with that link can view the report (not your AI Co-Founder chat). You can disable the link at any time.</p> },
        { h: "Data retention", body: <p>We keep your data while your account is active. Deleting a report removes it from your account; deleting your account (Settings → Danger zone) permanently erases your profile, ideas, reports and chats. Payment records may be retained where required by tax and accounting law.</p> },
        { h: "Security", body: <p>Passwords are hashed with bcrypt, sessions use secure httpOnly cookies, all traffic is encrypted with HTTPS, and access to reports is restricted to their owner. No system is perfectly secure, but we work to protect your data.</p> },
        { h: "Your rights", body: <p>You can access and update your profile in Settings, export your reports as PDF, and delete your account at any time. To request a copy or correction of your data, or to raise a grievance, contact us using the details below.</p> },
        { h: "Cookies", body: <p>We use a single essential cookie to keep you signed in. We use privacy-friendly, cookie-less analytics to understand aggregate usage.</p> },
        { h: "Changes", body: <p>We may update this policy. Material changes will be posted on this page with a new “last updated” date.</p> },
      ]}
    />
  );
}
