/**
 * Safe rich-text parser and HTML sanitizer for blog articles.
 *
 * Authors may write plain text, Markdown, or HTML (including tables, callouts,
 * headings, lists, links, and inline images). All output passes through a strict
 * tag/attribute allowlist sanitizer before rendering.
 */

const BLOCK_HTML_RE =
  /^<(?:h[1-6]|p|ul|ol|blockquote|table|div|section|article|figure|hr|pre)\b/i;

const ANY_BLOCK_HTML_RE =
  /<(?:h[1-6]|p|ul|ol|blockquote|table|div|section|article|figure|hr|pre)\b/i;

const DANGEROUS_CONTAINER_RE =
  /<(script|style|noscript|iframe|object|embed|svg|math|form|textarea|select|button)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;

const SELF_CLOSING_DANGEROUS_RE =
  /<(?:script|style|iframe|object|embed|svg|math|form|input|meta|link|base)\b[^>]*\/?>/gi;

const ALLOWED_TAGS = new Set([
  "h2",
  "h3",
  "h4",
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "mark",
  "small",
  "sub",
  "sup",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "caption",
  "code",
  "pre",
  "figure",
  "figcaption",
  "div",
  "span",
]);

const VOID_TAGS = new Set(["br", "hr", "img"]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function decodeBasicEntities(value: string): string {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .trim();
}

function isSafeHref(raw: string): boolean {
  const value = decodeBasicEntities(raw).replace(/[\u0000-\u0020]+/g, "");
  if (!value) return false;
  if (value.startsWith("/") || value.startsWith("#")) {
    return !value.startsWith("//") && !value.startsWith("/\\");
  }
  return /^(?:https?:|mailto:|tel:)/i.test(value);
}

function isSafeImageSrc(raw: string): boolean {
  const value = decodeBasicEntities(raw).replace(/[\u0000-\u0020]+/g, "");
  if (!value) return false;
  if (value.startsWith("/")) return !value.startsWith("//") && !value.startsWith("/\\");
  return /^https?:\/\//i.test(value);
}

function parseAttributes(rawAttrs: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRe =
    /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(rawAttrs)) !== null) {
    const name = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? "";
    attrs[name] = val;
  }
  return attrs;
}

function sanitizeTagAttributes(tag: string, rawAttrs: string): string {
  const attrs = parseAttributes(rawAttrs);

  if (tag === "a") {
    const href = attrs.href ?? "";
    if (!isSafeHref(href)) return "";
    const parts = [`href="${escapeAttr(decodeBasicEntities(href))}"`];
    if (attrs.title) parts.push(`title="${escapeAttr(decodeBasicEntities(attrs.title))}"`);
    if (/^https?:\/\//i.test(decodeBasicEntities(href))) {
      parts.push('target="_blank"', 'rel="noopener noreferrer"');
    }
    return ` ${parts.join(" ")}`;
  }

  if (tag === "img") {
    const src = attrs.src ?? "";
    if (!isSafeImageSrc(src)) return "";
    const parts = [
      `src="${escapeAttr(decodeBasicEntities(src))}"`,
      `alt="${escapeAttr(decodeBasicEntities(attrs.alt ?? ""))}"`,
      'loading="lazy"',
    ];
    if (attrs.title) parts.push(`title="${escapeAttr(decodeBasicEntities(attrs.title))}"`);
    if (attrs.width && /^\d{1,4}$/.test(attrs.width)) parts.push(`width="${attrs.width}"`);
    if (attrs.height && /^\d{1,4}$/.test(attrs.height)) parts.push(`height="${attrs.height}"`);
    return ` ${parts.join(" ")}`;
  }

  if (tag === "th" || tag === "td") {
    const parts: string[] = [];
    if (attrs.colspan && /^\d{1,2}$/.test(attrs.colspan)) parts.push(`colspan="${attrs.colspan}"`);
    if (attrs.rowspan && /^\d{1,2}$/.test(attrs.rowspan)) parts.push(`rowspan="${attrs.rowspan}"`);
    if (tag === "th" && (attrs.scope === "col" || attrs.scope === "row")) {
      parts.push(`scope="${attrs.scope}"`);
    }
    return parts.length ? ` ${parts.join(" ")}` : "";
  }

  if (tag === "div" && attrs.class === "article-table-wrap") {
    return ' class="article-table-wrap"';
  }

  return "";
}

/** Sanitizes HTML against a strict allowlist of article tags and safe attributes. */
export function sanitizeArticleHtml(html: string): string {
  let cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(DANGEROUS_CONTAINER_RE, "")
    .replace(SELF_CLOSING_DANGEROUS_RE, "");

  cleaned = cleaned.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (full, rawTag, rawAttrs) => {
    const isClosing = full.startsWith("</");
    let tag = String(rawTag).toLowerCase();

    // Keep a single semantic H1 in the page hero; promote/demote H1/H5/H6 safely.
    if (tag === "h1") tag = "h2";
    if (tag === "h5" || tag === "h6") tag = "h4";

    if (!ALLOWED_TAGS.has(tag)) return "";

    if (isClosing) {
      return VOID_TAGS.has(tag) ? "" : `</${tag}>`;
    }

    const safeAttrs = sanitizeTagAttributes(tag, String(rawAttrs ?? ""));
    if (tag === "img" && !safeAttrs) return "";

    if (VOID_TAGS.has(tag)) {
      return `<${tag}${safeAttrs} />`;
    }
    return `<${tag}${safeAttrs}>`;
  });

  // Wrap bare <table> blocks for responsive horizontal scrolling on narrow screens.
  cleaned = cleaned.replace(
    /(<div class="article-table-wrap">\s*)?(<table\b[^>]*>[\s\S]*?<\/table>)(\s*<\/div>)?/gi,
    (_m, openWrap, tableHtml, closeWrap) => {
      if (openWrap && closeWrap) return `${openWrap}${tableHtml}${closeWrap}`;
      return `<div class="article-table-wrap">${tableHtml}</div>`;
    },
  );

  return cleaned.trim();
}

function renderInlineMarkdown(text: string): string {
  // Temporarily protect existing safe inline HTML tags so authors can mix HTML & Markdown.
  const tokens: string[] = [];
  const placeholder = (index: number) => `\u0000TAG${index}\u0000`;

  const cleanText = text.replace(/\u0000/g, "");
  const withPlaceholders = cleanText.replace(
    /<\/?(?:strong|b|em|i|u|s|mark|small|sub|sup|code|br|a|img|span)\b[^>]*>/gi,
    (match) => {
      const idx = tokens.length;
      tokens.push(match);
      return placeholder(idx);
    },
  );

  let escaped = escapeHtml(withPlaceholders);

  // Inline images ![alt](url)
  escaped = escaped.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, alt, url) => {
    if (!isSafeImageSrc(url)) return "";
    return `<img src="${escapeAttr(url)}" alt="${escapeAttr(alt)}" loading="lazy" />`;
  });

  // Links [label](url)
  escaped = escaped.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
    if (!isSafeHref(url)) return label;
    const isExternal = /^https?:\/\//i.test(url);
    const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeAttr(url)}"${extra}>${label}</a>`;
  });

  // Inline code `code`
  escaped = escaped.replace(/`([^`]+)`/g, (_m, code) => `<code>${code}</code>`);

  // Bold **text** or __text__
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  escaped = escaped.replace(/__([^_]+)__/g, "<strong>$1</strong>");

  // Italic *text* or _text_
  escaped = escaped.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
  escaped = escaped.replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");

  // Restore preserved inline HTML tags
  return escaped.replace(/\u0000TAG(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)] ?? "");
}

function isMarkdownTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = trimmed
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isBlockStarter(line: string, nextLine?: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;
  if (/^#{1,6}\s+/.test(trimmed)) return true;
  if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) return true;
  if (/^>\s?/.test(trimmed)) return true;
  if (/^[-*+]\s+/.test(trimmed)) return true;
  if (/^\d+\.\s+/.test(trimmed)) return true;
  if (/^```/.test(trimmed)) return true;
  if (BLOCK_HTML_RE.test(trimmed)) return true;
  if (trimmed.includes("|") && nextLine && isMarkdownTableSeparator(nextLine)) return true;
  return false;
}

function markdownAndTextToHtml(body: string): string {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Raw HTML block passthrough (will be sanitized before rendering)
    if (BLOCK_HTML_RE.test(trimmed)) {
      const htmlLines: string[] = [];
      while (i < lines.length && lines[i].trim() !== "") {
        htmlLines.push(lines[i]);
        i += 1;
      }
      out.push(htmlLines.join("\n"));
      continue;
    }

    // Headings (#, ##, ###, ####)
    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = Math.min(Math.max(headingMatch[1].length, 2), 4);
      out.push(`<h${level}>${renderInlineMarkdown(headingMatch[2].trim())}</h${level}>`);
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) {
      out.push("<hr />");
      i += 1;
      continue;
    }

    // Markdown table
    if (trimmed.includes("|") && i + 1 < lines.length && isMarkdownTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(trimmed);
      i += 2; // Skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      const headHtml = headers
        .map((h) => `<th scope="col">${renderInlineMarkdown(h)}</th>`)
        .join("");
      const bodyHtml = rows
        .map((row) => {
          const cells = headers
            .map((_, colIdx) => `<td>${renderInlineMarkdown(row[colIdx] ?? "")}</td>`)
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");
      out.push(
        `<div class="article-table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`,
      );
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      const quoteHtml = quoteLines
        .map((line) => (line ? renderInlineMarkdown(line) : ""))
        .filter(Boolean)
        .join("<br />");
      out.push(`<blockquote><p>${quoteHtml}</p></blockquote>`);
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i += 1;
      }
      out.push(`<ul>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      out.push(`<ol>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join("")}</ol>`);
      continue;
    }

    // Paragraph (preserves single Enter line breaks via <br /> so lines don't smash together)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur) break;
      if (paraLines.length > 0 && isBlockStarter(cur, lines[i + 1])) break;
      paraLines.push(renderInlineMarkdown(cur));
      i += 1;
    }
    if (paraLines.length > 0) {
      out.push(`<p>${paraLines.join("<br />")}</p>`);
    }
  }

  return out.join("\n");
}

const CONTAINER_HTML_RE =
  /^<(h[1-6]|p|table|ul|ol|div|blockquote|figure|section|article|pre)\b[^>]*>/i;

/**
 * Splits mixed HTML/Markdown content at top level without breaking inside
 * multi-line HTML containers (such as <table> or <ul> with blank lines).
 */
function renderMixedBody(normalized: string): string {
  const lines = normalized.split("\n");
  const chunks: Array<{ isHtml: boolean; text: string }> = [];
  let buf: string[] = [];
  let htmlTag: string | null = null;
  let depth = 0;

  const flush = (isHtml: boolean) => {
    const joined = buf.join("\n").trim();
    if (joined) chunks.push({ isHtml, text: joined });
    buf = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (htmlTag) {
      buf.push(line);
      const opens = (trimmed.match(new RegExp(`<${htmlTag}\\b`, "gi")) ?? []).length;
      const closes = (trimmed.match(new RegExp(`</${htmlTag}>`, "gi")) ?? []).length;
      depth += opens - closes;
      if (depth <= 0) {
        flush(true);
        htmlTag = null;
        depth = 0;
      }
      continue;
    }

    const containerMatch = CONTAINER_HTML_RE.exec(trimmed);
    if (containerMatch) {
      flush(false);
      const tag = containerMatch[1].toLowerCase();
      const opens = (trimmed.match(new RegExp(`<${tag}\\b`, "gi")) ?? []).length;
      const closes = (trimmed.match(new RegExp(`</${tag}>`, "gi")) ?? []).length;
      buf.push(line);
      if (opens > closes) {
        htmlTag = tag;
        depth = opens - closes;
      } else {
        flush(true);
      }
      continue;
    }

    if (BLOCK_HTML_RE.test(trimmed)) {
      flush(false);
      chunks.push({ isHtml: true, text: line });
      continue;
    }

    buf.push(line);
  }

  flush(Boolean(htmlTag));

  return chunks
    .map((chunk) => (chunk.isHtml ? chunk.text : markdownAndTextToHtml(chunk.text)))
    .join("\n");
}

/**
 * Converts an authored blog body (plain text, Markdown, or HTML) into
 * sanitized semantic HTML ready for rendering.
 */
export function renderArticleHtml(body: string): string {
  if (!body || !body.trim()) return "";
  const normalized = body.replace(/\r\n/g, "\n").trim();

  if (ANY_BLOCK_HTML_RE.test(normalized)) {
    return sanitizeArticleHtml(renderMixedBody(normalized));
  }

  return sanitizeArticleHtml(markdownAndTextToHtml(normalized));
}

/** Strips HTML tags and Markdown tokens for accurate word counts & reading time. */
export function stripArticleMarkup(body: string): string {
  if (!body) return "";
  return body
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
