"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/content/types";

const categories: ("All" | GalleryCategory)[] = [
  "All",
  "Training",
  "Campus",
  "Academics",
  "Ceremony",
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );

  const active = activeIndex === null ? null : visible[activeIndex] ?? null;

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null || visible.length === 0) return current;
        return (current + direction + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, step]);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery by category">
        {categories.map((category) => {
          const count =
            category === "All" ? items.length : items.filter((item) => item.category === category).length;
          const selected = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setFilter(category);
                setActiveIndex(null);
              }}
              aria-pressed={selected}
              className={`border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                selected
                  ? "border-forest bg-forest text-white"
                  : "border-forest/20 bg-white text-forest/70 hover:border-olive hover:text-olive"
              }`}
            >
              {category}
              <span className={`ml-2 ${selected ? "text-white/50" : "text-steel"}`}>
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative overflow-hidden border border-forest/12 bg-white text-left"
            aria-label={`Open ${item.title}`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-forest">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={index < 3}
                unoptimized={item.image.endsWith(".svg") || item.image.startsWith("/api/")}
                className="h-full w-full object-cover transition-transform duration-700 ease-tactical group-hover:scale-[1.04]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1410] via-[#0b1410]/70 to-transparent p-5 pt-12">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/50">
                {item.category}
                {item.year ? ` · ${item.year}` : ""}
              </p>
              <h3 className="mt-1.5 font-display text-base uppercase tracking-wide text-white">
                {item.title}
              </h3>
            </div>
            <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center border border-white/25 bg-forest/60 text-white/80 backdrop-blur-sm transition-colors group-hover:bg-olive group-hover:text-white">
              <ChevronRight size={15} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 border border-dashed border-forest/20 bg-white p-8 text-center text-[13.5px] text-steel">
          No images have been published in this category yet.
        </p>
      ) : null}

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[90] flex flex-col bg-[#080d0a]/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/50">
              {String((activeIndex ?? 0) + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={close}
              className="grid h-10 w-10 place-items-center border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
              aria-label="Close image"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex flex-1 items-center justify-center gap-4 py-4"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="hidden h-11 w-11 shrink-0 place-items-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white sm:grid"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <figure className="max-h-full w-full max-w-5xl">
              <Image
                src={active.image}
                alt={active.title}
                width={1200}
                height={800}
                priority
                unoptimized={active.image.endsWith(".svg") || active.image.startsWith("/api/")}
                className="mx-auto max-h-[70vh] w-auto max-w-full border border-white/15 object-contain"
              />
              <figcaption className="mx-auto mt-4 max-w-2xl text-center">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                  {active.category} · {active.year}
                </p>
                <p className="mt-2 font-display text-lg uppercase tracking-wide text-white">
                  {active.title}
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/55">{active.caption}</p>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="hidden h-11 w-11 shrink-0 place-items-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white sm:grid"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => step(-1)}
              className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
