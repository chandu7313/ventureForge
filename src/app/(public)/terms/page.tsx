import React from "react";
import Link from "next/link";
import { LegalDoc } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Terms of Service — VentureForge AI", description: "The terms that govern your use of VentureForge AI." };

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms of Service"
      intro={`These terms govern your use of ${LEGAL.name}. By creating an account or using the service you agree to them.`}
      sections={[
        { h: "The service", body: <p>VentureForge AI generates AI-assisted startup analysis reports — market sizing, competitor research, financial models, compliance guidance and related content — based on the information you provide and public web sources.</p> },
        { h: "AI-generated content is not professional advice", body: <p><strong>Reports are informational estimates produced by AI and may contain errors.</strong> They are not legal, financial, tax or investment advice. Verify important figures and consult qualified professionals before making business, legal or financial decisions. Cited sources are third-party websites we do not control.</p> },
        { h: "Your account", body: <ul>
          <li>You must provide accurate information and keep your password confidential.</li>
          <li>You are responsible for activity under your account.</li>
          <li>You must be at least 18 years old, or use the service with a guardian's consent.</li>
        </ul> },
        { h: "Credits and payments", body: <p>Reports are paid for with credits. New accounts receive free credits; additional credit packs are one-time purchases processed by Razorpay. Credits do not expire while your account is active and have no cash value. Refunds are governed by our <Link href="/refund-policy">Refund Policy</Link>.</p> },
        { h: "Acceptable use", body: <ul>
          <li>Don't attempt to break, overload, scrape or reverse-engineer the service, or bypass rate limits or security checks.</li>
          <li>Don't submit unlawful content or ideas, or content that infringes others' rights.</li>
          <li>Don't use automated means to create accounts or generate reports.</li>
        </ul> },
        { h: "Your content", body: <p>You own the ideas you submit and the reports generated for you. You grant us the limited rights needed to process your content to provide the service.</p> },
        { h: "Availability", body: <p>We aim for high availability but the service is provided “as is”. We may change, suspend or discontinue features, and depend on third-party providers whose outages may affect the service.</p> },
        { h: "Limitation of liability", body: <p>To the maximum extent permitted by law, our total liability for any claim relating to the service is limited to the amount you paid us in the three months before the claim.</p> },
        { h: "Termination", body: <p>You may delete your account at any time. We may suspend accounts that violate these terms.</p> },
        { h: "Governing law", body: <p>These terms are governed by the laws of {LEGAL.jurisdiction}. Disputes are subject to the exclusive jurisdiction of the competent courts in {LEGAL.jurisdiction}.</p> },
      ]}
    />
  );
}
