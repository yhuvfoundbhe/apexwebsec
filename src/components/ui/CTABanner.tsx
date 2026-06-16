"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  title = "Ready to Secure Your Digital Infrastructure?",
  subtitle = "Our cybersecurity specialists are standing by to help protect your business. Request a consultation today.",
  primaryLabel = "Request Consultation",
  primaryHref = "/request-service",
  secondaryLabel = "View Pricing",
  secondaryHref = "/pricing",
}: CTABannerProps) {
  return (
    <section className="section-padding" aria-label="Call to action">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container-custom"
      >
        <div className="relative overflow-hidden rounded-2xl gradient-border">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary-dark/5 to-transparent" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative glass p-8 md:p-12 lg:p-16 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto mb-8">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={primaryHref} className="btn-primary">
                {primaryLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
