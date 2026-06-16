import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name}. Learn how we collect, use, and protect your personal information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="section-padding">
      <div className="container-custom max-w-3xl prose prose-invert">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted text-sm mb-8">Last updated: June 16, 2026</p>

        <div className="space-y-6 text-muted leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Introduction</h2>
            <p>
              {SITE.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit
              our website at {SITE.url} or use our cybersecurity consulting services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. Information We Collect</h2>
            <p className="mb-2">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong className="text-foreground">Personal Information:</strong> Name, email address, phone number, company name, country, and website URL provided through our contact and service request forms.</li>
              <li><strong className="text-foreground">Technical Information:</strong> IP address, browser type, operating system, referring URLs, and browsing behavior collected through cookies and analytics tools.</li>
              <li><strong className="text-foreground">Communication Data:</strong> Messages, inquiries, and security concern descriptions submitted through our forms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>To respond to your inquiries and provide cybersecurity consulting services</li>
              <li>To process service requests and generate invoices</li>
              <li>To send confirmation emails and service-related communications</li>
              <li>To improve our website and services</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share information with
              trusted service providers who assist us in operating our website and delivering services (e.g., email
              delivery providers), subject to confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information.
              However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Your Rights</h2>
            <p>
              Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict the processing
              of your personal data. To exercise these rights, contact us at {SITE.email}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">7. Contact Us</h2>
            <p>
              For questions about this Privacy Policy, contact us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-primary hover:underline">{SITE.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
