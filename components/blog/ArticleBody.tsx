import { renderArticleHtml } from "@/lib/content/rich-article";

/**
 * Renders an authored blog body (plain text, Markdown, or sanitized HTML)
 * with consistent academy editorial typography.
 */
export function ArticleBody({
  body,
  className = "",
}: {
  body: string;
  className?: string;
}) {
  const html = renderArticleHtml(body);
  if (!html) return null;

  return (
    <article
      className={`article-prose ${className}`.trim()}
      // Output is produced and sanitized exclusively by renderArticleHtml().
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
