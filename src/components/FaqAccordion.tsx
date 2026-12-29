"use client";

import { useState } from "react";
import { CLINIC } from "@/lib/clinicData";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {CLINIC.faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-right font-bold text-charcoal"
            >
              <span>{item.q}</span>
              <span className="text-sage text-xl leading-none">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="pb-4 text-charcoal-muted leading-relaxed">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
