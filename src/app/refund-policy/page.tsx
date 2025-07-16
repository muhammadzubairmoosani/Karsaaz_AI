import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#6C3EF5] mb-2">Refund Policy</h1>
      <p className="font-semibold mb-8">Effective Date: May 1, 2025</p>

      <SectionTitle>1. Overview</SectionTitle>
      <p className="mb-6">
        This Refund Policy outlines how Karsaaz AI, a product of Karsaaz EBS Ltd
        (UK) and operated by Karsaaz EBS Pvt Ltd (Pakistan), handles digital
        refund requests. By using our services, you agree to this policy.
        Refunds are handled only by the Billing & Compliance Team of Karsaaz AI.
      </p>

      <SectionTitle>2. Scope and Access</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Karsaaz AI is a multilingual AI platform offering business,
          productivity, finance, trade, and cybersecurity tools. All purchases
          are made via:
        </li>
        <ul className="list-disc pl-6">
          <li>Web-based checkout (Stripe, PayPal)</li>
          <li>No in-app purchases via Google Play or Apple Store are used</li>
          <li>
            Subscriptions are activated post-verification from billing system
            logs
          </li>
        </ul>
      </ul>

      <SectionTitle>3. Eligibility for Refunds</SectionTitle>
      <p className="mb-2">Refunds may be granted if:</p>
      <ul className="list-disc pl-6 mb-2">
        <li>
          A purchased service or module fails to activate within a reasonable
          time (technical fault on our side)
        </li>
        <li>
          An unauthorized or duplicate payment is verified by our billing logs
        </li>
        <li>
          Access is denied despite successful payment and cannot be resolved
          within 5 business days
        </li>
      </ul>
      <p className="mb-2">Refunds will not be granted if:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>The user changes their mind after subscribing</li>
        <li>Device/browser/internet issues block access on the user&apos;s side</li>
        <li>
          AI tools have already been used (e.g., report generation, summaries,
          trade data)
        </li>
      </ul>

      <SectionTitle>4. Refund Timeframe</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>Requests must be submitted within 14 days of purchase</li>
        <li>Delayed requests or excessive refund patterns may be denied</li>
      </ul>

      <SectionTitle>5. How to Request a Refund</SectionTitle>
      <p className="mb-2">
        Send an email to:{" "}
        <a
          href="mailto:refund@karsaazai.com"
          className="text-[#6C3EF5] underline"
        >
          refund@karsaazai.com
        </a>
      </p>
      <p className="mb-2">Include the following:</p>
      <ul className="list-disc pl-6 mb-2">
        <li>Full Name</li>
        <li>Registered Email Address</li>
        <li>Order ID or Payment Screenshot</li>
        <li>Reason for the refund request</li>
      </ul>
      <p className="mb-6">
        Our support team will respond within <b>5 business days</b>.
      </p>

      <SectionTitle>6. Refund Processing Timeline</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>If approved, refunds are processed within 14 business days</li>
        <li>Refunds are returned only via the original payment method</li>
        <li>
          Transaction fees, currency conversions, or API usage are not
          refundable
        </li>
      </ul>

      <SectionTitle>7. Auto-Renewal & Subscription Notice</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          All web subscriptions auto-renew unless cancelled manually via
          dashboard
        </li>
        <li>
          No refund is allowed post-renewal unless service activation fails
        </li>
      </ul>

      <SectionTitle>8. Digital Usage Limitation</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>Refunds will be restricted if user has:</li>
        <ul className="list-disc pl-6">
          <li>Downloaded reports or AI outputs</li>
          <li>
            Accessed premium modules (e.g. Meeting Summary, Trade Module, Scam
            Detection)
          </li>
        </ul>
      </ul>

      <SectionTitle>9. Third-Party API Modules</SectionTitle>
      <p className="mb-6">
        Some modules use third-party APIs (e.g., OpenAI, scam-check APIs). We do
        not guarantee refund of external API charges if services were used.
      </p>

      <SectionTitle>10. Legal Compliance</SectionTitle>
      <p className="mb-2">This policy complies with:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>PECA 2025 (Pakistan)</li>
        <li>UK/EU GDPR Regulations</li>
        <li>US CCPA</li>
        <li>Stripe & PayPal API Billing Terms</li>
        <li>Local consumer laws for digital services</li>
      </ul>

      <SectionTitle>11. Policy Updates</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>Refund decisions are final and handled case-by-case</li>
        <li>
          Abuse of refund system may result in service suspension or account
          termination.
        </li>
      </ul>

      <SectionTitle>12. Governing Law</SectionTitle>
      <p className="mb-6">
        This Refund Policy is governed by the <b>laws of Pakistan</b>. Courts in{" "}
        <b>Islamabad</b> will have exclusive jurisdiction in refund-related
        disputes.
      </p>

      <SectionTitle>Contact Details</SectionTitle>
      <p className="mb-8">
        <b>Email:</b>{" "}
        <a
          href="mailto:refund@karsaazai.com"
          className="text-[#6C3EF5] underline"
        >
          refund@karsaazai.com
        </a>
        <br />
        <b>Controller:</b> Karsaaz EBS Ltd (UK)
        <br />
        <b>Operator:</b> Karsaaz EBS Pvt Ltd (Pakistan)
      </p>

      <div className="flex justify-end">
        <a href="/Karsaaz_AI_Refund_Policy.pdf" download>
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
