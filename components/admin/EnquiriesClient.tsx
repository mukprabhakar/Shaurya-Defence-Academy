"use client";

import { useMemo, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  FileJson,
  Inbox,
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
import { deleteEnquiryAction, updateEnquiryAction } from "@/app/admin/actions";
import { EmptyState, Panel } from "@/components/admin/AdminUI";
import {
  buildExportQuery,
  filterEnquiries,
  type EnquirySortOrder,
  type EnquiryStatusFilter,
} from "@/lib/admin/enquiry-tools";
import type { Enquiry } from "@/lib/content/types";

const statusTone: Record<Enquiry["status"], string> = {
  NEW: "border-olive/30 bg-olive/[0.08] text-olive",
  CONTACTED: "border-ink/20 bg-paper text-ink/60",
  CLOSED: "border-ink/10 bg-paper text-ink/35",
};

const dateFormat = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function buildWhatsAppHref(mobile: string, studentName: string, exam: string): string {
  const digits = mobile.replace(/[^\d]/g, "");
  let clean = digits;
  if (digits.length === 10 && /^[6-9]/.test(digits)) clean = `91${digits}`;
  else if (digits.length === 11 && digits.startsWith("0")) clean = `91${digits.slice(1)}`;
  if (clean.length < 10 || clean.length > 15) return "";
  const msg = `Namaste ${studentName}, thank you for your enquiry regarding ${exam} at Aharada Defence Academy. Let us know a good time to connect for counselling.`;
  return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
}

export function EnquiriesClient({ enquiries }: { enquiries: Enquiry[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<EnquiryStatusFilter>("ALL");
  const [exam, setExam] = useState("");
  const [program, setProgram] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<EnquirySortOrder>("newest");
  const [view, setView] = useState<"cards" | "table">("cards");

  const counts = useMemo(
    () => ({
      ALL: enquiries.length,
      NEW: enquiries.filter((item) => item.status === "NEW").length,
      CONTACTED: enquiries.filter((item) => item.status === "CONTACTED").length,
      CLOSED: enquiries.filter((item) => item.status === "CLOSED").length,
    }),
    [enquiries],
  );

  const examOptions = useMemo(
    () => Array.from(new Set(enquiries.map((item) => item.exam).filter(Boolean))).sort(),
    [enquiries],
  );

  const programOptions = useMemo(
    () => Array.from(new Set(enquiries.map((item) => item.program).filter(Boolean))).sort(),
    [enquiries],
  );

  const activeFilters = useMemo(
    () => ({ q, status, exam, program, from, to, sort }),
    [q, status, exam, program, from, to, sort],
  );

  const filtered = useMemo(
    () => filterEnquiries(enquiries, activeFilters),
    [enquiries, activeFilters],
  );

  const hasFilters = Boolean(
    q || status !== "ALL" || exam || program || from || to || sort !== "newest",
  );

  const resetFilters = () => {
    setQ("");
    setStatus("ALL");
    setExam("");
    setProgram("");
    setFrom("");
    setTo("");
    setSort("newest");
  };

  const csvUrl = `/api/admin/enquiries/export?${buildExportQuery("csv", activeFilters)}`;
  const jsonUrl = `/api/admin/enquiries/export?${buildExportQuery("json", activeFilters)}`;

  return (
    <div className="space-y-5">
      {/* Clickable Status Filter KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
        {(
          [
            { key: "ALL", label: "All enquiries", count: counts.ALL, hint: "Total inbox records" },
            { key: "NEW", label: "New", count: counts.NEW, hint: "Awaiting first contact" },
            {
              key: "CONTACTED",
              label: "Contacted",
              count: counts.CONTACTED,
              hint: "Follow-up in progress",
            },
            {
              key: "CLOSED",
              label: "Closed",
              count: counts.CLOSED,
              hint: "Resolved or archived",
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
            <label htmlFor="enquiry-search" className="sr-only">
              Search enquiries
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
              aria-hidden="true"
            />
            <input
              id="enquiry-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, mobile, email, or exam…"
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
            <label htmlFor="filter-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as EnquiryStatusFilter)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="ALL">All statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-exam" className="sr-only">
              Filter by examination
            </label>
            <select
              id="filter-exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="">All examinations</option>
              {examOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-sort" className="sr-only">
              Sort order
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as EnquirySortOrder)}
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
            <label htmlFor="filter-program" className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40">
              Program track
            </label>
            <select
              id="filter-program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="h-9 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="">All programs</option>
              {programOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-from" className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40">
              From date
            </label>
            <input
              id="filter-from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="h-9 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-to" className="mb-1 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/40">
              To date
            </label>
            <input
              id="filter-to"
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
              <span className="font-semibold text-ink">{enquiries.length}</span> enquiries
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
      {enquiries.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<Inbox className="h-6 w-6" aria-hidden="true" />}
            title="The inbox is empty"
            description="When a candidate submits the admission form, the enquiry lands here with their target examination and preferred program."
          />
        </Panel>
      ) : filtered.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<Search className="h-6 w-6" aria-hidden="true" />}
            title="No enquiries match the active filters"
            description="Try clearing the search query, date range, or status filter to view all submissions."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-olive px-4 text-[12px] font-semibold text-white transition hover:bg-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset filters
              </button>
            }
          />
        </Panel>
      ) : view === "table" ? (
        <Panel bodyClassName="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/[0.08] bg-paper">
                  <th className="px-3.5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Candidate
                  </th>
                  <th className="px-3.5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Contact
                  </th>
                  <th className="px-3.5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Exam & Program
                  </th>
                  <th className="px-3.5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Submitted
                  </th>
                  <th className="px-3.5 py-3 text-right font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45 print:hidden">
                    Status & Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07]">
                {filtered.map((enquiry) => {
                  const waHref = buildWhatsAppHref(
                    enquiry.mobile,
                    enquiry.studentName,
                    enquiry.exam,
                  );
                  return (
                    <tr key={enquiry.id} className="align-top hover:bg-paper/50">
                      <td className="px-3.5 py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-[13px] font-semibold text-ink">{enquiry.studentName}</p>
                          <span
                            className={`inline-block rounded-full border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${statusTone[enquiry.status]}`}
                          >
                            {enquiry.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-ink/50">
                          {enquiry.qualification || "—"} · DOB {enquiry.dob || "—"}
                        </p>
                      </td>
                      <td className="max-w-[180px] px-3.5 py-3 text-[12px]">
                        <a
                          href={`tel:${enquiry.mobile.replace(/[^+\d]/g, "")}`}
                          className="block font-medium text-ink/80 hover:text-olive"
                        >
                          {enquiry.mobile}
                        </a>
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="mt-0.5 block truncate text-[11px] text-ink/50 hover:text-olive"
                          title={enquiry.email}
                        >
                          {enquiry.email}
                        </a>
                      </td>
                      <td className="px-3.5 py-3 text-[12px]">
                        <p className="font-medium text-ink/80">{enquiry.exam}</p>
                        <p className="mt-0.5 text-[11px] text-ink/50">{enquiry.program}</p>
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3 font-mono text-[10.5px] text-ink/50">
                        {dateFormat(enquiry.createdAt)}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3 text-right print:hidden">
                        <div className="flex items-center justify-end gap-1.5">
                          {waHref ? (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Message on WhatsApp"
                              className="inline-flex h-7 items-center rounded-full border border-olive/30 bg-olive/[0.08] px-2 text-[10.5px] font-semibold text-olive hover:bg-olive hover:text-white"
                            >
                              WA
                            </a>
                          ) : null}
                          <form action={updateEnquiryAction} className="inline-flex items-center gap-1">
                            <input type="hidden" name="id" value={enquiry.id} />
                            <select
                              name="status"
                              defaultValue={enquiry.status}
                              aria-label={`Status for ${enquiry.studentName}`}
                              className="h-7 rounded-full border border-ink/15 bg-white px-2 text-[11px] text-ink outline-none focus:border-olive"
                            >
                              <option value="NEW">New</option>
                              <option value="CONTACTED">Contacted</option>
                              <option value="CLOSED">Closed</option>
                            </select>
                            <button
                              type="submit"
                              className="h-7 rounded-full bg-ink px-2.5 text-[10.5px] font-semibold text-white hover:bg-olive"
                            >
                              Save
                            </button>
                          </form>
                          <form
                            action={deleteEnquiryAction}
                            onSubmit={(event) => {
                              if (
                                !window.confirm(
                                  `Delete enquiry from ${enquiry.studentName}? This cannot be undone.`,
                                )
                              ) {
                                event.preventDefault();
                              }
                            }}
                          >
                            <input type="hidden" name="id" value={enquiry.id} />
                            <button
                              type="submit"
                              aria-label={`Delete enquiry from ${enquiry.studentName}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-ink/35 transition hover:bg-red-50 hover:text-red-900"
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
        <div className="space-y-3">
          {filtered.map((enquiry) => {
            const waHref = buildWhatsAppHref(
              enquiry.mobile,
              enquiry.studentName,
              enquiry.exam,
            );
            return (
              <Panel key={enquiry.id} bodyClassName="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-[16px] font-semibold uppercase tracking-wide text-ink">
                        {enquiry.studentName}
                      </h2>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${statusTone[enquiry.status]}`}
                      >
                        {enquiry.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/35">
                      {dateFormat(enquiry.createdAt)}
                      {" · "}
                      {enquiry.consent
                        ? `Consent recorded${enquiry.consentAt ? ` ${dateFormat(enquiry.consentAt)}` : ""}`
                        : "Consent not recorded"}
                    </p>
                  </div>

                  <form
                    action={updateEnquiryAction}
                    className="flex items-center gap-2 print:hidden"
                  >
                    <input type="hidden" name="id" value={enquiry.id} />
                    <label className="sr-only" htmlFor={`status-${enquiry.id}`}>
                      Status for {enquiry.studentName}
                    </label>
                    <select
                      id={`status-${enquiry.id}`}
                      name="status"
                      defaultValue={enquiry.status}
                      className="h-8 rounded-full border border-ink/15 bg-white px-3 text-[11.5px] text-ink outline-none focus:border-olive"
                    >
                      <option value="NEW">New</option>
                      <option value="CONTACTED">Contacted</option>
                      <option value="CLOSED">Closed</option>
                    </select>
                    <button
                      type="submit"
                      className="h-8 rounded-full bg-ink px-3 text-[11px] font-semibold text-white transition hover:bg-olive"
                    >
                      Update
                    </button>
                  </form>
                </div>

                <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-ink/[0.08] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Examination", value: enquiry.exam },
                    { label: "Program", value: enquiry.program },
                    { label: "Qualification", value: enquiry.qualification },
                    { label: "Date of birth", value: enquiry.dob },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/35">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-[12.5px] text-ink/70">{item.value || "—"}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${enquiry.email}`}
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {enquiry.email}
                  </a>
                  <a
                    href={`tel:${enquiry.mobile.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-[12px] text-ink/60 transition hover:text-olive"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {enquiry.mobile}
                  </a>
                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-olive/30 bg-olive/[0.08] px-3 py-1 text-[11.5px] font-semibold text-olive transition hover:bg-olive hover:text-white print:hidden"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                  ) : null}
                  <form
                    action={deleteEnquiryAction}
                    onSubmit={(event) => {
                      if (
                        !window.confirm(
                          `Delete enquiry from ${enquiry.studentName}? This cannot be undone.`,
                        )
                      ) {
                        event.preventDefault();
                      }
                    }}
                    className="ml-auto flex items-center print:hidden"
                  >
                    <input type="hidden" name="id" value={enquiry.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink/35 transition hover:text-red-900"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </form>
                </div>

                {enquiry.message ? (
                  <div className="mt-4 rounded-xl border border-ink/[0.08] bg-paper px-4 py-3">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink/35">
                      Message
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-[12.5px] leading-relaxed text-ink/65">
                      {enquiry.message}
                    </p>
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
