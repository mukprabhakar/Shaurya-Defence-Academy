"use client";

import { useMemo, useState } from "react";
import {
  ClipboardList,
  Download,
  FileJson,
  FileSpreadsheet,
  LayoutGrid,
  List,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { deleteAdmissionAction, updateAdmissionStatusAction } from "@/app/admin/actions";
import { EmptyState, Panel } from "@/components/admin/AdminUI";
import { ADMISSION_FIELD_LABELS } from "@/lib/admission-form";
import {
  admissionDataMap,
  buildAdmissionExportQuery,
  filterAdmissions,
  type AdmissionRecord,
  type AdmissionSortOrder,
  type AdmissionStatusFilter,
} from "@/lib/admin/admission-tools";
import { formatAdminDateIST, maskAadhaar } from "@/lib/admin/csv";
import { whatsappChatHref } from "@/lib/whatsapp/notify";

const statusTone: Record<string, string> = {
  NEW: "border-olive/30 bg-olive/[0.08] text-olive",
  CONTACTED: "border-ink/20 bg-paper text-ink/60",
  CLOSED: "border-ink/10 bg-paper text-ink/35",
};

const DETAIL_ORDER = [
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

function nextActionFor(status: string): { nextStatus: string; nextLabel: string } {
  if (status === "NEW") return { nextStatus: "CONTACTED", nextLabel: "Mark contacted" };
  if (status === "CONTACTED") return { nextStatus: "CLOSED", nextLabel: "Close" };
  return { nextStatus: "NEW", nextLabel: "Reopen" };
}

export function AdmissionsClient({ applications }: { applications: AdmissionRecord[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<AdmissionStatusFilter>("ALL");
  const [force, setForce] = useState("");
  const [track, setTrack] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<AdmissionSortOrder>("newest");
  const [view, setView] = useState<"cards" | "table">("cards");

  const counts = useMemo(
    () => ({
      ALL: applications.length,
      NEW: applications.filter((item) => item.status === "NEW").length,
      CONTACTED: applications.filter((item) => item.status === "CONTACTED").length,
      CLOSED: applications.filter((item) => item.status === "CLOSED").length,
    }),
    [applications],
  );

  const forceOptions = useMemo(
    () => Array.from(new Set(applications.map((item) => item.targetForce).filter(Boolean))).sort(),
    [applications],
  );

  const trackOptions = useMemo(
    () => Array.from(new Set(applications.map((item) => item.programTrack).filter(Boolean))).sort(),
    [applications],
  );

  const activeFilters = useMemo(
    () => ({ q, status, force, track, from, to, sort }),
    [q, status, force, track, from, to, sort],
  );

  const filtered = useMemo(
    () => filterAdmissions(applications, activeFilters),
    [applications, activeFilters],
  );

  const hasFilters = Boolean(
    q || status !== "ALL" || force || track || from || to || sort !== "newest",
  );

  const resetFilters = () => {
    setQ("");
    setStatus("ALL");
    setForce("");
    setTrack("");
    setFrom("");
    setTo("");
    setSort("newest");
  };

  const csvUrl = `/api/admin/admissions/export?${buildAdmissionExportQuery("csv", activeFilters)}`;
  const jsonUrl = `/api/admin/admissions/export?${buildAdmissionExportQuery("json", activeFilters)}`;

  return (
    <div className="space-y-5">
      {/* Clickable Status Filter KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
        {(
          [
            { key: "ALL", label: "All applications", count: counts.ALL, hint: "Total admission forms" },
            { key: "NEW", label: "New", count: counts.NEW, hint: "Awaiting counselling / call" },
            {
              key: "CONTACTED",
              label: "Contacted",
              count: counts.CONTACTED,
              hint: "Screening scheduled",
            },
            {
              key: "CLOSED",
              label: "Closed",
              count: counts.CLOSED,
              hint: "Admitted or archived",
            },
          ] as const
        ).map((card) => {
          const selected = status === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setStatus(card.key)}
              aria-pressed={selected}
              className={`rounded-2xl border p-5 text-left transition ${
                selected
                  ? "border-olive bg-olive/[0.06] ring-1 ring-olive/35"
                  : card.key === "NEW"
                    ? "border-olive/25 bg-white hover:border-olive/60"
                    : "border-ink/10 bg-white hover:border-ink/25"
              }`}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/45">
                {card.label}
              </p>
              <p
                className={`mt-2.5 font-display text-3xl font-semibold leading-none ${
                  selected || card.key === "NEW" ? "text-olive" : "text-ink"
                }`}
              >
                {card.count}
              </p>
              <p className="mt-2 text-[11.5px] text-ink/45">{card.hint}</p>
            </button>
          );
        })}
      </div>

      {/* Filter & Export Controls */}
      <Panel bodyClassName="p-4 sm:p-5 space-y-4 print:hidden">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <label htmlFor="admission-search" className="sr-only">
              Search admission forms
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
              aria-hidden="true"
            />
            <input
              id="admission-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, mobile, ref #, father, district…"
              className="h-10 w-full rounded-lg border border-ink/15 bg-white pl-10 pr-9 text-[13px] text-ink outline-none transition placeholder:text-ink/35 focus:border-olive"
            />
            {q ? (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink/40 hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="admission-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="admission-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as AdmissionStatusFilter)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="ALL">All statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="admission-force" className="sr-only">
              Filter by target force
            </label>
            <select
              id="admission-force"
              value={force}
              onChange={(e) => setForce(e.target.value)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="">All target forces</option>
              {forceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="admission-sort" className="sr-only">
              Sort order
            </label>
            <select
              id="admission-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as AdmissionSortOrder)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label
              htmlFor="admission-track"
              className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40"
            >
              Program track
            </label>
            <select
              id="admission-track"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="h-9 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="">All program tracks</option>
              {trackOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="admission-from"
              className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40"
            >
              From date
            </label>
            <input
              id="admission-from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="h-9 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            />
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="admission-to"
              className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40"
            >
              To date
            </label>
            <input
              id="admission-to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="h-9 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink/[0.08] pt-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
              Showing <span className="font-semibold text-ink">{filtered.length}</span> of{" "}
              <span className="font-semibold text-ink">{applications.length}</span> applications
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/70 transition hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset filters
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex h-8 shrink-0 rounded-full border border-ink/15 bg-paper p-0.5">
              <button
                type="button"
                onClick={() => setView("cards")}
                aria-pressed={view === "cards"}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition ${
                  view === "cards" ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-ink"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                aria-pressed={view === "table"}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition ${
                  view === "table" ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-ink"
                }`}
              >
                <List className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Table
              </button>
            </div>
            <a
              href={csvUrl}
              download
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-olive px-3.5 text-[11.5px] font-semibold text-white transition hover:bg-ink"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV ({filtered.length})
              <Download className="h-3 w-3 opacity-80" aria-hidden="true" />
            </a>
            <a
              href={jsonUrl}
              download
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/15 bg-white px-3.5 text-[11.5px] font-semibold text-ink/75 transition hover:border-ink hover:text-ink"
            >
              <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
              Export JSON
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/15 bg-white px-3.5 text-[11.5px] font-semibold text-ink/75 transition hover:border-ink hover:text-ink"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>
          </div>
        </div>
      </Panel>

      {/* Results View */}
      {applications.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
            title="No admission forms received yet"
            description="When a candidate completes the admission form at /admission-form, their full application, academic record, and undertaking arrive here."
          />
        </Panel>
      ) : filtered.length === 0 ? (
        <Panel bodyClassName="p-8 text-center">
          <p className="text-[14px] font-semibold text-ink">
            No admission forms match your active filters.
          </p>
          <p className="mt-1 text-[12.5px] text-ink/55">
            Try clearing the search query, target force, track, or date range.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-[12px] font-semibold text-ink transition hover:border-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Show all applications
          </button>
        </Panel>
      ) : view === "table" ? (
        <Panel>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-ink/[0.08] bg-paper/70 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/45">
                  <th className="px-4 py-3">Candidate</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Target &amp; Location</th>
                  <th className="px-4 py-3">Status &amp; Submitted</th>
                  <th className="px-4 py-3 text-right print:hidden">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07] text-[13px]">
                {filtered.map((item) => {
                  const details = admissionDataMap(item.data);
                  const { nextStatus, nextLabel } = nextActionFor(item.status);
                  const waHref = whatsappChatHref(item.mobile, item.fullName, item.targetEntry);
                  const location = [details.district, details.state].filter(Boolean).join(", ");
                  const ref = item.id.slice(0, 8).toUpperCase();

                  return (
                    <tr key={item.id} className="align-top transition hover:bg-paper/45">
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-ink">{item.fullName}</div>
                        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
                          Ref #{ref}
                        </div>
                        {details.fatherName ? (
                          <div className="mt-0.5 text-[11.5px] text-ink/55">
                            S/o, D/o {details.fatherName}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5">
                        <a
                          href={`tel:${item.mobile.replace(/[^\d+]/g, "")}`}
                          className="font-medium text-ink hover:text-olive"
                        >
                          {item.mobile}
                        </a>
                        <div className="mt-0.5 text-[11.5px] text-ink/55">{item.email}</div>
                        {waHref ? (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-olive hover:underline print:hidden"
                          >
                            <MessageCircle className="h-3 w-3" aria-hidden="true" />
                            WhatsApp
                          </a>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-ink">{item.targetForce}</div>
                        <div className="mt-0.5 text-[11.5px] text-ink/60">{item.targetEntry}</div>
                        <div className="mt-0.5 text-[11px] text-ink/45">{item.programTrack}</div>
                        {location ? (
                          <div className="mt-0.5 text-[11px] text-ink/50">{location}</div>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                            statusTone[item.status] ?? "border-ink/15 bg-paper text-ink/60"
                          }`}
                        >
                          {item.status}
                        </span>
                        <div className="mt-1.5 font-mono text-[10.5px] text-ink/45">
                          {formatAdminDateIST(item.createdAt)}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right print:hidden">
                        <div className="flex justify-end gap-1.5">
                          <form action={updateAdmissionStatusAction}>
                            <input type="hidden" name="id" value={item.id} />
                            <input type="hidden" name="status" value={nextStatus} />
                            <button
                              type="submit"
                              className="rounded-full border border-ink/15 bg-white px-3 py-1 text-[11px] font-semibold text-ink/75 transition hover:border-ink hover:text-ink"
                            >
                              {nextLabel}
                            </button>
                          </form>
                          <form
                            action={deleteAdmissionAction}
                            onSubmit={(e) => {
                              if (
                                !window.confirm(
                                  `Delete admission form for ${item.fullName} (Ref #${ref})?`,
                                )
                              ) {
                                e.preventDefault();
                              }
                            }}
                          >
                            <input type="hidden" name="id" value={item.id} />
                            <button
                              type="submit"
                              aria-label={`Delete admission form for ${item.fullName}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 text-ink/35 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const details = admissionDataMap(item.data);
            const { nextStatus, nextLabel } = nextActionFor(item.status);
            const waHref = whatsappChatHref(item.mobile, item.fullName, item.targetEntry);
            const ref = item.id.slice(0, 8).toUpperCase();

            return (
              <Panel key={item.id}>
                <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-6 py-5 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">
                      <span>{item.targetForce}</span>
                      <span>·</span>
                      <span>{item.programTrack}</span>
                      <span>·</span>
                      <span>Ref #{ref}</span>
                      <span>·</span>
                      <span>{formatAdminDateIST(item.createdAt)}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-xl font-semibold text-ink">
                      {item.fullName}
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-ink/55">{item.targetEntry}</p>

                    <div className="mt-2.5 flex flex-wrap gap-4 text-[13px] text-ink/70">
                      <a
                        href={`tel:${item.mobile.replace(/[^\d+]/g, "")}`}
                        className="inline-flex items-center gap-1.5 font-medium text-ink transition hover:text-olive"
                      >
                        <Phone className="h-3.5 w-3.5 text-ink/40" aria-hidden="true" />
                        {item.mobile}
                      </a>
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1.5 transition hover:text-olive"
                      >
                        <Mail className="h-3.5 w-3.5 text-ink/40" aria-hidden="true" />
                        {item.email}
                      </a>
                      {waHref ? (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-olive transition hover:text-ink print:hidden"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          WhatsApp
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
                        statusTone[item.status] ?? "border-ink/15 bg-paper text-ink/60"
                      }`}
                    >
                      {item.status}
                    </span>

                    <form action={updateAdmissionStatusAction} className="print:hidden">
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="status" value={nextStatus} />
                      <button
                        type="submit"
                        className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-[11.5px] font-semibold text-ink/75 transition hover:border-ink hover:text-ink"
                      >
                        {nextLabel}
                      </button>
                    </form>

                    <form
                      action={deleteAdmissionAction}
                      className="print:hidden"
                      onSubmit={(e) => {
                        if (
                          !window.confirm(
                            `Delete admission form for ${item.fullName} (Ref #${ref})?`,
                          )
                        ) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        aria-label={`Delete admission form for ${item.fullName}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-ink/35 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                </div>

                <div className="grid gap-x-6 gap-y-3 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
                  {DETAIL_ORDER.map((key) => {
                    const rawValue = details[key];
                    if (!rawValue) return null;
                    const displayValue = key === "aadhaar" ? maskAadhaar(rawValue) : rawValue;
                    return (
                      <div key={key}>
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/40">
                          {ADMISSION_FIELD_LABELS[key] ?? key}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug text-ink">{displayValue}</p>
                      </div>
                    );
                  })}
                </div>

                {item.consent ? (
                  <div className="border-t border-ink/[0.06] bg-paper/50 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                    Undertaking &amp; consent accepted{" "}
                    {item.consentAt ? `on ${formatAdminDateIST(item.consentAt)}` : ""}
                  </div>
                ) : null}
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}
