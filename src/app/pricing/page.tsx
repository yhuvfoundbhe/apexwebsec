import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import PricingCard from "@/components/ui/PricingCard";
import CTABanner from "@/components/ui/CTABanner";
import { PACKAGES } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Pricing & Service Packages",
  description:
    "Transparent pricing for ApexWebSec cybersecurity consulting packages. From Basic Protection at $500 to Custom Enterprise solutions.",
  path: "/pricing",
  keywords: ["cybersecurity pricing", "security packages", "DDoS protection cost"],
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Pricing"
        title="Security Service Packages"
        subtitle="Choose the protection level that fits your business needs. All packages include expert consultation and actionable security guidance."
        primaryCta={{ label: "Request Service", href: "/request-service" }}
      />

      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            badge="Packages"
            title="Choose Your Protection Level"
            subtitle="Every package includes a dedicated security specialist and comprehensive deliverables."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PACKAGES.map((pkg, i) => (
              <PricingCard
                key={pkg.id}
                packageId={pkg.id}
                name={pkg.name}
                price={pkg.priceLabel}
                description={pkg.description}
                features={pkg.features}
                popular={pkg.popular}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Not Sure Which Package Is Right?"
        subtitle="Contact our team for a free consultation to determine the best security solution for your needs."
        primaryLabel="Schedule Consultation"
        primaryHref="/contact"
        secondaryLabel="View Services"
        secondaryHref="/services"
      />
    </>
  );
}
