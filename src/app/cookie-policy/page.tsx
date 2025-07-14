import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#6C3EF5] mb-2">Cookie Policy</h1>
      <p className="font-semibold mb-8">Effective Date: May 1, 2025</p>

      <SectionTitle>1. Overview</SectionTitle>
      <p className="mb-6">
        This Cookie Policy explains how <b>Karsaaz AI</b>, legally owned by{" "}
        <b>Karsaaz EBS Ltd (UK)</b>, operated by{" "}
        <b>Karsaaz EBS Pvt Ltd (Pakistan)</b>, and supported by{" "}
        <b>Karsaaz Solutions</b> under a service-level agreement, uses cookies
        and similar technologies. By continuing to browse our website or use our
        services, you consent to the use of cookies as outlined below.
      </p>

      <SectionTitle>2. What are cookies?</SectionTitle>
      <p className="mb-6">
        Cookies are small text files placed on your device (computer,
        smartphone, or tablet) when you visit a website. They allow websites to
        recognize your browser, store preferences, enhance performance, and
        track usage patterns to improve your experience.
      </p>

      <SectionTitle>3. Types of Cookies We Use</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          <b>Essential Cookies:</b> Required for secure login, session
          management, and site functionality.
        </li>
        <li>
          <b>Preference Cookies:</b> Store your language, region, and UI
          preferences
        </li>
      </ul>

      <SectionTitle>4. How Cookies Are Used</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>Improve speed, performance, and reliability of our platform</li>
        <li>Authenticate users and maintain session security</li>
        <li>Track user interactions to enhance usability and product design</li>
        <li>
          Store your preferences to deliver a more personalized experience
        </li>
      </ul>

      <SectionTitle>5. Managing and Controlling Cookies</SectionTitle>
      <p className="mb-2">
        You can manage cookies through your browser or device settings:
      </p>
      <ul className="list-disc pl-6 mb-2">
        <li>Enable “Private Browsing” or “Incognito” mode</li>
        <li>Adjust browser preferences to block or delete cookies</li>
        <li>
          Use opt-out options for specific services (e.g., Google Ad Settings)
        </li>
      </ul>
      <p className="text-xs text-gray-600 mb-6">
        <b>Note:</b> Some website features may not function properly if cookies
        are disabled.
      </p>

      <SectionTitle>6. Cookie Consent Banner</SectionTitle>
      <p className="mb-6">
        Karsaaz AI uses a <b>GDPR/UK-DPA compliant cookie consent tool</b>{" "}
        (CookieYes, OneTrust). On your first visit, a banner allows you to
        accept, reject, or customize cookie preferences.
      </p>

      <SectionTitle>7. Policy Updates</SectionTitle>
      <p className="mb-6">
        We may update this Cookie Policy to reflect legal changes, service
        enhancements, or updates to our tracking tools. Revisions will be posted
        with an updated “Effective Date.”
      </p>

      <SectionTitle>8. Contact</SectionTitle>
      <p className="mb-2">
        For questions or concerns about cookie usage:
        <br />
        <b>Email:</b>{" "}
        <a
          href="mailto:support@karsaazai.com"
          className="text-[#6C3EF5] underline"
        >
          support@karsaazai.com
        </a>
        <br />
        <b>Controller:</b> Karsaaz EBS Ltd (UK)
      </p>

      <SectionTitle>Get in Touch</SectionTitle>
      <p className="mb-8">
        If you have any enquiries concerning how we use cookies, please get in
        touch with:
        <br />
        Support@karsaazai.com is the email address.
      </p>

      <div className="flex justify-end">
        <a href="/Karsaaz_AI_Cookie_Policy.pdf" download>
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
