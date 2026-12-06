import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "../content";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-ink transition-colors hover:bg-sand/40 focus-visible:outline-2 focus-visible:outline-emerald-action sm:px-6"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`size-5 shrink-0 text-emerald-action transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div className="border-t border-line/60 px-5 pt-3 pb-5 text-[15px] leading-relaxed text-muted sm:px-6">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
