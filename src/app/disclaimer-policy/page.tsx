import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function DisclaimerPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#6C3EF5] mb-2">
        Disclaimer Policy
      </h1>
      <p className="font-semibold mb-8">Effective Date: May 1, 2025</p>

      <SectionTitle>1. Overview</SectionTitle>
      <p className="mb-6">
        This Disclaimer Policy applies to your use of <b>Karsaaz AI</b>, a
        product owned by <b>Karsaaz EBS Ltd (UK)</b>, operated by{" "}
        <b>Karsaaz EBS Pvt Ltd PK</b> and supported under SLA by{" "}
        <b>Karsaaz Solutions</b>. By accessing the platform, website, or app,
        you acknowledge and agree to this disclaimer.
      </p>

      <SectionTitle>2. Informational Nature of Services</SectionTitle>
      <p className="mb-6">
        Use of device permissions such as camera, microphone, or location are
        feature-bound and only activate upon user interaction. Karsaaz AI does
        not operate background tracking, does not record without consent, and
        complies fully with Android, iOS, and PECA 2025 standards.
      </p>

      <SectionTitle>3. No Expert Advice</SectionTitle>
      <p className="mb-2">
        Karsaaz AI does <b>not offer</b> licensed:
      </p>
      <ul className="list-disc pl-6 mb-2">
        <li>Medical</li>
        <li>Legal</li>
        <li>Financial</li>
        <li>Investment</li>
        <li>Cybersecurity or regulated advice</li>
      </ul>
      <p className="mb-6">
        Users must consult qualified professionals before making any important
        decisions based on AI-generated content.
      </p>

      <SectionTitle>4. No Warranties or Guarantees</SectionTitle>
      <p className="mb-2">Karsaaz AI does not guarantee the:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>Accuracy</li>
        <li>Timeliness</li>
        <li>Completeness</li>
        <li>Reliability of content or outputs</li>
      </ul>
      <p className="mb-6">
        Outputs may vary based on available data, model limitations, and
        third-party sources.
      </p>

      <SectionTitle>5. Use of Third-Party APIs</SectionTitle>
      <p className="mb-2">
        Modules such as Trade, Risk, and Health may rely on verified third-party
        APIs (e.g., OpenAI, ApiVoid, tradeforesight, scrapingbee, google
        customsearch api and google OCR). We disclaim liability for:
      </p>
      <ul className="list-disc pl-6 mb-6">
        <li>Malfunctions</li>
        <li>Data outages</li>
        <li>Inaccurate API responses from third parties</li>
      </ul>
      <p className="mb-6">
        Karsaaz AI disclaims liability for hosting infrastructure outages, DNS
        failures, or delays caused by third-party vendors such as hosting
        providers or content delivery networks.
      </p>

      <SectionTitle>6. User Accountability</SectionTitle>
      <p className="mb-2">
        Users are fully responsible for how they use and interpret Karsaaz AI
        outputs. You agree to:
      </p>
      <ul className="list-disc pl-6 mb-6">
        <li>Independently verify critical decisions</li>
        <li>Assume all risks arising from AI-driven actions</li>
      </ul>

      <SectionTitle>7. Limitation of Liability</SectionTitle>
      <p className="mb-6">
        To the fullest extent permitted by law, <b>Karsaaz EBS Ltd (UK)</b>,{" "}
        <b>Karsaaz EBS Pvt Ltd (Pakistan)</b>, and <b>Karsaaz Solutions</b>{" "}
        shall <b>not be liable</b> for:
        <ul className="list-disc pl-6">
          <li>Direct, indirect, incidental, or consequential damages</li>
          <li>Financial loss, personal or reputational harm</li>
          <li>
            Disputes, losses, or harm arising from third-party interactions or
            reliance on AI content
          </li>
        </ul>
      </p>

      <SectionTitle>8. Consent and Logging</SectionTitle>
      <p className="mb-2">
        At onboarding, user consent is digitally recorded, including:
      </p>
      <ul className="list-disc pl-6 mb-2">
        <li>User ID, IP address, timestamp, and agreement version</li>
        <li>Logs are encrypted and stored for regulatory compliance</li>
      </ul>

      <SectionTitle>9. Scope of Coverage</SectionTitle>
      <p className="mb-2">This disclaimer applies to all modules, including:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>Law AI</li>
        <li>Shifa AI (Health)</li>
        <li>Trade Assistant</li>
        <li>Cybersecurity Tools</li>
        <li>Content Generator</li>
        <li>Risk Index Tools</li>
        <li>Productivity & Business Modules</li>
      </ul>

      <SectionTitle>10. Compliance Standards</SectionTitle>
      <ul className="list-disc pl-6 mb-2">
        <li>
          <b>GDPR</b> (EU/UK, where applicable)
        </li>
        <li>
          <b>PECA 2025</b> (Pakistan)
        </li>
        <li>
          <b>SECP, Digital Nation Act, PSEB Guidelines</b>
        </li>
      </ul>
      <p className="mb-6">
        <b>Karsaaz EBS Ltd (UK)</b> is the official data controller.{" "}
        <b>Karsaaz Solutions</b> does not access or process user data.
      </p>

      <SectionTitle>11. Intellectual Property</SectionTitle>
      <p className="mb-6">
        All branding, code, models, and outputs are the{" "}
        <b>exclusive intellectual property of Karsaaz EBS Ltd (UK)</b>.
        Redistribution or reproduction without written consent is prohibited.
      </p>

      <SectionTitle>12. Governing Law & Jurisdiction</SectionTitle>
      <p className="mb-6">
        This Policy is governed under the laws of the{" "}
        <b>Islamic Republic of Pakistan</b>.<br />
        <ul className="list-disc pl-6">
          <li>
            Courts of <b>Islamabad</b> hold exclusive jurisdiction.
          </li>
          <li>
            Users in the <b>UK/EU</b> may exercise their consumer rights under
            respective protection laws.
          </li>
        </ul>
      </p>

      <SectionTitle>13. Language & Legal Reference</SectionTitle>
      <p className="mb-6">
        The English version of this disclaimer is legally binding. Translations
        may be offered for convenience.
      </p>

      <SectionTitle>14. Final Statement</SectionTitle>
      <p className="mb-6">
        Karsaaz AI is a machine-generated intelligence platform. By using this
        service, you understand that all decisions made using this tool are your
        own responsibility.
      </p>

      <SectionTitle>Contact</SectionTitle>
      <p className="mb-8">
        For questions or compliance inquiries, contact:
        <br />
        <b>legal@karsaazebs.com</b>
      </p>

      <div className="flex justify-end">
        <a href="/Karsaaz_AI_Disclaimer_Policy.pdf" download>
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
