"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { campusLocation, type SiteSettings } from "@/lib/site";
import type { StatRecord } from "@/lib/content/types";

export function Hero({
  settings,
  facts,
}: {
  settings: SiteSettings;
  facts: StatRecord[];
}) {
  const reduce = useReducedMotion();
  const stats = facts.slice(0, 3);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest">
      <Image
        src="/images/hero/aspirants.jpg"
        alt="Defence aspirants training on the academy ground at dawn"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest via-forest/80 to-forest/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-forest to-transparent"
        aria-hidden="true"
      />
      <div className="noise-layer" aria-hidden="true" />

      <div className="container-x relative flex flex-1 flex-col justify-center pb-10 pt-32 lg:pt-40">
        <motion.div {...rise(0.15)} className="flex items-center gap-3">
          <span className="h-px w-10 bg-olive" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-mega text-white/55">
            {settings.heroEyebrow}
          </span>
        </motion.div>

        <motion.h1 {...rise(0.25)} className="display-xl mt-7 max-w-4xl text-white text-shadow-deep">
          {settings.heroTitle.map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {index === settings.heroTitle.length - 1 ? (
                <span className="text-white/90">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </motion.h1>

        <motion.p
          {...rise(0.4)}
          className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
        >
          {settings.heroPromise}
        </motion.p>

        <motion.p {...rise(0.5)} className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
          {settings.heroIntro}
        </motion.p>

        <motion.div {...rise(0.6)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/programs" className="btn-primary group">
            Explore Our Programs
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link href="/admission" className="btn-ghost-light group">
            Begin Your Journey
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>

      <div className="container-x relative">
        <div className="grid grid-cols-2 gap-y-6 border-t border-white/15 py-7 sm:grid-cols-4">
          {stats.map((fact) => (
            <div key={fact.label} className="pr-4">
              <p className="font-display text-3xl leading-none text-white sm:text-4xl">
                <Counter value={fact.value} suffix={fact.suffix} />
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                {fact.label}
              </p>
            </div>
          ))}
          <div className="pr-4">
            <p className="font-display text-3xl leading-none text-white sm:text-4xl">
              5<span className="text-olive"> Days</span>
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
              SSB assessment cycle
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between pb-7">
          <Link
            href="/exams"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          >
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`text-olive ${reduce ? "" : "animate-drift"}`}
            />
            Scroll to explore the directory
          </Link>
          <a
            href={campusLocation.mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open academy campus location on Google Maps"
            className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white/80 sm:block"
          >
            {settings.heroCoordinates || campusLocation.formatted}
          </a>
        </div>
      </div>
    </section>
  );
}
