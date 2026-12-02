import assert from "node:assert/strict";
import test from "node:test";
import { renderArticleHtml, sanitizeArticleHtml, stripArticleMarkup } from "../lib/content/rich-article";
import { readingMinutes } from "../lib/content/presentation";

test("renders plain text paragraphs separated by blank lines and preserves single line breaks", () => {
  const input = "First paragraph line one.\nLine two of first paragraph.\n\nSecond paragraph.";
  const html = renderArticleHtml(input);
  assert.equal(
    html,
    "<p>First paragraph line one.<br />Line two of first paragraph.</p>\n<p>Second paragraph.</p>",
  );
});

test("renders Markdown headings, lists, blockquotes, links, and tables", () => {
  const input = [
    "## What Is a Defence Academy?",
    "Intro with **bold** and *italic* plus [Calculator](/eligibility-calculator).",
    "> Always verify against the latest official notification.",
    "- Written exam prep",
    "- Physical training",
    "",
    "| Exam | Age |",
    "| --- | --- |",
    "| NDA | 16.5 - 19.5 |",
  ].join("\n");

  const html = renderArticleHtml(input);
  assert.match(html, /<h2>What Is a Defence Academy\?<\/h2>/);
  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /<a href="\/eligibility-calculator">Calculator<\/a>/);
  assert.match(html, /<blockquote><p>Always verify against the latest official notification\.<\/p><\/blockquote>/);
  assert.match(html, /<ul><li>Written exam prep<\/li><li>Physical training<\/li><\/ul>/);
  assert.match(html, /<div class="article-table-wrap"><table><thead><tr><th scope="col">Exam<\/th>/);
  assert.match(html, /<td>16\.5 - 19\.5<\/td>/);
});

test("renders authored HTML cleanly and wraps tables for responsive scroll", () => {
  const input = `
    <h1>Guide Heading</h1>
    <p>Paragraph with <a href="https://upsc.gov.in">UPSC</a>.</p>
    <table>

      <thead><tr><th>Stage</th></tr></thead>

      <tbody><tr><td>SSB Interview</td></tr></tbody>
    </table>
  `;

  const html = renderArticleHtml(input);
  assert.match(html, /<h2>Guide Heading<\/h2>/);
  assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /<div class="article-table-wrap"><table>/);
  assert.match(html, /<td>SSB Interview<\/td>/);
});

test("sanitizeArticleHtml strips scripts, event handlers, and unsafe URLs", () => {
  const dirty = `
    <h2>Safe Heading</h2>
    <script>alert("xss")</script >
    <scr<!-- -->ipt>alert("comment-bypass")</scr<!-- -->ipt>
    <p onclick="alert(1)">Hello <img src="javascript:alert(1)" onerror="alert(2)" /> <img src="//evil.example/x.png" /> world</p>
    <a href="javascript:alert(3)">Bad link</a>
    <iframe src="https://evil.example"></iframe>
  `;

  const clean = sanitizeArticleHtml(dirty);
  assert.equal(clean.includes("<script"), false);
  assert.equal(clean.includes("comment-bypass"), false);
  assert.equal(clean.includes("evil.example"), false);
  assert.equal(clean.includes("onclick"), false);
  assert.equal(clean.includes("onerror"), false);
  assert.equal(clean.includes("javascript:"), false);
  assert.equal(clean.includes("<iframe"), false);
  assert.match(clean, /<h2>Safe Heading<\/h2>/);
  assert.match(clean, /<p>Hello\s+world<\/p>/);
});

test("stripArticleMarkup excludes HTML tags from readingMinutes", () => {
  const html = "<h2>Heading</h2><p>" + "word ".repeat(200) + "</p>";
  assert.equal(stripArticleMarkup("<h2>Hello</h2> <p>World</p>"), "Hello World");
  assert.equal(readingMinutes(html), 1);
});
