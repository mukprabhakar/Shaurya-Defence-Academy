import Link from "next/link";
import { ArrowUpRight, Megaphone } from "lucide-react";
import type { NewsItem } from "@/lib/content/types";

const shortDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};

/**
 * Continuous news strip under the hero. Every published notice scrolls from
 * right to left; the track is rendered twice so the loop has no visible seam.
 * Hovering (or focusing inside it) pauses the motion.
 */
export function NewsTicker({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null;

  // Few notices would leave a gap on wide screens, so repeat the set until it
  // comfortably overflows the viewport.
  const group = items.length < 4 ? Array.from({ length: 4 }, () => items).flat() : items;

  const row = (duplicate: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={duplicate || undefined}>
      {group.map((item, index) => (
        <li key={`${item.id}-${index}`} className="shrink-0">
          <Link
            href={`/news/${item.slug}`}
            className="group inline-flex items-center gap-3 py-3 pr-10 text-[12px] leading-none"
          >
            <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-olive">
              {item.category}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-olive" aria-hidden="true" />
            <span className="max-w-[70vw] truncate font-medium text-white/75 transition-colors duration-300 group-hover:text-white sm:max-w-none">
              {item.title}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35">
              {shortDate(item.date)}
            </span>
          </Link>
        </li>
      ))}
      <li className="shrink-0">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 pr-10 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-white"
        >
          All news
          <ArrowUpRight size={12} aria-hidden="true" />
        </Link>
      </li>
    </ul>
  );

  return (
    <section aria-label="Latest news" className="relative border-y border-white/10 bg-forest">
      <div className="flex items-stretch">
        <div className="relative z-10 flex shrink-0 items-center gap-2 bg-olive px-4 text-white sm:px-5">
          <Megaphone size={13} aria-hidden="true" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em]">Latest</span>
        </div>

        <div className="ticker-viewport relative flex-1 overflow-hidden">
          <div className="animate-ticker flex w-max hover:[animation-play-state:paused]">
            {row(false)}
            {row(true)}
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-forest to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
