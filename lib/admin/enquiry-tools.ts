import type { Enquiry, EnquiryStatus } from "@/lib/content/types";

export type EnquiryStatusFilter = "ALL" | EnquiryStatus;
export type EnquirySortOrder = "newest" | "oldest" | "name";

export type EnquiryFilterParams = {
  q?: string;
  status?: EnquiryStatusFilter;
  exam?: string;
  program?: string;
  from?: string;
  to?: string;
  sort?: EnquirySortOrder;
};

export function normalizeEnquiryFilter(raw: Record<string, string | undefined>): Required<EnquiryFilterParams> {
  const statusRaw = (raw.status ?? "ALL").toUpperCase();
  const status: EnquiryStatusFilter =
    statusRaw === "NEW" || statusRaw === "CONTACTED" || statusRaw === "CLOSED" ? statusRaw : "ALL";

  const sortRaw = (raw.sort ?? "newest").toLowerCase();
  const sort: EnquirySortOrder =
    sortRaw === "oldest" || sortRaw === "name" ? sortRaw : "newest";

  const isIsoDate = (val?: string) => Boolean(val && /^\d{4}-\d{2}-\d{2}$/.test(val));

  return {
    q: (raw.q ?? "").trim().slice(0, 160),
    status,
    exam: (raw.exam ?? "").trim().slice(0, 120),
    program: (raw.program ?? "").trim().slice(0, 120),
    from: isIsoDate(raw.from) ? raw.from! : "",
    to: isIsoDate(raw.to) ? raw.to! : "",
    sort,
  };
}

/** Filters and sorts enquiries identically for both the UI and server exports. */
export function filterEnquiries(items: Enquiry[], params: EnquiryFilterParams): Enquiry[] {
  const f = normalizeEnquiryFilter(params as Record<string, string | undefined>);
  const qLower = f.q.toLowerCase();
  const qDigits = f.q.replace(/[^\d]/g, "");

  const fromMs = f.from ? Date.parse(`${f.from}T00:00:00.000+05:30`) : null;
  const toMs = f.to ? Date.parse(`${f.to}T23:59:59.999+05:30`) : null;

  const filtered = items.filter((item) => {
    if (f.status !== "ALL" && item.status !== f.status) return false;
    if (f.exam && item.exam !== f.exam) return false;
    if (f.program && item.program !== f.program) return false;

    if (fromMs !== null || toMs !== null) {
      const createdMs = Date.parse(item.createdAt);
      if (Number.isNaN(createdMs)) return false;
      if (fromMs !== null && createdMs < fromMs) return false;
      if (toMs !== null && createdMs > toMs) return false;
    }

    if (qLower) {
      const haystack = [
        item.studentName,
        item.email,
        item.mobile,
        item.exam,
        item.program,
        item.qualification,
        item.message,
      ]
        .join(" ")
        .toLowerCase();
      const mobileDigits = item.mobile.replace(/[^\d]/g, "");
      const matchesText = haystack.includes(qLower);
      const matchesDigits = qDigits.length >= 3 && mobileDigits.includes(qDigits);
      if (!matchesText && !matchesDigits) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (f.sort === "name") {
      return a.studentName.localeCompare(b.studentName, "en-IN", { sensitivity: "base" });
    }
    const ta = Date.parse(a.createdAt) || 0;
    const tb = Date.parse(b.createdAt) || 0;
    return f.sort === "oldest" ? ta - tb : tb - ta;
  });
}

/** Escapes a single CSV cell and neutralises Excel/Sheets formula injection. */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  text = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  // Prevent CSV formula injection (=cmd, +123, -123, @SUM, leading tab/CR)
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

const CSV_HEADERS = [
  "ID",
  "Submitted At",
  "Status",
  "Student Name",
  "Email",
  "Mobile",
  "Date of Birth",
  "Qualification",
  "Target Examination",
  "Program",
  "Message",
  "Consent Recorded",
  "Consent At",
];

/** Builds an Excel-compatible UTF-8 CSV (with BOM) from filtered enquiries. */
export function buildEnquiriesCsv(items: Enquiry[]): string {
  const rows = [
    CSV_HEADERS.map(csvCell).join(","),
    ...items.map((item) =>
      [
        item.id,
        item.createdAt,
        item.status,
        item.studentName,
        item.email,
        item.mobile,
        item.dob,
        item.qualification,
        item.exam,
        item.program,
        item.message,
        item.consent ? "Yes" : "No",
        item.consentAt ?? "",
      ]
        .map(csvCell)
        .join(","),
    ),
  ];
  return `\uFEFF${rows.join("\r\n")}\r\n`;
}

/** Builds a structured JSON export from filtered enquiries. */
export function buildEnquiriesJson(items: Enquiry[], filters: EnquiryFilterParams): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      totalExported: items.length,
      filters: normalizeEnquiryFilter(filters as Record<string, string | undefined>),
      enquiries: items,
    },
    null,
    2,
  );
}

/** Builds query string for export URL cleanly from active filters. */
export function buildExportQuery(
  format: "csv" | "json",
  filters: EnquiryFilterParams,
): string {
  const normalized = normalizeEnquiryFilter(filters as Record<string, string | undefined>);
  const params = new URLSearchParams({ format });
  if (normalized.q) params.set("q", normalized.q);
  if (normalized.status !== "ALL") params.set("status", normalized.status);
  if (normalized.exam) params.set("exam", normalized.exam);
  if (normalized.program) params.set("program", normalized.program);
  if (normalized.from) params.set("from", normalized.from);
  if (normalized.to) params.set("to", normalized.to);
  if (normalized.sort !== "newest") params.set("sort", normalized.sort);
  return params.toString();
}
