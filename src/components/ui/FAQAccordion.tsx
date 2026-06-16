"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";

interface FAQAccordionProps {
  items: FAQ[];
  limit?: number;
}

export default function FAQAccordion({ items, limit }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const displayItems = limit ? items.slice(0, limit) : items;

  return (
    <div className="space-y-3" role="list">
      {displayItems.map((item, index) => (
        <div
          key={index}
          className="glass rounded-xl overflow-hidden"
          role="listitem"
        >
          <button
            type="button"
            className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
          >
            <span className="font-medium text-foreground pr-4">{item.question}</span>
            <ChevronDown
              className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                id={`faq-answer-${index}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                role="region"
              >
                <div className="px-5 pb-5 text-muted leading-relaxed border-t border-card-border pt-4">
                  {item.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
