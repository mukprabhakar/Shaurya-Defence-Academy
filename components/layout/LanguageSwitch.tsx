"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * English / हिंदी switch shown in the header. Sits above every page, so a
 * visitor can move between the English site and the Hindi overview from
 * anywhere.
 */
export function LanguageSwitch({
  tone = "solid",
  className = "",
}: {
  tone?: "solid" | "light";
  className?: string;
}) {
  const pathname = usePathname() ?? "";
  const hindi = pathname === "/hi" || pathname.startsWith("/hi/");

  const base = "font-mono text-[10px] uppercase tracking-[0.18em] transition-colors";
  const idle = tone === "solid" ? "text-forest/50 hover:text-olive" : "text-white/50 hover:text-white";
  const active = tone === "solid" ? "text-olive" : "text-white";
  const divider = tone === "solid" ? "text-forest/20" : "text-white/25";

  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="भाषा / Language">
      <Link
        href="/"
        lang="en"
        hrefLang="en-IN"
        aria-current={hindi ? undefined : "page"}
        className={`${base} ${hindi ? idle : active}`}
      >
        EN
      </Link>
      <span className={divider} aria-hidden="true">
        /
      </span>
      <Link
        href="/hi"
        lang="hi"
        hrefLang="hi-IN"
        aria-current={hindi ? "page" : undefined}
        className={`${base} ${hindi ? active : idle}`}
      >
        हिंदी
      </Link>
    </div>
  );
}
