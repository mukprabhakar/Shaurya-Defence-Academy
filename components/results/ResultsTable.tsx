"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Trophy } from "lucide-react";
import type { Exam } from "@/lib/exams";
import type { ResultEntry } from "@/lib/content/types";

export function ResultsTable({
  entries,
  exams,
}: {
  entries: ResultEntry[];
  exams: Exam[];
}) {
  const slugFor = (examName: string) =>
    exams.find((exam) => exam.name === examName || exam.short === examName)?.slug;

  const [year, setYear] = useState("All");
  const [exam, setExam] = useState("All");
  const [query, setQuery] = useState("");

  const years = useMemo(
    () =>
      Array.from(new Set(entries.map((entry) => entry.year).filter(Boolean))).sort(
        (a, b) => Number(b) - Number(a),
      ),
    [entries],
  );

  const examOptions = useMemo(
    () => Array.from(new Set(entries.map((entry) => entry.exam).filter(Boolean))).sort(),
    [entries],
  );

  const visible = entries.filter((entry) => {
    const matchesYear = year === "All" || entry.year === year;
    const matchesExam = exam === "All" || entry.exam === exam;
    const matchesQuery =
      !query.trim() ||
      `${entry.studentName} ${entry.exam} ${entry.achievement}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    return matchesYear && matchesExam && matchesQuery;
  });

  if (entries.length === 0) {
    return (
      <div className="border border-forest/12 bg-white">
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center border border-olive/30 bg-paper">
            <Trophy size={22} className="text-olive" aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-xl uppercase tracking-wide text-forest">
            No verified results published yet.
          </h3>
          <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-steel">
            The academy publishes a selection record only after it holds the candidate&apos;s
            recommendation or merit-list document, and only with consent. This page will list those
            records as each cycle is verified — it is not filled with illustrative entries in the
            meantime.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/admission" className="btn-primary">
              Admission enquiry
            </Link>
            <Link href="/exams" className="btn-ghost-dark">
              Examination directory
            </Link>
          </div>
        </div>
        <div className="grid gap-px border-t border-forest/12 bg-forest/12 sm:grid-cols-3">
          {[
            { label: "Document check", detail: "Recommendation, merit list or joining letter" },
            { label: "Consent", detail: "Written permission before a name is shown" },
            { label: "Cycle", detail: "Published against the examination and year" },
          ].map((item) => (
            <div key={item.label} className="bg-paper px-5 py-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-olive">
                {item.label}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-steel">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 border border-forest/12 bg-white p-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2 border border-forest/15 bg-paper px-3">
          <Search size={15} className="shrink-0 text-steel" aria-hidden="true" />
          <span className="sr-only">Search results</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or examination"
            className="h-11 w-full bg-transparent text-[13.5px] text-ink outline-none placeholder:text-steel/70"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">Cycle</span>
          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="h-11 border border-forest/15 bg-paper px-3 text-[13px] text-forest outline-none focus:border-olive"
          >
            <option value="All">All</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-steel">Exam</span>
          <select
            value={exam}
            onChange={(event) => setExam(event.target.value)}
            className="h-11 max-w-[220px] border border-forest/15 bg-paper px-3 text-[13px] text-forest outline-none focus:border-olive"
          >
            <option value="All">All</option>
            {examOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-steel">
        {visible.length} of {entries.length} records
      </p>

      <div className="mt-3 overflow-x-auto border border-forest/12 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">Published selection records</caption>
          <thead>
            <tr className="border-b border-forest/12 bg-paper">
              {["Candidate", "Examination", "Cycle", "Outcome", ""].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-steel"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {visible.map((entry) => {
              const slug = slugFor(entry.exam);
              return (
                <tr key={entry.id} className="align-top">
                  <th scope="row" className="px-5 py-4 font-display text-sm font-medium uppercase tracking-wide text-forest">
                    {entry.studentName || "Name withheld"}
                  </th>
                  <td className="px-5 py-4 text-[13px] text-steel">{entry.exam}</td>
                  <td className="px-5 py-4 font-mono text-[11px] tracking-[0.14em] text-steel">
                    {entry.year}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-[13px] font-medium text-forest">{entry.achievement}</p>
                    {entry.note ? (
                      <p className="mt-1 max-w-sm text-[12px] leading-relaxed text-steel">{entry.note}</p>
                    ) : null}
                  </td>
                  <td className="px-5 py-4">
                    {slug ? (
                      <Link
                        href={`/exams/${slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive hover:text-forest"
                      >
                        Entry
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-[13px] text-steel">
                  No records match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
