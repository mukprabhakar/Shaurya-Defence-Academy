/**
 * Shared CSV escaping, UTF-8 BOM serialization, and IST date formatting
 * used across Admin dashboards and export endpoints.
 */

/** Escapes a single CSV cell and neutralises Excel/Sheets formula injection. */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  text = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** Builds an Excel-compatible UTF-8 CSV (with BOM) from headers and rows. */
export function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [
    headers.map(csvCell).join(","),
    ...rows.map((row) => row.map(csvCell).join(",")),
  ];
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

/** Deterministic IST date formatting so SSR and client hydration never diverge. */
export function formatAdminDateIST(value: Date | string | null | undefined): string {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Masks Aadhaar digits down to the last 4 characters for admin views and exports. */
export function maskAadhaar(value: unknown): string {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return "";
  const compact = raw.replace(/\s+/g, "");
  if (compact.length <= 4) return "••••";
  return `${"X".repeat(Math.max(0, compact.length - 4))}${compact.slice(-4)}`;
}
