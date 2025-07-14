import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function SubscriptionBillingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#6C3EF5] mb-2">
        Subscription and Billing Policy
      </h1>
      <p className="font-semibold mb-8">Effective Date: May 1, 2025</p>

      <SectionTitle>1. Overview</SectionTitle>
      <p className="mb-6">
        This Subscription and Billing Policy explains how <b>Karsaaz AI</b>,
        legally owned by <b>Karsaaz EBS Ltd (UK)</b>, operated by{" "}
        <b>Karsaaz EBS Pvt Ltd (Pakistan)</b>, and supported by{" "}
        <b>Karsaaz Solutions</b> under a service-level agreement, manages
        subscription services, billing cycles, cancellations, auto-renewals, and
        payments. By subscribing to Karsaaz AI, you agree to these terms.
      </p>

      <SectionTitle>2. Subscription Model</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Karsaaz AI offers its services exclusively through mobile applications
          available on the Google Play Store and Apple App Store.
        </li>
        <li>
          Access to premium AI modules is granted based on the subscription plan
          purchased via the respective app platform.
        </li>
        <li>
          For Android Users: Subscriptions are purchased externally using secure
          Stripe or PayPal checkout flows.
        </li>
        <li>
          For iOS Users: Subscriptions are managed via Apple’s In-App Purchase
          (IAP) system.
        </li>
        <li>
          Subscription tiers and pricing details are displayed within the mobile
          app based on platform.
        </li>
      </ul>

      <SectionTitle>3. Payment Processing</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          All payments are securely processed through industry-compliant
          third-party providers:
        </li>
        <ul className="list-disc pl-6">
          <li>Android App: Stripe and PayPal (PCI-DSS Level 1 compliant)</li>
          <li>
            iOS App: Apple In-App Purchase (IAP), handled directly by Apple
          </li>
        </ul>
        <li>Accepted methods include:</li>
        <ul className="list-disc pl-6">
          <li>
            Credit and debit cards, applicable e-wallets (via Stripe/PayPal on
            Android)
          </li>
          <li>Apple billing methods (via IAP on iOS)</li>
        </ul>
        <li>
          Successful authorization by the user’s bank or payment provider is
          required to activate subscriptions.
        </li>
      </ul>

      <SectionTitle>4. Auto-Renewal Policy</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Subscriptions auto-renew by default at the end of each billing cycle
          (monthly or annually).
        </li>
        <li>
          Android App Users (Stripe/PayPal): Renewal charges are applied
          automatically unless the user cancels via their billing email link or
          Stripe customer portal.
        </li>
        <li>
          iOS App Users (Apple IAP): Auto-renewal is managed by Apple and can be
          modified or canceled directly from the user’s Apple ID subscription
          settings.
        </li>
        <li>
          Users are responsible for canceling before the renewal date to avoid
          additional charges.
        </li>
      </ul>

      <SectionTitle>5. Cancellation Policy</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Users can cancel their subscriptions at any time through their
          respective app platforms:
        </li>
        <ul className="list-disc pl-6">
          <li>
            Android Users: By accessing their Stripe subscription management
            link provided via email.
          </li>
          <li>
            iOS Users: By using Apple’s subscription management features in the
            end of the already paid period.
          </li>
        </ul>
      </ul>

      <SectionTitle>6. Billing Currency and Taxes</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          All prices and transactions are listed and settled exclusively in
          United States Dollars (USD).
        </li>
        <li>
          All currency conversions, taxes, and fees are handled by the user’s
          bank or payment provider.
        </li>
        <li>
          Applicable taxes are determined based on the user’s country of
          residence or billing address.
        </li>
        <li>
          Users are responsible for any additional charges incurred for currency
          conversion or international transactions.
        </li>
      </ul>

      <SectionTitle>7. Promotions & Free Trials</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Karsaaz AI may offer occasional promotional discounts or free trials
          to allow users to explore select features.
        </li>
        <li>
          Free trials automatically convert into a paid subscription at the end
          of the trial period, unless canceled in advance:
        </li>
        <ul className="list-disc pl-6">
          <li>
            Android App Users: Cancellation must be done via the Stripe-provided
            customer portal.
          </li>
          <li>
            iOS App Users: Cancellation must be done through the user’s Apple ID
            subscription settings.
          </li>
        </ul>
        <li>
          Users will be notified of trial expiration via in-app alerts and/or
          email (if enabled).
        </li>
        <li>
          Promotional offers are time-limited, non-transferable, and may be
          changed or revoked without notice.
        </li>
        <li>
          Misuse of trials through duplicate accounts or abuse of promotions may
          result in account restriction or cancellation without refund.
        </li>
      </ul>

      <SectionTitle>8. Pricing Changes</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Karsaaz AI reserves the right to adjust its pricing structure in
          response to new services, operational costs, or regional changes.
        </li>
        <li>
          All users will be notified of upcoming price changes at least 7 days
          in advance via in-app notifications or email (where applicable).
        </li>
        <li>
          Android Users (Stripe/PayPal): Updated prices will apply to the next
          billing cycle; users may cancel or downgrade plans before renewal.
        </li>
        <li>
          iOS Users (Apple IAP): Apple will notify and manage renewals in
          accordance with its App Store policies.
        </li>
        <li>
          Continued use of services after the notice period implies acceptance
          of the updated pricing.
        </li>
      </ul>

      <SectionTitle>9. Failed Payment Handling</SectionTitle>
      <p className="mb-2">If a payment fails:</p>
      <ul className="list-disc pl-6 mb-6">
        <li>
          For Apple iOS Users: Payments made through Apple’s In-App Purchase
          (IAP) are managed by Apple. Any failed transactions, subscription
          pauses, or renewal issues must be handled through the user’s Apple ID
          account settings.
        </li>
        <li>
          For Android Users (Stripe/PayPal): Users will be notified via email if
          a payment attempt fails.
        </li>
        <li>
          Access to paid modules may be temporarily suspended until payment is
          resolved.
        </li>
        <li>Persistent payment failure may result in account deactivation.</li>
        <li>
          All payments are securely processed via Stripe or PayPal and comply
          with PCI-DSS and applicable privacy regulations.
        </li>
      </ul>

      <SectionTitle>10. In-App Purchase Restriction</SectionTitle>
      <p className="mb-2">
        Karsaaz AI operates with platform-based payment systems:
      </p>
      <ul className="list-disc pl-6 mb-6">
        <li>
          iOS App (Apple Store): All in-app purchases are processed using
          Apple’s official IAP system. External payment options are not
          available inside the iOS app.
        </li>
        <li>
          Android App: Payments are processed externally via the Karsaaz AI
          website using Stripe and PayPal. No Google Play billing is used within
          the app.
        </li>
        <li>
          Website Note: The Karsaaz AI website is static and not used for any
          interactive payment or onboarding. All billing is handled through the
          mobile app only.
        </li>
        <li>This platform-specific model ensures:</li>
        <ul className="list-disc pl-6">
          <li>Compliance with Apple and Android billing policies</li>
          <li>Partnerships and regulatory requirements</li>
          <li>Avoidance of third-party payment conflicts where applicable</li>
        </ul>
      </ul>

      <SectionTitle>11. Third-Party Payment Disclaimer</SectionTitle>
      <ul className="list-disc pl-6 mb-6">
        <li>
          All billing is processed via trusted external gateways Stripe paypal
          Karsaaz AI disclaims liability for issues directly caused by
          third-party services.
        </li>
        <li>
          Users must resolve disputes or errors with the payment provider
          directly
        </li>
      </ul>

      <SectionTitle>12. Refunds</SectionTitle>
      <p className="mb-2">
        Refunds are governed by the [Refund Policy]. Refund eligibility is
        limited for digital services:
      </p>
      <ul className="list-disc pl-6 mb-6">
        <li>
          Once AI content, summaries, reports, or data are generated, the
          service is deemed used.
        </li>
        <li>
          Partial refunds are not available for used subscription periods.
        </li>
      </ul>

      <SectionTitle>13. Governing Law</SectionTitle>
      <p className="mb-6">
        This Subscription and Billing Policy is governed by the laws of{" "}
        <b>Pakistan</b>.<br />
        Any disputes shall be resolved exclusively in the{" "}
        <b>courts of Islamabad</b>.<br />
        Users in the <b>UK, EU, or USA</b> may also be entitled to additional
        rights under GDPR, CCPA, and respective laws.
      </p>

      <SectionTitle>Contact</SectionTitle>
      <p className="mb-8">
        For any queries related to subscriptions, payments, or billing:
        <br />
        <b>Email:</b>{" "}
        <a
          href="mailto:support@karsaazai.com"
          className="text-[#6C3EF5] underline"
        >
          support@karsaazai.com
        </a>
      </p>

      <div className="flex justify-end">
        <a href="/Karsaaz_AI_Subscription_and_Billing_Policy.pdf" download>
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
