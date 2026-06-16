import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cybersecurity Services",
  description:
    "Explore ApexWebSec's full range of cybersecurity consulting services including security assessments, DDoS response, malware investigation, and enterprise consulting.",
  path: "/services",
  keywords: ["security services", "DDoS consulting", "malware cleanup", "website recovery"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Professional Cybersecurity Services"
        subtitle="Comprehensive defensive security consulting to protect, assess, and recover your digital infrastructure."
        primaryCta={{ label: "Request Service", href: "/request-service" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />

      <section className="section-padding">
        <div className="container-custom space-y-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28"
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground">{service.title}</h2>
                    </div>
                    <p className="text-muted leading-relaxed mb-6">{service.overview}</p>
                    <Link href="/request-service" className="btn-primary text-sm">
                      Request Consultation
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="glass rounded-xl p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Benefits</h3>
                      <ul className="space-y-2" role="list">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-muted">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass rounded-xl p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Our Process</h3>
                      <div className="space-y-4">
                        {service.process.map((step, i) => (
                          <div key={step.step} className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                              {i + 1}
                            </div>
                            <div>
                              <div className="font-medium text-foreground text-sm">{step.step}</div>
                              <div className="text-xs text-muted mt-0.5">{step.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass rounded-xl p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Deliverables</h3>
                      <ul className="space-y-2" role="list">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-sm text-muted">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTABanner
        title="Need Expert Security Guidance?"
        subtitle="Our specialists are ready to help you assess, protect, and recover your digital infrastructure."
      />
    </>
  );
}
