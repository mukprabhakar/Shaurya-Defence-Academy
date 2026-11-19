/**
 * Small helpers shared by metadata and structured data.
 */

import { site } from "@/lib/site";

export const SITE_NAME = site.name;

/**
 * Serialises JSON-LD for a `<script>` block.
 *
 * `<`, `>`, `&` and the line separators are escaped so editor-authored content
 * containing `</script>` can never break out of the tag.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
