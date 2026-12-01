import { stripArticleMarkup } from "@/lib/content/rich-article";

/** Formatting helpers shared by the blog and news pages. */

export function formatDate(value: string): string {
  if (!value) return "Unpublished date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Splits an authored body into paragraphs on blank lines. */
export function paragraphs(body: string): string[] {
  return body
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function readingMinutes(body: string): number {
  const words = stripArticleMarkup(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Newest first, with an explicit order as the tie-breaker. */
export function byNewest<T extends { date?: string; order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const dateA = a.date ? Date.parse(a.date) : 0;
    const dateB = b.date ? Date.parse(b.date) : 0;
    if (dateB !== dateA) return dateB - dateA;
    return (a.order ?? 0) - (b.order ?? 0);
  });
}
