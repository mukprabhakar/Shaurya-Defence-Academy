"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export type AccordionItem = { q: string; a: string };

export function Accordion({
  items,
  tone = "dark",
}: {
  items: AccordionItem[];
  tone?: "dark" | "light";
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div
      className={`divide-y ${
        tone === "dark" ? "divide-forest/12 border-forest/12" : "divide-white/12 border-white/12"
      } border-y`}
    >
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                id={`faq-trigger-${index}`}
                className={`flex w-full items-start justify-between gap-6 py-5 text-left transition-colors ${
                  tone === "dark"
                    ? "text-forest hover:text-olive"
                    : "text-white hover:text-white/70"
                }`}
              >
                <span className="font-display text-base uppercase tracking-wide sm:text-lg">
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center border ${
                    tone === "dark" ? "border-forest/20" : "border-white/25"
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              hidden={!isOpen}
              className={`pb-6 pr-12 text-[15px] leading-relaxed ${
                tone === "dark" ? "text-steel" : "text-white/65"
              }`}
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
