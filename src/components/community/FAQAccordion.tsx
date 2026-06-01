"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types";

interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
}

export function FAQAccordion({ items, title = "Frequently Asked Questions" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section>
      <h2 className="text-2xl font-bold text-[#102A43] mb-6">{title}</h2>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white">
            <button
              className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-[#102A43] hover:bg-[#FAF7F1] transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2F5D50]"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              <span className="pr-4">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#2F5D50] flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
              />
            </button>
            {openIndex === i && (
              <div className="px-6 pb-5 text-[#64748B] text-sm leading-relaxed border-t border-[#E2E8F0] pt-4">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
