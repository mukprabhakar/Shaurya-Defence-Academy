import type { CollectionConfig } from "./collections";
import { toCsv } from "./csv";

export type ContentStatusFilter = "ALL" | "PUBLISHED" | "DRAFT";
export type ContentSortOrder = "order" | "title" | "newest";

export type ContentFilterParams = {
  q?: string;
  status?: ContentStatusFilter;
  meta?: string;
  sort?: ContentSortOrder;
};

export function normalizeContentFilter(
  raw: Record<string, string | undefined>,
): Required<ContentFilterParams> {
  const statusRaw = (raw.status ?? "ALL").toUpperCase();
  const status: ContentStatusFilter =
    statusRaw === "PUBLISHED" || statusRaw === "DRAFT" ? statusRaw : "ALL";

  const sortRaw = (raw.sort ?? "order").toLowerCase();
  const sort: ContentSortOrder =
    sortRaw === "title" || sortRaw === "newest" ? sortRaw : "order";

  return {
    q: (raw.q ?? "").trim().slice(0, 160),
    status,
    meta: (raw.meta ?? "").trim().slice(0, 120),
    sort,
  };
}

function asSearchString(value: unknown): string {
  if (Array.isArray(value)) return value.join(" ");
  if (typeof value === "string" || typeof value === "number") return String(value);
  return "";
}

/** First categorical meta field usable as a dropdown filter (e.g. category, department, group). */
export function primaryFilterMetaField(config: CollectionConfig): string | null {
  for (const field of config.metaFields) {
    if (field !== "year" && field !== "date" && field !== "updated") {
      return field;
    }
  }
  return config.metaFields[0] ?? null;
}

export function collectionHasDateField(config: CollectionConfig): boolean {
  return config.fields.some((f) => f.name === "date" || f.name === "updated");
}

function rowDateMs(row: Record<string, unknown>): number {
  const raw = row.date ?? row.updated ?? "";
  if (typeof raw !== "string" || !raw.trim()) return 0;
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function filterCollectionRows(
  rows: Array<Record<string, unknown>>,
  config: CollectionConfig,
  params: ContentFilterParams,
): Array<Record<string, unknown>> {
  const f = normalizeContentFilter(params as Record<string, string | undefined>);
  const qLower = f.q.toLowerCase();
  const metaKey = primaryFilterMetaField(config);

  const filtered = rows.filter((row) => {
    const isPublished = row.active !== false;
    if (f.status === "PUBLISHED" && !isPublished) return false;
    if (f.status === "DRAFT" && isPublished) return false;

    if (f.meta && metaKey) {
      const val = String(row[metaKey] ?? "").trim();
      if (val !== f.meta) return false;
    }

    if (qLower) {
      const searchParts = [
        asSearchString(row.id),
        asSearchString(row[config.titleField]),
        ...config.metaFields.map((m) => asSearchString(row[m])),
        asSearchString(row.slug),
        asSearchString(row.name),
        asSearchString(row.role),
        asSearchString(row.position),
        asSearchString(row.summary),
        asSearchString(row.excerpt),
        asSearchString(row.focus),
        asSearchString(row.author),
        asSearchString(row.email),
        asSearchString(row.phone),
      ];
      if (!searchParts.join(" ").toLowerCase().includes(qLower)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (f.sort === "title") {
      return String(a[config.titleField] ?? "").localeCompare(
        String(b[config.titleField] ?? ""),
        "en-IN",
        { sensitivity: "base" },
      );
    }
    if (f.sort === "newest") {
      const diff = rowDateMs(b) - rowDateMs(a);
      if (diff !== 0) return diff;
    }
    return Number(a.order ?? 0) - Number(b.order ?? 0);
  });
}

function serializeCsvField(value: unknown): string {
  if (Array.isArray(value)) {
    return value
      .map((entry) => (typeof entry === "object" && entry !== null ? JSON.stringify(entry) : String(entry)))
      .join(" | ");
  }
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object" && value !== null) return JSON.stringify(value);
  return value === null || value === undefined ? "" : String(value);
}

export function buildCollectionCsv(
  rows: Array<Record<string, unknown>>,
  config: CollectionConfig,
): string {
  const headers = ["ID", ...config.fields.map((f) => f.label)];
  const body = rows.map((row) => [
    String(row.id ?? ""),
    ...config.fields.map((field) => serializeCsvField(row[field.name])),
  ]);
  return toCsv(headers, body);
}

export function buildCollectionJson(
  rows: Array<Record<string, unknown>>,
  config: CollectionConfig,
  filters: ContentFilterParams,
): string {
  return JSON.stringify(
    {
      collection: config.id,
      label: config.label,
      exportedAt: new Date().toISOString(),
      totalExported: rows.length,
      filters: normalizeContentFilter(filters as Record<string, string | undefined>),
      records: rows,
    },
    null,
    2,
  );
}

export function buildContentExportQuery(
  format: "csv" | "json",
  filters: ContentFilterParams,
): string {
  const normalized = normalizeContentFilter(filters as Record<string, string | undefined>);
  const params = new URLSearchParams({ format });
  if (normalized.q) params.set("q", normalized.q);
  if (normalized.status !== "ALL") params.set("status", normalized.status);
  if (normalized.meta) params.set("meta", normalized.meta);
  if (normalized.sort !== "order") params.set("sort", normalized.sort);
  return params.toString();
}
