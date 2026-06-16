"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  index?: number;
}

export default function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-xl p-6 md:p-8 h-full flex flex-col"
    >
      <Quote className="w-8 h-8 text-primary/30 mb-4" aria-hidden="true" />
      <p className="text-muted leading-relaxed mb-6 flex-grow italic">&ldquo;{content}&rdquo;</p>
      <div className="flex items-center gap-1 mb-3" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" aria-hidden="true" />
        ))}
      </div>
      <div>
        <div className="font-semibold text-foreground">{name}</div>
        <div className="text-sm text-muted">{role}, {company}</div>
      </div>
    </motion.div>
  );
}
