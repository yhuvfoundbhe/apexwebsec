"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NetworkBackground from "./NetworkBackground";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  showNetwork?: boolean;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  showNetwork = true,
}: PageHeroProps) {
  return (
    <section className="relative flex items-center overflow-hidden -mt-[8.75rem] md:-mt-[9.5rem] pt-[8.75rem] md:pt-[9.5rem] min-h-[45vh] md:min-h-[52vh]">
      {showNetwork && <NetworkBackground />}
      <div className="absolute inset-0 cyber-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-background/40 to-background" />

      <div className="container-custom section-padding relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          {badge && (
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gradient-to-r from-primary to-transparent" aria-hidden="true" />
              <span className="inline-block px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary border border-primary/25 rounded-full bg-primary/5">
                {badge}
              </span>
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl mb-8">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="flex flex-col sm:flex-row gap-4">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary">
                  {primaryCta.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />
    </section>
  );
}
