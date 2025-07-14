import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#6C3EF5] mb-2">Privacy Policy</h1>
      <p className="font-semibold mb-8">Effective Date: May 1, 2025</p>

      <SectionTitle>1. Overview</SectionTitle>
      <p className="mb-6">
        This Privacy Policy outlines how <b>Karsaaz AI</b>, a product legally
        owned by <b>Karsaaz EBS Ltd (UK)</b>, operated by{" "}
        <b>Karsaaz EBS Pvt Ltd (Pakistan)</b>, and supported under SLA by{" "}
        <b>Karsaaz Solutions</b>, collects, uses, protects, and shares your
        information. By accessing or using Karsaaz AI, you consent to the data
        practices described in this policy.
      </p>

      <SectionTitle>2. App Permissions Disclosure</SectionTitle>
      <p className="mb-2">
        To provide core functionalities, Karsaaz AI may request access to
        certain device permissions:
      </p>
      <ul className="list-disc pl-6 mb-2">
        <li>
          Camera – For scanning QR codes and capturing images for OCR-based
          verification (e.g., ID card scanning).
        </li>
        <li>
          Microphone – For enabling meeting recording features and generating
          AI-powered voice summaries (with explicit consent).
        </li>
        <li>
          Storage Access – To allow saving and uploading documents (PDFs,
          images) for AI processing, summaries, or scam checks.
        </li>
      </ul>
      <p className="text-xs text-gray-600 mb-6">
        <b>Note:</b> Karsaaz AI does not request access to Location or Contacts.
        We respect your privacy and only ask for permissions necessary for
        providing our services. Permissions are requested only when the feature
        is accessed, and are governed under PECA 2025 and GDPR. Your data will
        be processed securely and will not be shared without explicit consent,
        in accordance with relevant laws.
      </p>

      <SectionTitle>3. How We Utilise Your Data</SectionTitle>
      <p className="mb-2">We process your data to:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>Deliver and maintain the Karsaaz AI platform</li>
        <li>Customize and improve your experience</li>
        <li>Handle subscription and billing securely</li>
        <li>Provide user support and communication</li>
        <li>Comply with legal obligations and defend our business interests</li>
      </ul>
      <p className="mb-6 text-sm">
        Emails are routed via secure domain mail servers provided by Hostinger.
        DNS configurations, SSL certificates, and subdomain security are
        actively monitored.
      </p>

      <SectionTitle>4. Disclaimer on Third-Party APIs</SectionTitle>
      <p className="mb-6">
        Karsaaz AI integrates with external APIs (OpenAI, Scam DBs, Trade
        Intelligence). We do not verify their accuracy or completeness. Use of
        third-party data is at your own discretion. We disclaim any liability
        related to external sources.
      </p>

      <SectionTitle>5. Data Protection & Security Measures</SectionTitle>
      <p className="mb-2">We implement the following:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>AES-256 encryption for stored and transmitted data</li>
        <li>Role-based access control to internal systems</li>
        <li>Regular penetration testing & compliance audits</li>
        <li>PECA 2025 & GDPR-aligned security protocols</li>
        <li>
          Traffic Analytics data is fully anonymized, aggregated, and stored
          separately with no personal identifiers.
        </li>
        <li>
          <b>
            Token usage logs are securely stored and audited for billing
            transparency.
          </b>
        </li>
      </ul>

      <SectionTitle>6. Data Retention</SectionTitle>
      <p className="mb-6">
        Your data is retained as long as:
        <ul className="list-disc pl-6">
          <li>Your account remains active, or</li>
          <li>
            It is required for legal, operational, or contractual purposes
          </li>
        </ul>
      </p>

      <SectionTitle>7. Your Legal Rights</SectionTitle>
      <p className="mb-6">
        Subject to applicable laws (GDPR, PECA) you may:
        <ul className="list-disc pl-6">
          <li>Access, correct, or delete your personal data</li>
          <li>Object to data processing or request restriction</li>
          <li>Request data portability</li>
          <li>Withdraw consent at any time</li>
        </ul>
      </p>

      <SectionTitle>8. Tracking Technologies & Cookies</SectionTitle>
      <p className="mb-6">
        We use cookies for session management, analytics, marketing, and
        security compliance. A GDPR-compliant cookie consent banner is enabled
        on our site. See our{" "}
        <a href="#" className="text-[#6C3EF5] underline">
          Cookie Policy
        </a>{" "}
        for details.
      </p>

      <SectionTitle>9. Privacy of Children</SectionTitle>
      <p className="mb-6">
        Karsaaz AI is not intended for individuals under 18.
      </p>

      <SectionTitle>10. Updates to This Policy</SectionTitle>
      <p className="mb-6">
        We may update this Privacy Policy to reflect changes in legal,
        operational, or platform standards. Significant changes will be
        communicated via email or in-app notices.
      </p>

      <SectionTitle>11. Governing Law & Jurisdiction</SectionTitle>
      <p className="mb-6">
        This policy is governed by the laws of <b>Pakistan</b>. Legal disputes
        fall under the exclusive jurisdiction of <b>courts in Islamabad</b>. If
        you’re a user in the UK/EU, additional consumer protections under GDPR
        and UK DPA apply.
      </p>

      <SectionTitle>12. Contact</SectionTitle>
      <p className="mb-2">
        For privacy inquiries, data access requests, or complaints, contact:{" "}
        <br />
        <a
          href="mailto:support@karsaazai.com"
          className="text-[#6C3EF5] underline"
        >
          support@karsaazai.com
        </a>{" "}
        or{" "}
        <a
          href="mailto:legal@karsaazebs.com"
          className="text-[#6C3EF5] underline"
        >
          legal@karsaazebs.com
        </a>
      </p>
      <p className="mb-8 text-xs">
        All user payments are securely processed through PCI-DSS Level 1
        Certified third-party payment providers (e.g., Stripe). Personal data is
        protected according to ICO regulations (Registration Number: ZB891350).
      </p>

      <div className="flex justify-end">
        <a href="/Karsaaz_AI_Privacy_Policy.pdf" download>
          <Button className="bg-[#6C3EF5] text-white px-8 py-2 rounded-lg flex items-center gap-2">
            <Download className="w-4 h-4" /> Download
          </Button>
        </a>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-[#6C3EF5] mt-10 mb-2">{children}</h2>
  );
}
