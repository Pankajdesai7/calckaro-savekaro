import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms governing your use of CalcKa₹o SaveKa₹o's financial calculators.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="August 16, 2026">
      <p>
        By accessing or using CalcKa₹o SaveKa₹o (the "Site"), you agree to be
        bound by these Terms of Service. If you do not agree, please do not
        use the Site.
      </p>

      <h2>Use of the Calculators</h2>
      <p>
        Our calculators are provided for general informational and
        educational purposes only, to help you model hypothetical investment
        scenarios. You may use them freely for personal, non-commercial
        purposes.
      </p>

      <h2>Not Financial Advice</h2>
      <p>
        Nothing on this Site constitutes financial, investment, tax, or
        legal advice. Calculator outputs are estimates based on the inputs
        and assumptions you provide, and should not be relied upon as the
        sole basis for any financial decision. See our{" "}
        <a href="/disclaimer" className="text-primary hover:underline">
          Disclaimer
        </a>{" "}
        for more detail.
      </p>

      <h2>Accuracy of Calculations</h2>
      <p>
        While we aim for mathematical accuracy in our calculation logic, we
        make no warranty that results are error-free, complete, or
        applicable to your specific circumstances. Real-world investment
        returns depend on market conditions that these calculators do not
        and cannot predict.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        The design, branding, and code of this Site are owned by CalcKa₹o
        SaveKa₹o unless otherwise noted. You may not copy, reproduce, or
        redistribute substantial portions of the Site without permission.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, CalcKa₹o SaveKa₹o shall not
        be liable for any losses or damages arising from your use of, or
        reliance on, this Site or its calculators.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of the
        Site after changes are posted constitutes acceptance of the revised
        Terms.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms are governed by the laws of India, without regard to
        conflict of law principles.
      </p>
    </LegalPageLayout>
  );
}
