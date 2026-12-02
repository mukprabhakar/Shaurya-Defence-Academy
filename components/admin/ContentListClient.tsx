"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Download,
  FileJson,
  FileSpreadsheet,
  FolderOpen,
  LayoutGrid,
  List,
  Pencil,
  Printer,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { EmptyState, Panel } from "@/components/admin/AdminUI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import type { CollectionConfig } from "@/lib/admin/collections";
import {
  buildContentExportQuery,
  collectionHasDateField,
  filterCollectionRows,
  primaryFilterMetaField,
  type ContentSortOrder,
  type ContentStatusFilter,
} from "@/lib/admin/content-tools";

function formatFieldLabel(name: string): string {
  return name
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (ch) => ch.toUpperCase())
    .trim();
}

function asDisplayString(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function excerptOf(row: Record<string, unknown>): string {
  const candidates = [row.excerpt, row.summary, row.bio, row.description, row.answer, row.focus];
  for (const cand of candidates) {
    if (typeof cand === "string" && cand.trim()) {
      const clean = cand.trim();
      return clean.length > 140 ? `${clean.slice(0, 137)}…` : clean;
    }
  }
  return "";
}

export function ContentListClient({
  config,
  rows,
}: {
  config: CollectionConfig;
  rows: Array<Record<string, unknown>>;
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<ContentStatusFilter>("ALL");
  const [meta, setMeta] = useState("");
  const [sort, setSort] = useState<ContentSortOrder>("order");
  const [view, setView] = useState<"table" | "cards">("table");

  const metaKey = useMemo(() => primaryFilterMetaField(config), [config]);
  const hasDateField = useMemo(() => collectionHasDateField(config), [config]);

  const metaFieldLabel = useMemo(() => {
    if (!metaKey) return "";
    const def = config.fields.find((f) => f.name === metaKey);
    return def?.label ?? formatFieldLabel(metaKey);
  }, [config.fields, metaKey]);

  const metaOptions = useMemo(() => {
    if (!metaKey) return [];
    const values = rows
      .map((row) => asDisplayString(row[metaKey]))
      .filter(Boolean);
    return Array.from(new Set(values)).sort((a, b) =>
      a.localeCompare(b, "en-IN", { sensitivity: "base" }),
    );
  }, [rows, metaKey]);

  const counts = useMemo(() => {
    const published = rows.filter((r) => r.active !== false).length;
    const draft = rows.length - published;
    return {
      ALL: rows.length,
      PUBLISHED: published,
      DRAFT: draft,
    };
  }, [rows]);

  const activeFilters = useMemo(
    () => ({ q, status, meta, sort }),
    [q, status, meta, sort],
  );

  const filtered = useMemo(
    () => filterCollectionRows(rows, config, activeFilters),
    [rows, config, activeFilters],
  );

  const hasFilters = Boolean(q || status !== "ALL" || meta || sort !== "order");

  const resetFilters = () => {
    setQ("");
    setStatus("ALL");
    setMeta("");
    setSort("order");
  };

  const csvUrl = `/api/admin/content/${encodeURIComponent(config.id)}/export?${buildContentExportQuery("csv", activeFilters)}`;
  const jsonUrl = `/api/admin/content/${encodeURIComponent(config.id)}/export?${buildContentExportQuery("json", activeFilters)}`;

  return (
    <div className="space-y-5">
      {/* Clickable KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
        {(
          [
            {
              key: "ALL",
              label: `All ${config.label.toLowerCase()}`,
              count: counts.ALL,
              hint: "Total entries in collection",
            },
            {
              key: "PUBLISHED",
              label: "Published",
              count: counts.PUBLISHED,
              hint: "Visible on public website",
            },
            {
              key: "DRAFT",
              label: "Drafts / Hidden",
              count: counts.DRAFT,
              hint: "Paused or pending review",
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
                  : card.key === "PUBLISHED"
                    ? "border-olive/25 bg-white hover:border-olive/60"
                    : "border-ink/10 bg-white hover:border-ink/25"
              }`}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/45">
                {card.label}
              </p>
              <p
                className={`mt-2.5 font-display text-3xl font-semibold leading-none ${
                  selected || card.key === "PUBLISHED" ? "text-olive" : "text-ink"
                }`}
              >
                {card.count}
              </p>
              <p className="mt-2 text-[11.5px] text-ink/45">{card.hint}</p>
            </button>
          );
        })}

        <div className="rounded-2xl border border-ink/10 bg-white p-5 text-left">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/45">
            {metaOptions.length > 0 ? `${metaFieldLabel} groups` : "Matching filter"}
          </p>
          <p className="mt-2.5 font-display text-3xl font-semibold leading-none text-ink">
            {metaOptions.length > 0 ? metaOptions.length : filtered.length}
          </p>
          <p className="mt-2 text-[11.5px] text-ink/45">
            {metaOptions.length > 0
              ? `Active ${metaFieldLabel.toLowerCase()} values`
              : "Entries in current view"}
          </p>
        </div>
      </div>

      {/* Filter & Export Controls */}
      <Panel bodyClassName="p-4 sm:p-5 space-y-4 print:hidden">
        <div className="grid gap-3 md:grid-cols-12">
          <div
            className={`relative ${
              metaOptions.length > 0 ? "md:col-span-5" : "md:col-span-7"
            }`}
          >
            <label htmlFor={`search-${config.id}`} className="sr-only">
              Search {config.label}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
              aria-hidden="true"
            />
            <input
              id={`search-${config.id}`}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={`Search ${config.label.toLowerCase()} by title, tag, or summary…`}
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

          <div className={metaOptions.length > 0 ? "md:col-span-2" : "md:col-span-3"}>
            <label htmlFor={`status-${config.id}`} className="sr-only">
              Filter by publish status
            </label>
            <select
              id={`status-${config.id}`}
              value={status}
              onChange={(e) => setStatus(e.target.value as ContentStatusFilter)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="ALL">All statuses</option>
              <option value="PUBLISHED">Published only</option>
              <option value="DRAFT">Drafts / hidden</option>
            </select>
          </div>

          {metaOptions.length > 0 ? (
            <div className="md:col-span-3">
              <label htmlFor={`meta-${config.id}`} className="sr-only">
                Filter by {metaFieldLabel}
              </label>
              <select
                id={`meta-${config.id}`}
                value={meta}
                onChange={(e) => setMeta(e.target.value)}
                className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
              >
                <option value="">All {metaFieldLabel.toLowerCase()}</option>
                {metaOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="md:col-span-2">
            <label htmlFor={`sort-${config.id}`} className="sr-only">
              Sort order
            </label>
            <select
              id={`sort-${config.id}`}
              value={sort}
              onChange={(e) => setSort(e.target.value as ContentSortOrder)}
              className="h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[12.5px] text-ink outline-none focus:border-olive"
            >
              <option value="order">Display order</option>
              <option value="title">Title (A–Z)</option>
              {hasDateField ? <option value="newest">Date (Newest)</option> : null}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink/[0.08] pt-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
              Showing <span className="font-semibold text-ink">{filtered.length}</span> of{" "}
              <span className="font-semibold text-ink">{rows.length}</span>{" "}
              {config.label.toLowerCase()}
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
                onClick={() => setView("table")}
                aria-pressed={view === "table"}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[11.5px] font-semibold transition ${
                  view === "table" ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-ink"
                }`}
              >
                <List className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Table
              </button>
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
      {rows.length === 0 ? (
        <Panel bodyClassName="p-6">
          <EmptyState
            icon={<FolderOpen className="h-6 w-6" aria-hidden="true" />}
            title={`No ${config.label.toLowerCase()} yet`}
            description={`Add your first ${config.singular.toLowerCase()} using the button above to publish it on the website.`}
          />
        </Panel>
      ) : filtered.length === 0 ? (
        <Panel bodyClassName="p-8 text-center">
          <p className="text-[14px] font-semibold text-ink">
            No {config.label.toLowerCase()} match your active filters.
          </p>
          <p className="mt-1 text-[12.5px] text-ink/55">
            Try clearing the search query, status filter, or selected category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-[12px] font-semibold text-ink transition hover:border-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Show all {config.label.toLowerCase()}
          </button>
        </Panel>
      ) : view === "cards" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((row) => {
            const id = String(row.id ?? "");
            const title = String(row[config.titleField] ?? id);
            const active = row.active !== false;
            const thumb = typeof row.photo === "string" ? row.photo : typeof row.image === "string" ? row.image : "";
            const excerpt = excerptOf(row);
            const metaBadges = config.metaFields
              .map((field) => ({ field, value: asDisplayString(row[field]) }))
              .filter((entry) => Boolean(entry.value));

            return (
              <Panel key={id} bodyClassName="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {thumb ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumb}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-xl border border-ink/10 object-cover object-top"
                        />
                      ) : null}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                          <span>Order {String(row.order ?? "—")}</span>
                          {row.featured ? (
                            <span className="rounded bg-brass/15 px-1.5 py-0.5 text-brass">
                              Featured
                            </span>
                          ) : null}
                          {row.pinned ? (
                            <span className="rounded bg-olive/15 px-1.5 py-0.5 text-olive">
                              Pinned
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-1 truncate font-display text-[16px] font-semibold text-ink">
                          {title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                        active
                          ? "border-olive/30 bg-olive/[0.08] text-olive"
                          : "border-ink/15 bg-paper text-ink/45"
                      }`}
                    >
                      {active ? "Published" : "Draft"}
                    </span>
                  </div>

                  {metaBadges.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {metaBadges.map((m) => (
                        <span
                          key={m.field}
                          className="rounded-md border border-ink/10 bg-paper/70 px-2 py-0.5 text-[11px] text-ink/70"
                        >
                          {m.value}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {excerpt ? (
                    <p className="mt-3 text-[12.5px] leading-relaxed text-ink/60">{excerpt}</p>
                  ) : null}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-ink/[0.07] pt-3 print:hidden">
                  <span className="font-mono text-[10px] text-ink/40">
                    {typeof row.slug === "string" && row.slug ? `/${row.slug}` : `#${id.slice(0, 8)}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/content/${config.id}/${id}`}
                      className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-3 py-1 text-[11.5px] font-semibold text-ink transition hover:border-olive hover:text-olive"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </Link>
                    <DeleteButton collection={config.id} id={id} label={title} />
                  </div>
                </div>
              </Panel>
            );
          })}
        </div>
      ) : (
        <Panel>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-ink/[0.08] bg-paper/70 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/45">
                  <th className="w-16 px-4 py-3">Order</th>
                  <th className="px-4 py-3">{config.singular}</th>
                  <th className="px-4 py-3">Details</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right print:hidden">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.07] text-[13px]">
                {filtered.map((row) => {
                  const id = String(row.id ?? "");
                  const title = String(row[config.titleField] ?? id);
                  const active = row.active !== false;
                  const thumb =
                    typeof row.photo === "string"
                      ? row.photo
                      : typeof row.image === "string"
                        ? row.image
                        : "";
                  const metaValues = config.metaFields
                    .map((field) => asDisplayString(row[field]))
                    .filter(Boolean);

                  return (
                    <tr key={id} className="align-middle transition hover:bg-paper/45">
                      <td className="px-4 py-3 font-mono text-[11px] text-ink/50">
                        {String(row.order ?? "—")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt=""
                              className="h-9 w-9 shrink-0 rounded-lg border border-ink/10 object-cover object-top"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <Link
                              href={`/admin/content/${config.id}/${id}`}
                              className="font-semibold text-ink transition hover:text-olive"
                            >
                              {title}
                            </Link>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-ink/45">
                              {typeof row.slug === "string" && row.slug ? (
                                <span className="font-mono">/{row.slug}</span>
                              ) : null}
                              {row.featured ? (
                                <span className="rounded bg-brass/15 px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-brass">
                                  Featured
                                </span>
                              ) : null}
                              {row.pinned ? (
                                <span className="rounded bg-olive/15 px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-olive">
                                  Pinned
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[12px] text-ink/65">
                        {metaValues.length > 0 ? metaValues.join(" · ") : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                            active
                              ? "border-olive/30 bg-olive/[0.08] text-olive"
                              : "border-ink/15 bg-paper text-ink/45"
                          }`}
                        >
                          {active ? "Published" : "Draft"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right print:hidden">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/content/${config.id}/${id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-3 py-1 text-[11.5px] font-semibold text-ink transition hover:border-olive hover:text-olive"
                          >
                            Edit
                          </Link>
                          <DeleteButton collection={config.id} id={id} label={title} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
    </div>
  );
}
