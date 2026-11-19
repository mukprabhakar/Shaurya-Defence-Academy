"use client";

import { useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import type { TrainingModule } from "@/lib/training";

function EmphasisBar({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-steel">
        <span>{label}</span>
        <span className="text-forest/60">{value}%</span>
      </div>
      <div className="mt-2 h-[3px] w-full bg-forest/10">
        <motion.div
          className="h-full bg-olive"
          initial={{ width: reduce ? `${value}%` : 0 }}
          animate={{ width: inView || reduce ? `${value}%` : 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] as const }}
        />
      </div>
    </div>
  );
}

export function TrainingCards({ modules }: { modules: TrainingModule[] }) {
  const [open, setOpen] = useState<string | null>(modules[0]?.slug ?? null);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {modules.map((module, index) => {
        const isOpen = open === module.slug;
        return (
          <article
            key={module.slug}
            className={`group flex flex-col border transition-colors duration-500 ${
              isOpen ? "border-olive/40 bg-white" : "border-forest/12 bg-white/70 hover:border-forest/25"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : module.slug)}
              aria-expanded={isOpen}
              aria-controls={`module-${module.slug}`}
              className="flex w-full items-start justify-between gap-6 p-6 text-left"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-olive">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                    {module.eyebrow}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl uppercase leading-tight tracking-wide text-forest">
                  {module.title}
                </h3>
              </div>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`mt-1 shrink-0 text-forest/40 transition-transform duration-500 ${
                  isOpen ? "rotate-180 text-olive" : ""
                }`}
              />
            </button>

            <div className="px-6">
              <EmphasisBar value={module.emphasis} label="Session emphasis" />
            </div>

            <div
              id={`module-${module.slug}`}
              hidden={!isOpen}
              className="px-6 pb-6 pt-4 text-[13.5px] leading-relaxed text-steel"
            >
              <p>{module.body}</p>
              <ul className="mt-4 space-y-2 border-t border-forest/10 pt-4">
                {module.detail.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-olive" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
