import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.2em] ${
          tone === "dark" ? "text-steel" : "text-white/50"
        }`}
      >
        <li>
          <Link href="/" className="transition-colors hover:text-olive">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            <ChevronRight size={12} aria-hidden="true" className="opacity-50" />
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-olive">
                {item.label}
              </Link>
            ) : (
              <span className={tone === "dark" ? "text-forest" : "text-white"} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
