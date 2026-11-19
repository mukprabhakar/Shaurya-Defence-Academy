"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  ageOptions,
  categoryById,
  forceOptions,
  levelOptions,
  type AgeBand,
  type CategoryId,
  type Exam,
  type ExamCategory,
  type Force,
  type Level,
} from "@/lib/exams";

const isCategory = (
  value: string | null,
  list: ExamCategory[],
): value is CategoryId => list.some((category) => category.id === value);

const isForce = (value: string | null): value is Force =>
  forceOptions.includes(value as Force);

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border-t border-forest/10 py-5 first:border-t-0 first:pt-0">
      <legend className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-forest/60">
        {title}
      </legend>
      <div className="space-y-2.5">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count: number;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[13.5px] text-forest/80 transition-colors hover:text-olive">
      <span className="flex items-center gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="h-3.5 w-3.5 accent-olive"
        />
        {label}
      </span>
      <span className="font-mono text-[10px] text-steel/70">{count}</span>
    </label>
  );
}

export function ExamDirectory({
  categories,
  exams,
  programLabels,
}: {
  categories: ExamCategory[];
  exams: Exam[];
  programLabels: Record<string, string>;
}) {
  const params = useSearchParams();
  const initialCategory = params.get("category");
  const initialForce = params.get("force");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">(
    isCategory(initialCategory, categories) ? initialCategory : "all",
  );
  const [forces, setForces] = useState<Force[]>(
    isForce(initialForce) ? [initialForce] : [],
  );
  const [levels, setLevels] = useState<Level[]>([]);
  const [ages, setAges] = useState<AgeBand[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const search = new URLSearchParams();
    if (category !== "all") search.set("category", category);
    forces.forEach((force) => search.append("force", force));
    const next = search.toString();
    window.history.replaceState(null, "", next ? `/exams?${next}` : "/exams");
  }, [category, forces]);

  const toggle = <T,>(list: T[], value: T, setter: (next: T[]) => void) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return exams.filter((exam) => {
      if (category !== "all" && exam.category !== category) return false;
      if (forces.length && !forces.some((force) => exam.forces.includes(force))) return false;
      if (levels.length && !levels.some((level) => exam.levels.includes(level))) return false;
      if (ages.length && !ages.some((band) => exam.ageBands.includes(band))) return false;
      if (!term) return true;
      const haystack = [
        exam.name,
        exam.short,
        exam.body,
        exam.qualification,
        exam.age,
        exam.posts,
        exam.forces.join(" "),
        categoryById(categories, exam.category)?.label ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [query, category, forces, levels, ages, categories, exams]);

  const activeFilters =
    (category !== "all" ? 1 : 0) + forces.length + levels.length + ages.length;

  const reset = () => {
    setCategory("all");
    setForces([]);
    setLevels([]);
    setAges([]);
    setQuery("");
  };

  const filtersUi = (
    <>
      <FilterGroup title="Examination family">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-[13.5px] text-forest/80 transition-colors hover:text-olive">
          <span className="flex items-center gap-2.5">
            <input
              type="radio"
              name="category"
              checked={category === "all"}
              onChange={() => setCategory("all")}
              className="h-3.5 w-3.5 accent-olive"
            />
            All families
          </span>
          <span className="font-mono text-[10px] text-steel/70">{exams.length}</span>
        </label>
        {categories.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-center justify-between gap-3 text-[13.5px] text-forest/80 transition-colors hover:text-olive"
          >
            <span className="flex items-center gap-2.5">
              <input
                type="radio"
                name="category"
                checked={category === item.id}
                onChange={() => setCategory(item.id)}
                className="h-3.5 w-3.5 accent-olive"
              />
              {item.label}
            </span>
            <span className="font-mono text-[10px] text-steel/70">
              {exams.filter((exam) => exam.category === item.id).length}
            </span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Force">
        {forceOptions.map((force) => (
          <CheckRow
            key={force}
            label={force}
            checked={forces.includes(force)}
            onChange={() => toggle(forces, force, setForces)}
            count={exams.filter((exam) => exam.forces.includes(force)).length}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Qualification">
        {levelOptions.map((level) => (
          <CheckRow
            key={level.id}
            label={level.label}
            checked={levels.includes(level.id)}
            onChange={() => toggle(levels, level.id, setLevels)}
            count={exams.filter((exam) => exam.levels.includes(level.id)).length}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Age band">
        {ageOptions.map((band) => (
          <CheckRow
            key={band.id}
            label={band.label}
            checked={ages.includes(band.id)}
            onChange={() => toggle(ages, band.id, setAges)}
            count={exams.filter((exam) => exam.ageBands.includes(band.id)).length}
          />
        ))}
      </FilterGroup>
    </>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <aside className="lg:col-span-3">
        <div className="sticky top-28 hidden lg:block">
          <div className="flex items-center justify-between border-b border-forest/15 pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest">
              Filters
            </p>
            {activeFilters > 0 ? (
              <button
                type="button"
                onClick={reset}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-olive hover:text-forest"
              >
                Clear ({activeFilters})
              </button>
            ) : null}
          </div>
          <div className="mt-5">{filtersUi}</div>
        </div>

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setPanelOpen((open) => !open)}
            aria-expanded={panelOpen}
            className="flex w-full items-center justify-between border border-forest/20 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-forest"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal size={14} aria-hidden="true" />
              Filters {activeFilters > 0 ? `(${activeFilters})` : ""}
            </span>
            <span className="text-olive">{panelOpen ? "Close" : "Open"}</span>
          </button>
          {panelOpen ? <div className="border border-t-0 border-forest/20 p-5">{filtersUi}</div> : null}
        </div>
      </aside>

      <div className="lg:col-span-9">
        <div className="flex flex-col gap-4 border-b border-forest/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search NDA, Agniveer, RIMC, SI…"
              aria-label="Search examinations"
              className="field pl-11 pr-10"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-steel hover:text-forest"
              >
                <X size={15} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-steel" role="status">
            {results.length} of {exams.length} entries
          </p>
        </div>

        {results.length === 0 ? (
          <div className="mt-10 border border-dashed border-forest/25 bg-white p-10 text-center">
            <p className="font-display text-xl uppercase tracking-wide text-forest">
              No entries match this combination.
            </p>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-steel">
              Try widening the age band or clearing the force filter.
            </p>
            <button type="button" onClick={reset} className="btn-ghost-dark mt-6">
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {results.map((exam) => {
              const family = categoryById(categories, exam.category);
              return (
                <li key={exam.slug}>
                  <TiltCard intensity={4} className="h-full">
                    <Link
                      href={`/exams/${exam.slug}`}
                      className="group flex h-full flex-col justify-between border border-forest/12 bg-white p-6 transition-all duration-500 hover:border-olive/45 hover:shadow-plaque"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em]">
                          <span className="text-olive">
                            {family.code} · {family.label}
                          </span>
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="text-forest/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-olive"
                          />
                        </div>
                        <h3 className="mt-4 font-display text-xl uppercase leading-tight tracking-wide text-forest">
                          {exam.name}
                        </h3>
                        <p className="mt-2 text-[13px] leading-relaxed text-steel">{exam.short}</p>
                      </div>
                      <dl className="mt-6 space-y-2 border-t border-forest/10 pt-4 text-[12.5px]">
                        <div className="flex gap-2">
                          <dt className="w-20 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel/80">
                            Age
                          </dt>
                          <dd className="text-forest/75">{exam.age}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="w-20 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel/80">
                            Entry
                          </dt>
                          <dd className="text-forest/75">{exam.qualification}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="w-20 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel/80">
                            Program
                          </dt>
                          <dd className="text-forest/75">
                            {programLabels[exam.program] ?? exam.program}
                          </dd>
                        </div>
                      </dl>
                    </Link>
                  </TiltCard>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
