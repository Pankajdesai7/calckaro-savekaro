import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How CalcKa₹o SaveKa₹o handles your data. In short: our calculators run entirely in your browser, and we don't collect the numbers you enter.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="August 16, 2026">
      <p>
        This Privacy Policy explains how CalcKa₹o SaveKa₹o ("we," "us," or
        "our") handles information when you use our website and financial
        calculators.
      </p>

      <h2>Information We Do Not Collect</h2>
      <p>
        Our calculators (SIP, Step-up SIP, Lumpsum, and CAGR) run entirely in
        your browser. The numbers you enter — investment amounts, expected
        return rates, time periods — are never sent to our servers. We do not
        require account creation, and we do not store your calculation
        inputs or results anywhere.
      </p>

      <h2>The "Email My Plan" Feature</h2>
      <p>
        This feature opens your device's default email application with a
        pre-filled summary of your calculation. It does not send any data to
        us — the email is composed and sent entirely by you, through your own
        email account.
      </p>

      <h2>Cookies and Analytics</h2>
      <p>
        We do not currently use cookies or analytics tools to track
        individual visitors. If this changes in the future — for example, to
        understand aggregate traffic patterns — we will update this policy
        to reflect exactly what is collected and why.
      </p>

      <h2>Hosting and Server Logs</h2>
      <p>
        Like virtually all websites, our hosting provider may automatically
        log standard technical information (such as IP address, browser
        type, and request timestamps) for security and reliability purposes.
        This is standard infrastructure logging, not something we actively
        collect or analyze.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will
        be posted on this page with an updated "Last updated" date.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this Privacy Policy, please reach out
        through the contact details listed on our website.
      </p>
    </LegalPageLayout>
  );
}
