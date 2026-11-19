import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-ink/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/40">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 font-display text-[clamp(1.55rem,3vw,2.1rem)] font-semibold uppercase leading-tight tracking-tight text-ink">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ink/55">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={`rounded-2xl border border-ink/10 bg-white ${className ?? ""}`}>
      {title || actions ? (
        <div className="flex flex-col gap-2 border-b border-ink/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {title ? (
              <h2 className="font-display text-[15px] font-semibold tracking-tight text-ink">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink/50">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      <div className={bodyClassName ?? "p-5"}>{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        accent ? "border-ink bg-ink text-white" : "border-ink/10 bg-white text-ink"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
            accent ? "text-white/45" : "text-ink/40"
          }`}
        >
          {label}
        </p>
        {icon ? <span className={accent ? "text-olive" : "text-olive"}>{icon}</span> : null}
      </div>
      <p className="mt-3 font-display text-[26px] font-semibold leading-none tracking-tight">
        {value}
      </p>
      {hint ? (
        <p className={`mt-2 text-[11.5px] ${accent ? "text-white/45" : "text-ink/45"}`}>{hint}</p>
      ) : null}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink/15 bg-paper px-6 py-14 text-center">
      {icon ? <div className="text-olive">{icon}</div> : null}
      <p className="mt-3 font-display text-[15px] font-semibold text-ink">{title}</p>
      {description ? (
        <p className="mt-1 max-w-sm text-[12.5px] leading-relaxed text-ink/50">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Flash({
  saved,
  deleted,
  error,
}: {
  saved?: boolean;
  deleted?: boolean;
  error?: string | null;
}) {
  if (!saved && !deleted && !error) return null;
  const isError = Boolean(error);
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[12.5px] leading-relaxed ${
        isError
          ? "border-red-800/25 bg-red-50 text-red-900"
          : "border-olive/25 bg-olive/[0.06] text-olive"
      }`}
    >
      {isError ? (
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>
        {isError
          ? `${error} is required.`
          : deleted
            ? "Record deleted."
            : "Changes saved and published."}
      </span>
    </div>
  );
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  target,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  target?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition ${
        variant === "primary"
          ? "bg-olive text-white hover:bg-ink"
          : "border border-ink/15 text-ink hover:border-ink"
      }`}
    >
      {children}
    </Link>
  );
}
