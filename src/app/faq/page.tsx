import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import FAQAccordion from "@/components/ui/FAQAccordion";
import CTABanner from "@/components/ui/CTABanner";
import { faqs } from "@/data/faqs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about ApexWebSec cybersecurity consulting services, pricing, process, and support.",
  path: "/faq",
});

const categories = ["General", "Services", "Pricing", "Process", "Technical"];

export default function FAQPage() {
  return (
    <>
      <PageHero
        badge="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our cybersecurity consulting services."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        showNetwork={false}
      />

      <section className="section-padding pt-0">
        <div className="container-custom max-w-3xl space-y-12">
          {categories.map((category) => {
            const categoryFaqs = faqs.filter((f) => f.category === category);
            if (categoryFaqs.length === 0) return null;
            return (
              <div key={category}>
                <h2 className="text-xl font-bold text-foreground mb-6">{category}</h2>
                <FAQAccordion items={categoryFaqs} />
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner
        title="Still Have Questions?"
        subtitle="Our team is happy to answer any questions about our services, pricing, or process."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
