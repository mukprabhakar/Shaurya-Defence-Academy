"use client";

import { useMemo, useRef, useState } from "react";
import {
  Bold,
  Columns2,
  Eye,
  FileText,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Pilcrow,
  Quote,
  Sparkles,
  Table2,
  Upload,
} from "lucide-react";
import { renderArticleHtml, stripArticleMarkup } from "@/lib/content/rich-article";

type EditorMode = "write" | "split" | "preview";
type InlinePanel = "link" | "image" | null;

const STARTER_TEMPLATE = `<p>Write a clear two-sentence introduction explaining who this guide is for and what decision or exam it helps them with.</p>

<h2>Key overview at a glance</h2>
<p>Summarise the core requirements before going into detail.</p>

<table>
  <thead>
    <tr>
      <th>Entry / Exam</th>
      <th>Age Window</th>
      <th>Qualification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>NDA &amp; NA</td>
      <td>16.5 to 19.5 years</td>
      <td>10+2 (PCM required for Air Force &amp; Navy)</td>
    </tr>
    <tr>
      <td>CDS</td>
      <td>19 to 25 years (varies by academy)</td>
      <td>Graduate in any discipline (Engineering for INA)</td>
    </tr>
  </tbody>
</table>

<h2>Selection stages and preparation</h2>
<ul>
  <li><strong>Written examination:</strong> Build accuracy and speed across core syllabus subjects.</li>
  <li><strong>Physical standards:</strong> Train endurance running, pull-ups, and jump technique together.</li>
  <li><strong>SSB interview:</strong> Practise clear expression, group tasks, and honest self-reflection.</li>
</ul>

<blockquote>
  <p>Eligibility, dates, and vacancies change every cycle. Always verify against the latest official notification issued by UPSC, the Indian Army, Navy, or Air Force before applying.</p>
</blockquote>`;

const NOTICE_TEMPLATE = `<p>State the key announcement clearly in one or two sentences — what the notice applies to, who should act, and the effective date.</p>

<h2>Key dates and schedule</h2>
<table>
  <thead>
    <tr>
      <th>Milestone</th>
      <th>Date / Window</th>
      <th>Remarks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Application / Reporting Opens</td>
      <td>DD Month YYYY</td>
      <td>At academy office / online portal</td>
    </tr>
    <tr>
      <td>Last Date</td>
      <td>DD Month YYYY</td>
      <td>Late entries will not be accepted</td>
    </tr>
  </tbody>
</table>

<h2>Instructions &amp; documents required</h2>
<ul>
  <li><strong>Identity &amp; age proof:</strong> Original Aadhaar card and Class 10 marksheet.</li>
  <li><strong>Academic records:</strong> Marksheets and certificates required for the target entry.</li>
  <li><strong>Verification:</strong> Carry two passport-size photographs and parent/guardian contact details.</li>
</ul>

<blockquote>
  <p>Issued by the academy office. Eligibility, physical standards, and selection stages remain governed by the latest official notification from the recruiting authority.</p>
</blockquote>`;

export function RichArticleEditor({
  id,
  name,
  defaultValue,
  placeholder,
  describedBy,
  templateKind = "blog",
}: {
  id: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  describedBy?: string;
  templateKind?: "blog" | "notice";
}) {
  const [value, setValue] = useState(defaultValue);
  const [mode, setMode] = useState<EditorMode>("write");
  const [panel, setPanel] = useState<InlinePanel>(null);
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("https://");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [templateNotice, setTemplateNotice] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inlineImageFileRef = useRef<HTMLInputElement>(null);

  const previewHtml = useMemo(() => renderArticleHtml(value), [value]);
  const stats = useMemo(() => {
    const words = stripArticleMarkup(value).split(/\s+/).filter(Boolean).length;
    return {
      words,
      minutes: Math.max(1, Math.round(words / 200)),
    };
  }, [value]);

  const insertSnippet = (before: string, after = "", fallback = "") => {
    const el = textareaRef.current;
    if (!el) {
      setValue((prev) => `${prev}${prev ? "\n\n" : ""}${before}${fallback}${after}`);
      return;
    }

    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end);
    const middle = selected || fallback;
    const next = `${value.slice(0, start)}${before}${middle}${after}${value.slice(end)}`;
    setValue(next);

    requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + before.length;
      const cursorEnd = cursorStart + middle.length;
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const insertBlock = (block: string) => {
    const el = textareaRef.current;
    if (!el) {
      setValue((prev) => `${prev}${prev.trim() ? "\n\n" : ""}${block}`);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const prefix = start > 0 && !value.slice(0, start).endsWith("\n\n")
      ? value.slice(0, start).endsWith("\n")
        ? "\n"
        : "\n\n"
      : "";
    const suffix = end < value.length && !value.slice(end).startsWith("\n\n") ? "\n\n" : "";
    const next = `${value.slice(0, start)}${prefix}${block}${suffix}${value.slice(end)}`;
    setValue(next);

    requestAnimationFrame(() => {
      el.focus();
      const pos = start + prefix.length + block.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const escapeAttrValue = (val: string) =>
    val.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const escapeTextValue = (val: string) =>
    val.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const handleInsertLink = () => {
    const url = linkUrl.trim();
    if (!url || url === "https://") return;
    if (!/^(?:\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(url)) return;
    const label = linkText.trim() || url;
    insertSnippet(`<a href="${escapeAttrValue(url)}">`, "</a>", escapeTextValue(label));
    setLinkText("");
    setLinkUrl("https://");
    setPanel(null);
  };

  const handleInlineImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploadError("");
    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.url) {
        setUploadError(data.error ?? "Upload failed.");
        return;
      }
      setImageUrl(data.url);
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleInsertImage = () => {
    const src = imageUrl.trim();
    if (!src) return;
    if (!/^(?:\/(?!\/)|https?:\/\/)/i.test(src)) {
      setUploadError("Image URL must start with / or https://");
      return;
    }
    const alt = escapeAttrValue(imageAlt.trim() || "Academy training visual");
    const caption = escapeTextValue(imageCaption.trim());
    const safeSrc = escapeAttrValue(src);
    const block = caption
      ? `<figure>\n  <img src="${safeSrc}" alt="${alt}" />\n  <figcaption>${caption}</figcaption>\n</figure>`
      : `<img src="${safeSrc}" alt="${alt}" />`;
    insertBlock(block);
    setImageUrl("");
    setImageAlt("");
    setImageCaption("");
    setUploadError("");
    setPanel(null);
  };

  const starterTemplate = templateKind === "notice" ? NOTICE_TEMPLATE : STARTER_TEMPLATE;

  const handleInsertTemplate = () => {
    if (!value.trim()) {
      setValue(starterTemplate);
      setTemplateNotice(false);
      return;
    }
    if (!templateNotice) {
      setTemplateNotice(true);
      return;
    }
    insertBlock(starterTemplate);
    setTemplateNotice(false);
  };

  const toolbarBtnClass =
    "inline-flex h-8 items-center gap-1 rounded-md border border-transparent px-2 text-[11.5px] font-medium text-ink/75 transition hover:border-ink/12 hover:bg-white hover:text-ink";

  return (
    <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
      {/* Top mode switcher + stats */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper px-3 py-2">
        <div className="flex items-center gap-1 rounded-lg border border-ink/10 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setMode("write")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition ${
              mode === "write" ? "bg-forest text-white" : "text-ink/65 hover:text-ink"
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Write / HTML
          </button>
          <button
            type="button"
            onClick={() => setMode("split")}
            className={`hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition lg:inline-flex ${
              mode === "split" ? "bg-forest text-white" : "text-ink/65 hover:text-ink"
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
            Split view
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition ${
              mode === "preview" ? "bg-forest text-white" : "text-ink/65 hover:text-ink"
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Live preview
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
          <span>{stats.words} words</span>
          <span>{stats.minutes} min read</span>
        </div>
      </div>

      {/* Formatting toolbar (visible in write & split modes) */}
      {mode !== "preview" ? (
        <div className="border-b border-ink/10 bg-paper/60 px-2.5 py-2">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              title="Section heading (H2)"
              onClick={() => insertSnippet("<h2>", "</h2>", "Section Heading")}
              className={toolbarBtnClass}
            >
              <Heading2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>H2</span>
            </button>
            <button
              type="button"
              title="Subheading (H3)"
              onClick={() => insertSnippet("<h3>", "</h3>", "Subheading")}
              className={toolbarBtnClass}
            >
              <Heading3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>H3</span>
            </button>
            <button
              type="button"
              title="Paragraph"
              onClick={() => insertSnippet("<p>", "</p>", "Write paragraph text here.")}
              className={toolbarBtnClass}
            >
              <Pilcrow className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Paragraph</span>
            </button>

            <span className="mx-1 h-4 w-px bg-ink/12" aria-hidden="true" />

            <button
              type="button"
              title="Bold"
              onClick={() => insertSnippet("<strong>", "</strong>", "important text")}
              className={toolbarBtnClass}
            >
              <Bold className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Italic"
              onClick={() => insertSnippet("<em>", "</em>", "emphasis")}
              className={toolbarBtnClass}
            >
              <Italic className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <span className="mx-1 h-4 w-px bg-ink/12" aria-hidden="true" />

            <button
              type="button"
              title="Bullet list"
              onClick={() =>
                insertBlock("<ul>\n  <li>First point</li>\n  <li>Second point</li>\n</ul>")
              }
              className={toolbarBtnClass}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Bullets</span>
            </button>
            <button
              type="button"
              title="Numbered list"
              onClick={() =>
                insertBlock("<ol>\n  <li>Step one</li>\n  <li>Step two</li>\n</ol>")
              }
              className={toolbarBtnClass}
            >
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Numbered</span>
            </button>
            <button
              type="button"
              title="Callout / quote box"
              onClick={() =>
                insertBlock(
                  "<blockquote>\n  <p>Key takeaway or official verification note.</p>\n</blockquote>",
                )
              }
              className={toolbarBtnClass}
            >
              <Quote className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Callout</span>
            </button>

            <span className="mx-1 h-4 w-px bg-ink/12" aria-hidden="true" />

            <button
              type="button"
              title="Insert link"
              onClick={() => setPanel(panel === "link" ? null : "link")}
              className={`${toolbarBtnClass} ${panel === "link" ? "border-olive/30 bg-white text-olive" : ""}`}
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Link</span>
            </button>
            <button
              type="button"
              title="Insert image"
              onClick={() => setPanel(panel === "image" ? null : "image")}
              className={`${toolbarBtnClass} ${panel === "image" ? "border-olive/30 bg-white text-olive" : ""}`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Image</span>
            </button>
            <button
              type="button"
              title="Insert comparison table"
              onClick={() =>
                insertBlock(
                  `<table>\n  <thead>\n    <tr>\n      <th>Criterion</th>\n      <th>Requirement</th>\n      <th>Notes</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Age Limit</td>\n      <td>16.5 – 19.5 years</td>\n      <td>Verify in official notification</td>\n    </tr>\n  </tbody>\n</table>`,
                )
              }
              className={toolbarBtnClass}
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Table</span>
            </button>
            <button
              type="button"
              title="Horizontal divider"
              onClick={() => insertBlock("<hr />")}
              className={toolbarBtnClass}
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleInsertTemplate}
              className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md border border-olive/30 bg-olive/10 px-2.5 text-[11.5px] font-semibold text-olive transition hover:bg-olive hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {templateNotice ? "Click again to append template" : "Starter template"}
            </button>
          </div>

          {/* Inline Link Builder */}
          {panel === "link" ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-ink/12 bg-white p-2.5">
              <input
                type="text"
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
                placeholder="Link text (e.g. Check NDA eligibility)"
                className="h-8 min-w-[180px] flex-1 rounded border border-ink/15 px-2.5 text-[12.5px] outline-none focus:border-olive"
              />
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="/eligibility-calculator or https://..."
                className="h-8 min-w-[200px] flex-1 rounded border border-ink/15 px-2.5 text-[12.5px] outline-none focus:border-olive"
              />
              <button
                type="button"
                onClick={handleInsertLink}
                className="h-8 rounded bg-olive px-3 text-[12px] font-semibold text-white transition hover:bg-forest"
              >
                Insert link
              </button>
              <button
                type="button"
                onClick={() => setPanel(null)}
                className="h-8 rounded border border-ink/15 px-2.5 text-[12px] text-ink/60 hover:text-ink"
              >
                Cancel
              </button>
            </div>
          ) : null}

          {/* Inline Image Builder */}
          {panel === "image" ? (
            <div className="mt-2 space-y-2 rounded-lg border border-ink/12 bg-white p-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    if (uploadError) setUploadError("");
                  }}
                  placeholder="Image URL (/images/... or upload)"
                  className="h-8 min-w-[200px] flex-1 rounded border border-ink/15 px-2.5 text-[12.5px] outline-none focus:border-olive"
                />
                <input
                  ref={inlineImageFileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  onChange={handleInlineImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => inlineImageFileRef.current?.click()}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-olive/35 bg-olive/10 px-3 text-[12px] font-semibold text-olive transition hover:bg-olive hover:text-white disabled:opacity-60"
                >
                  {uploadingImage ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      Uploading…
                    </>
                  ) : (
                    <>
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      Upload
                    </>
                  )}
                </button>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Alt description"
                  className="h-8 min-w-[140px] flex-1 rounded border border-ink/15 px-2.5 text-[12.5px] outline-none focus:border-olive"
                />
                <input
                  type="text"
                  value={imageCaption}
                  onChange={(e) => setImageCaption(e.target.value)}
                  placeholder="Caption (optional)"
                  className="h-8 min-w-[140px] flex-1 rounded border border-ink/15 px-2.5 text-[12.5px] outline-none focus:border-olive"
                />
                <button
                  type="button"
                  onClick={handleInsertImage}
                  className="h-8 rounded bg-olive px-3 text-[12px] font-semibold text-white transition hover:bg-forest"
                >
                  Insert image
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPanel(null);
                    setUploadError("");
                  }}
                  className="h-8 rounded border border-ink/15 px-2.5 text-[12px] text-ink/60 hover:text-ink"
                >
                  Cancel
                </button>
              </div>
              {uploadError ? (
                <p className="text-[11.5px] font-medium text-red-700" role="alert">
                  {uploadError}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Editor & Live Preview surface */}
      <div className={mode === "split" ? "grid lg:grid-cols-2 lg:divide-x lg:divide-ink/10" : ""}>
        <div className={mode === "preview" ? "hidden" : "block"}>
          <textarea
            ref={textareaRef}
            id={id}
            name={name}
            rows={20}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (templateNotice) setTemplateNotice(false);
            }}
            placeholder={
              placeholder ??
              "Write your article using the toolbar buttons above, paste clean HTML (<h2>, <p>, <ul>, <table>, <blockquote>), or write Markdown (## Heading, **bold**, - bullet, > quote)."
            }
            aria-describedby={describedBy}
            spellCheck
            className="min-h-[460px] w-full resize-y bg-white p-4 font-mono text-[12.5px] leading-relaxed text-ink outline-none placeholder:font-sans placeholder:text-ink/35"
          />
        </div>

        {mode === "split" || mode === "preview" ? (
          <div className="min-h-[460px] max-h-[680px] overflow-y-auto bg-paper p-6 sm:p-8">
            <p className="mb-4 border-b border-forest/10 pb-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-olive">
              Public article preview
            </p>
            {previewHtml ? (
              <div
                className="article-prose"
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            ) : (
              <p className="text-[13.5px] text-ink/40">
                Start typing or click &ldquo;Starter template&rdquo; to preview how your blog post
                will look on the website.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {/* Bottom guidance strip */}
      <div className="border-t border-ink/10 bg-paper/70 px-3.5 py-2 text-[11px] text-ink/55">
        Supports <strong>HTML</strong> (<code>&lt;h2&gt;</code>, <code>&lt;p&gt;</code>,{" "}
        <code>&lt;ul&gt;</code>, <code>&lt;table&gt;</code>, <code>&lt;blockquote&gt;</code>) and{" "}
        <strong>Markdown</strong> (<code>## Heading</code>, <code>**bold**</code>,{" "}
        <code>- list</code>, <code>&gt; quote</code>). Unsafe scripts are stripped automatically.
      </div>
    </div>
  );
}
