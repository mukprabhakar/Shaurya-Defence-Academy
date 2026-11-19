import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle, ArrowRight, ArrowUpRight, FileCheck2, ShieldCheck, Users } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { getSession } from "@/lib/admin/auth";
import { Crest } from "@/components/ui/Crest";

export const dynamic = "force-dynamic";

export const metadata = { title: "Sign in" };

const errorMessages: Record<string, string> = {
  missing: "Enter both your email address and password.",
  invalid: "Those credentials do not match an academy administrator account.",
  throttled: "Too many failed attempts. Wait 15 minutes before trying again.",
};

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  if (getSession()) redirect("/admin");

  const error = searchParams.error ? errorMessages[searchParams.error] ?? "Sign-in failed." : null;

  return (
    <main id="main" className="grid min-h-[100svh] grid-cols-1 bg-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="camo-field relative isolate hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-14">
        <div className="noise-layer" aria-hidden="true" />
        <div className="tactical-grid-light absolute inset-0 opacity-50" aria-hidden="true" />

        <div className="relative z-[2] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Crest className="h-10 w-10 text-white" />
            <span className="leading-none">
              <span className="block font-display text-[15px] font-semibold uppercase tracking-[0.18em]">
                Shaurya
              </span>
              <span className="mt-1.5 block font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">
                Defence Academy
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12px] text-white/50 transition hover:text-white"
          >
            Back to site <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative z-[2] max-w-md">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
            Academy control room
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold uppercase leading-[1] tracking-tight">
            Publish only
            <br />
            what you can stand behind.
          </h1>
          <p className="mt-5 text-[14px] leading-relaxed text-white/55">
            Leadership notes, team appointments, the gallery, verified results and the training
            estate — edited in one place and published straight to the website.
          </p>

          <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
            {[
              { icon: Users, text: "Team profiles and leadership desks" },
              { icon: FileCheck2, text: "Blog articles and news notices" },
              { icon: ShieldCheck, text: "Role-scoped access and an enquiry inbox" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-[13px] leading-relaxed text-white/60">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-[2] font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
          Restricted access · {new Date().getFullYear()}
        </p>
      </section>

      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 lg:hidden">
            <Crest className="h-8 w-8 text-forest" />
            <span className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-ink">
              Shaurya Admin
            </span>
          </div>

          <div className="mt-10 lg:mt-0">
            <h2 className="font-display text-[26px] font-semibold uppercase tracking-tight text-ink">
              Sign in
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/50">
              Use the academy administrator account to manage published content.
            </p>
          </div>

          <form action={loginAction} className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                Email address
              </span>
              <input
                name="email"
                type="email"
                required
                autoComplete="username"
                placeholder="admin@shaurya-defence.example"
                className="h-11 w-full rounded-lg border border-ink/15 bg-white px-3.5 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-olive"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                Password
              </span>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-lg border border-ink/15 bg-white px-3.5 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-olive"
              />
            </label>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-800/25 bg-red-50 px-3.5 py-2.5 text-[12px] leading-relaxed text-red-900"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-olive text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-ink"
            >
              Sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="flex items-start gap-2 pt-1 text-[11px] leading-relaxed text-ink/40">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Sessions expire after twelve hours. Each account is scoped by role — Super Admin,
              Managing Lead or Blog Editor — and only sees the sections it may edit.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
