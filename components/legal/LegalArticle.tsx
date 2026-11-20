import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatDate } from "@/lib/content/presentation";
import type { LegalDocumentRecord } from "@/lib/content/types";
import type { SiteSettings } from "@/lib/site";

type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraphs"; items: string[] }
  | { kind: "bullets"; items: string[] };

/**
 * Renders an admin-authored legal document.
 *
 * Authors write plain text: paragraphs separated by blank lines, section
 * headings starting with "## " and bullets starting with "- ". Nothing is
 * interpreted as HTML, so a document edited in the admin panel cannot inject
 * markup into the page.
 */
function parseBody(body: string): Block[] {
  return body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map<Block>((part) => {
      const lines = part.split("\n").map((line) => line.trim());
      if (lines.length === 1 && lines[0].startsWith("## ")) {
        return { kind: "heading", text: lines[0].slice(3).trim() };
      }
      if (lines.every((line) => line.startsWith("- "))) {
        return { kind: "bullets", items: lines.map((line) => line.slice(2).trim()) };
      }
      const text = lines.join(" ");
      if (text.startsWith("## ")) return { kind: "heading", text: text.slice(3).trim() };
      return { kind: "paragraphs", items: [text] };
    });
}

export function LegalArticle({
  document,
  settings,
  canonicalPath,
  eyebrow = "Legal & compliance",
  beforeContent,
}: {
  document: LegalDocumentRecord;
  settings: SiteSettings;
  canonicalPath: string;
  eyebrow?: string;
  beforeContent?: React.ReactNode;
}) {
  const blocks = parseBody(document.body);

  return (
    <>
      <section className="camo-field relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="tactical-grid-light absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="noise-layer" aria-hidden="true" />
        <div className="container-x relative max-w-4xl">
          <Breadcrumbs
            tone="light"
            items={[
              { label: "Policies", href: "/policies" },
              { label: document.title },
            ]}
          />
          <p className="eyebrow-light mt-8">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-[1.03] tracking-tight text-white">
            {document.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            {document.summary}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={12} aria-hidden="true" />
              {settings.name}
            </span>
            <span>Last updated {formatDate(document.updated)}</span>
            <span>
              <Link href={canonicalPath} className="underline decoration-white/30 underline-offset-4">
                Permanent link
              </Link>
            </span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x max-w-3xl">
          {beforeContent}

          <article className="space-y-5">
            {blocks.map((block, index) => {
              if (block.kind === "heading") {
                return (
                  <h2
                    key={index}
                    className="!mt-10 font-display text-xl uppercase tracking-wide text-forest sm:text-2xl"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.kind === "bullets") {
                return (
                  <ul key={index} className="space-y-2.5 border-l border-olive/30 pl-5">
                    {block.items.map((item) => (
                      <li key={item} className="text-[15px] leading-[1.8] text-forest/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return block.items.map((item, itemIndex) => (
                <p key={`${index}-${itemIndex}`} className="text-[15px] leading-[1.85] text-forest/80">
                  {item}
                </p>
              ));
            })}
          </article>

          <div className="mt-12 border-t border-forest/12 pt-6">
            <p className="text-[12px] leading-relaxed text-steel/80">
              This document is part of the academy&apos;s published policies. It is reviewed when the
              academy&apos;s processing, systems or legal obligations change; the date above is the
              version currently in force.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em] text-olive">
              <Link href="/policies" className="inline-flex items-center gap-2 hover:text-forest">
                All policies
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
              <Link href="/privacy" className="hover:text-forest">
                Privacy notice
              </Link>
              <Link href="/grievance" className="hover:text-forest">
                Grievance redressal
              </Link>
              <Link href="/terms" className="hover:text-forest">
                Terms of use
              </Link>
              <Link href="/policies/cookie-notice" className="hover:text-forest">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
