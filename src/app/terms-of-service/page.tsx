import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${SITE.name} cybersecurity consulting services.`,
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <article className="section-padding">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Terms of Service</h1>
        <p className="text-muted text-sm mb-8">Last updated: June 16, 2026</p>

        <div className="space-y-6 text-muted leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing {SITE.url} or engaging {SITE.name} services, you agree to be bound by these Terms of Service.
              If you do not agree, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. Services Description</h2>
            <p>
              {SITE.name} provides cybersecurity consulting and advisory services including security assessments,
              incident response consulting, malware investigation guidance, website recovery assistance, and
              enterprise security consulting. All services are provided as professional consulting engagements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Consulting Nature of Services</h2>
            <p>
              Our services constitute professional consulting and advisory guidance. {SITE.name} does not guarantee
              specific outcomes, complete threat elimination, or uninterrupted service availability. Implementation
              of recommendations is the responsibility of the client or their designated IT personnel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Payment Terms</h2>
            <p>
              Payment is due upon receipt of invoice unless otherwise agreed in writing. Services commence upon
              payment confirmation and consultation scheduling. Prices are listed in USD unless otherwise specified.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Confidentiality</h2>
            <p>
              Both parties agree to maintain confidentiality of proprietary and sensitive information shared during
              engagements. {SITE.name} treats all client information with strict professional discretion.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {SITE.name} shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages arising from the use of our services or website. Our total
              liability shall not exceed the amount paid for the specific service engagement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">7. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and software, is the property of {SITE.name}
              and protected by applicable intellectual property laws. Deliverables created during engagements are
              licensed to the client for internal use upon full payment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">8. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws. Any disputes shall
              be resolved through good-faith negotiation before pursuing formal legal remedies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">9. Contact</h2>
            <p>
              Questions about these Terms? Contact us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-primary hover:underline">{SITE.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
