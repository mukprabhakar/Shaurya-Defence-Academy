import { ADMISSION_FIELD_LABELS } from "@/lib/admission-form";
import { maskAadhaar, toCsv } from "./csv";

export type AdmissionRecord = {
  id: string;
  createdAt: Date | string;
  status: string;
  fullName: string;
  email: string;
  mobile: string;
  targetForce: string;
  targetEntry: string;
  programTrack: string;
  data: unknown;
  consent: boolean;
  consentAt: Date | string | null;
};

export type AdmissionStatusFilter = "ALL" | "NEW" | "CONTACTED" | "CLOSED";
export type AdmissionSortOrder = "newest" | "oldest" | "name";

export type AdmissionFilterParams = {
  q?: string;
  status?: AdmissionStatusFilter;
  force?: string;
  track?: string;
  from?: string;
  to?: string;
  sort?: AdmissionSortOrder;
};

export function normalizeAdmissionFilter(
  raw: Record<string, string | undefined>,
): Required<AdmissionFilterParams> {
  const statusRaw = (raw.status ?? "ALL").toUpperCase();
  const status: AdmissionStatusFilter =
    statusRaw === "NEW" || statusRaw === "CONTACTED" || statusRaw === "CLOSED" ? statusRaw : "ALL";

  const sortRaw = (raw.sort ?? "newest").toLowerCase();
  const sort: AdmissionSortOrder =
    sortRaw === "oldest" || sortRaw === "name" ? sortRaw : "newest";

  const isIsoDate = (val?: string) => Boolean(val && /^\d{4}-\d{2}-\d{2}$/.test(val));

  return {
    q: (raw.q ?? "").trim().slice(0, 160),
    status,
    force: (raw.force ?? "").trim().slice(0, 120),
    track: (raw.track ?? "").trim().slice(0, 120),
    from: isIsoDate(raw.from) ? raw.from! : "",
    to: isIsoDate(raw.to) ? raw.to! : "",
    sort,
  };
}

export function admissionDataMap(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string" && v.trim()) {
      result[k] = v;
    }
  }
  return result;
}

export function filterAdmissions<T extends AdmissionRecord>(
  items: T[],
  params: AdmissionFilterParams,
): T[] {
  const f = normalizeAdmissionFilter(params as Record<string, string | undefined>);
  const qLower = f.q.toLowerCase();
  const qDigits = f.q.replace(/[^\d]/g, "");

  const fromMs = f.from ? Date.parse(`${f.from}T00:00:00.000+05:30`) : null;
  const toMs = f.to ? Date.parse(`${f.to}T23:59:59.999+05:30`) : null;

  const filtered = items.filter((item) => {
    if (f.status !== "ALL" && item.status !== f.status) return false;
    if (f.force && item.targetForce !== f.force) return false;
    if (f.track && item.programTrack !== f.track) return false;

    if (fromMs !== null || toMs !== null) {
      const createdMs = new Date(item.createdAt).getTime();
      if (Number.isNaN(createdMs)) return false;
      if (fromMs !== null && createdMs < fromMs) return false;
      if (toMs !== null && createdMs > toMs) return false;
    }

    if (qLower) {
      const details = admissionDataMap(item.data);
      const ref = item.id.slice(0, 8);
      const haystack = [
        ref,
        item.fullName,
        item.email,
        item.mobile,
        item.targetForce,
        item.targetEntry,
        item.programTrack,
        details.fatherName,
        details.district,
        details.state,
        details.domicileState,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const mobileDigits = item.mobile.replace(/[^\d]/g, "");
      const parentDigits = (details.parentMobile ?? "").replace(/[^\d]/g, "");
      const matchesText = haystack.includes(qLower);
      const matchesDigits =
        qDigits.length >= 3 &&
        (mobileDigits.includes(qDigits) || parentDigits.includes(qDigits));
      if (!matchesText && !matchesDigits) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (f.sort === "name") {
      return a.fullName.localeCompare(b.fullName, "en-IN", { sensitivity: "base" });
    }
    const ta = new Date(a.createdAt).getTime() || 0;
    const tb = new Date(b.createdAt).getTime() || 0;
    return f.sort === "oldest" ? ta - tb : tb - ta;
  });
}

const EXPORT_DETAIL_KEYS = [
  "session",
  "enrollmentMode",
  "batchCode",
  "duration",
  "feePlan",
  "concessionCategory",
  "dob",
  "gender",
  "category",
  "domicileState",
  "aadhaar",
  "fatherName",
  "motherName",
  "parentMobile",
  "address",
  "district",
  "state",
  "pin",
  "class10Board",
  "class10Year",
  "class10Percent",
  "class12Board",
  "class12Stream",
  "class12Year",
  "class12Percent",
  "graduationCourse",
  "graduationYear",
  "graduationPercent",
  "ncc",
  "sports",
  "achievements",
];

function sanitizeDetailsForExport(raw: unknown): Record<string, string> {
  const map = admissionDataMap(raw);
  if (map.aadhaar) {
    map.aadhaar = maskAadhaar(map.aadhaar);
  }
  return map;
}

export function buildAdmissionsCsv(items: AdmissionRecord[]): string {
  const headers = [
    "Reference",
    "Submitted At",
    "Status",
    "Candidate Name",
    "Email",
    "Mobile",
    "Target Force",
    "Entry Level",
    "Program Track",
    "Consent Recorded",
    ...EXPORT_DETAIL_KEYS.map((key) => ADMISSION_FIELD_LABELS[key] ?? key),
  ];

  const rows = items.map((item) => {
    const details = sanitizeDetailsForExport(item.data);
    return [
      item.id.slice(0, 8).toUpperCase(),
      new Date(item.createdAt).toISOString(),
      item.status,
      item.fullName,
      item.email,
      item.mobile,
      item.targetForce,
      item.targetEntry,
      item.programTrack,
      item.consent ? "Yes" : "No",
      ...EXPORT_DETAIL_KEYS.map((key) => details[key] ?? ""),
    ];
  });

  return toCsv(headers, rows);
}

export function buildAdmissionsJson(
  items: AdmissionRecord[],
  filters: AdmissionFilterParams,
): string {
  const records = items.map((item) => ({
    ...item,
    reference: item.id.slice(0, 8).toUpperCase(),
    createdAt: new Date(item.createdAt).toISOString(),
    consentAt: item.consentAt ? new Date(item.consentAt).toISOString() : null,
    data: sanitizeDetailsForExport(item.data),
  }));

  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      totalExported: records.length,
      filters: normalizeAdmissionFilter(filters as Record<string, string | undefined>),
      applications: records,
    },
    null,
    2,
  );
}

export function buildAdmissionExportQuery(
  format: "csv" | "json",
  filters: AdmissionFilterParams,
): string {
  const normalized = normalizeAdmissionFilter(filters as Record<string, string | undefined>);
  const params = new URLSearchParams({ format });
  if (normalized.q) params.set("q", normalized.q);
  if (normalized.status !== "ALL") params.set("status", normalized.status);
  if (normalized.force) params.set("force", normalized.force);
  if (normalized.track) params.set("track", normalized.track);
  if (normalized.from) params.set("from", normalized.from);
  if (normalized.to) params.set("to", normalized.to);
  if (normalized.sort !== "newest") params.set("sort", normalized.sort);
  return params.toString();
}
