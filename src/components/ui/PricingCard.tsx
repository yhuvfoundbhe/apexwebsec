"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: readonly string[];
  popular?: boolean;
  index?: number;
  packageId: string;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  popular = false,
  index = 0,
  packageId,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative rounded-2xl p-px ${
        popular
          ? "bg-gradient-to-b from-primary to-primary-dark"
          : "bg-card-border"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-wider bg-primary text-background rounded-full">
          Most Popular
        </span>
      )}
      <div className="glass rounded-2xl p-6 md:p-8 h-full flex flex-col bg-[#0a1628]">
        <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
        <p className="text-sm text-muted mb-4">{description}</p>
        <div className="mb-6">
          <span className="text-3xl md:text-4xl font-bold gradient-text">{price}</span>
          {price !== "Custom Quote" && (
            <span className="text-muted text-sm ml-1">/ engagement</span>
          )}
        </div>
        <ul className="space-y-3 mb-8 flex-grow" role="list">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-muted">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href={`/request-service?package=${packageId}`}
          className={`w-full text-center ${popular ? "btn-primary" : "btn-secondary"}`}
        >
          Request Service
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
