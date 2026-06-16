"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={cn(centered && "text-center", "mb-12 md:mb-16", className)}
    >
      {badge && (
        <div className={cn("flex items-center gap-3 mb-5", centered && "justify-center")}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary/50" aria-hidden="true" />
          <span className="inline-block px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary border border-primary/25 rounded-full bg-primary/5">
            {badge}
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-primary/50" aria-hidden="true" />
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-muted text-base md:text-lg max-w-2xl leading-relaxed", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
