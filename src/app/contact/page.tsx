import type { Metadata } from "next";
import { Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import FAQAccordion from "@/components/ui/FAQAccordion";
import CTABanner from "@/components/ui/CTABanner";
import { SITE } from "@/lib/constants";
import { faqs } from "@/data/faqs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description:
    "Contact ApexWebSec for cybersecurity consulting, incident response, and security assessments. Response within 24 hours.",
  path: "/contact",
});

const contactFaqs = faqs.filter((f) => ["General", "Process"].includes(f.category)).slice(0, 4);

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title="Get In Touch"
        subtitle="Have a security concern or need expert guidance? Reach out to our team."
        primaryCta={{ label: "Request Service", href: "/request-service" }}
        showNetwork={false}
      />

      <section className="section-padding pt-0">
        <div className="container-custom max-w-4xl">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <div className="glass rounded-2xl p-8 h-full border border-primary/10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Mail className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Email Us</h2>
                <p className="text-sm text-muted mb-6 leading-relaxed">
                  For all inquiries, service requests, and security consultations, contact us at:
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:underline"
                >
                  {SITE.email}
                </a>
                <p className="text-xs text-muted mt-6 pt-6 border-t border-card-border">
                  We respond to all inquiries within {SITE.responseTime.toLowerCase()}.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 glass rounded-2xl p-6 md:p-10 border border-primary/10">
              <h2 className="text-2xl font-bold text-foreground mb-2">Send a Message</h2>
              <p className="text-sm text-muted mb-6">Fill out the form and we&apos;ll get back to you promptly.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/[0.02]">
        <div className="container-custom max-w-3xl">
          <h2 className="text-2xl font-bold text-center mb-8">Common Questions</h2>
          <FAQAccordion items={contactFaqs} />
        </div>
      </section>

      <CTABanner
        title="Need Immediate Security Assistance?"
        subtitle="For urgent security incidents, submit a service request and mark your concern as urgent in the description."
        primaryLabel="Request Urgent Assistance"
        primaryHref="/request-service"
      />
    </>
  );
}
