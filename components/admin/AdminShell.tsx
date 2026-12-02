"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  Award,
  Backpack,
  BadgePercent,
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Clock,
  Dumbbell,
  ExternalLink,
  FileCheck2,
  FileText,
  Gauge,
  GraduationCap,
  HelpCircle,
  Images,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  ListChecks,
  LogOut,
  Megaphone,
  MessageSquareQuote,
  Quote,
  Scale,
  Settings,
  ShieldCheck,
  Trophy,
  UsersRound,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { BrandMark } from "@/components/ui/BrandMark";
import type { AdminRole } from "@/lib/admin/roles";
import {
  canManageCollection,
  canManageSettings,
  canViewEnquiries,
  roleLabels,
} from "@/lib/admin/roles";
import type { CollectionId } from "@/lib/content/types";

const NAV: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
  collection?: CollectionId;
  enquiries?: boolean;
  settings?: boolean;
}[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, enquiries: true },
  { href: "/admin/admissions", label: "Admission forms", icon: FileCheck2, enquiries: true },
  { href: "/admin/settings", label: "Site settings", icon: Settings, settings: true },
  { href: "/admin/content/leadership", label: "Leadership desks", icon: Quote, collection: "leadership" },
  { href: "/admin/content/team", label: "Team profiles", icon: UsersRound, collection: "team" },
  { href: "/admin/content/advisoryCommittee", label: "Advisory committee", icon: Award, collection: "advisoryCommittee" },
  { href: "/admin/content/gallery", label: "Gallery", icon: Images, collection: "gallery" },
  { href: "/admin/content/results", label: "Results", icon: Trophy, collection: "results" },
  { href: "/admin/content/facilities", label: "Training estate", icon: Dumbbell, collection: "facilities" },
  { href: "/admin/content/exams", label: "Examinations", icon: ClipboardList, collection: "exams" },
  { href: "/admin/content/categories", label: "Exam families", icon: Layers, collection: "categories" },
  { href: "/admin/content/programs", label: "Programs", icon: GraduationCap, collection: "programs" },
  { href: "/admin/content/trainingModules", label: "Training modules", icon: Activity, collection: "trainingModules" },
  { href: "/admin/content/fitnessProtocols", label: "Fitness protocols", icon: Gauge, collection: "fitnessProtocols" },
  { href: "/admin/content/screeningChecks", label: "Screening checks", icon: ListChecks, collection: "screeningChecks" },
  { href: "/admin/content/schedule", label: "Daily schedule", icon: Clock, collection: "schedule" },
  { href: "/admin/content/faqs", label: "FAQs", icon: HelpCircle, collection: "faqs" },
  { href: "/admin/content/stats", label: "Programme facts", icon: BarChart3, collection: "stats" },
  { href: "/admin/content/batches", label: "Upcoming batches", icon: CalendarDays, collection: "batches" },
  { href: "/admin/content/testimonials", label: "Testimonials", icon: MessageSquareQuote, collection: "testimonials" },
  { href: "/admin/content/fees", label: "Fees & add-ons", icon: Wallet, collection: "fees" },
  { href: "/admin/content/feeTerms", label: "Fee terms", icon: BadgePercent, collection: "feeTerms" },
  { href: "/admin/content/scholarships", label: "Scholarships", icon: BadgePercent, collection: "scholarships" },
  { href: "/admin/content/rules", label: "Handbook rules", icon: BookOpen, collection: "rules" },
  { href: "/admin/content/messMenu", label: "Mess menu", icon: UtensilsCrossed, collection: "messMenu" },
  { href: "/admin/content/kitItems", label: "Kit checklist", icon: Backpack, collection: "kitItems" },
  { href: "/admin/content/pages", label: "Page copy", icon: LayoutTemplate, collection: "pages" },
  { href: "/admin/content/blog", label: "Blog", icon: FileText, collection: "blog" },
  { href: "/admin/content/news", label: "News", icon: Megaphone, collection: "news" },
  { href: "/admin/content/legal", label: "Legal & policies", icon: Scale, collection: "legal" },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

type InboxCounts = { enquiries: number; admissions: number };

/** How often the admin shell re-reads unread counts while a tab is visible. */
const INBOX_POLL_MS = 45_000;

export function AdminShell({
  user,
  inbox = null,
  children,
}: {
  user: { email: string; name: string; role: AdminRole };
  inbox?: InboxCounts | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [counts, setCounts] = useState<InboxCounts | null>(inbox);
  const inboxEnabled = Boolean(inbox);

  // Keeps the unread badges current, so an enquiry that arrives while the panel
  // is open is visible without a reload. Counts only — no personal data.
  useEffect(() => {
    if (!inboxEnabled) return;

    let cancelled = false;

    const load = async () => {
      try {
        const response = await fetch("/api/admin/inbox", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as InboxCounts;
        if (!cancelled && Number.isFinite(data.enquiries) && Number.isFinite(data.admissions)) {
          setCounts({ enquiries: data.enquiries, admissions: data.admissions });
        }
      } catch {
        // Offline or a transient error: the last known counts stay on screen.
      }
    };

    load();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, INBOX_POLL_MS);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [inboxEnabled]);

  const unreadFor = (href: string) => {
    if (!counts) return 0;
    if (href === "/admin/enquiries") return counts.enquiries;
    if (href === "/admin/admissions") return counts.admissions;
    return 0;
  };

  const visibleNav = NAV.filter((item) => {
    if (item.collection) return canManageCollection(user.role, item.collection);
    if (item.enquiries) return canViewEnquiries(user.role);
    if (item.settings) return canManageSettings(user.role);
    return true;
  });

  const nav = (compact = false) => (
    <nav
      aria-label="Administration"
      className={compact ? "no-scrollbar flex gap-1 overflow-x-auto pb-2" : "space-y-0.5"}
    >
      {visibleNav.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item.href, item.exact);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium transition-colors ${
              compact ? "shrink-0 py-2" : "py-2.5"
            } ${
              active
                ? "bg-white/10 text-white"
                : "text-white/55 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                active ? "text-olive" : "text-white/35 group-hover:text-white/70"
              }`}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{item.label}</span>
            {unreadFor(item.href) > 0 ? (
              <span
                aria-label={`${unreadFor(item.href)} new`}
                className={`ml-auto shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-semibold leading-none ${
                  active ? "bg-olive text-white" : "bg-olive/20 text-olive"
                }`}
              >
                {unreadFor(item.href)}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col bg-ink px-3 py-5 lg:flex">
        <div className="flex min-h-0 flex-1 flex-col">
          <Link href="/admin" className="flex shrink-0 items-center gap-2.5 px-2 pb-5">
            <BrandMark className="h-9 w-9" />
            <span className="leading-none">
              <span className="block font-display text-[15px] font-semibold uppercase tracking-[0.18em] text-white">
                Aharada
              </span>
              <span className="mt-1.5 block font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">
                Academy control room
              </span>
            </span>
          </Link>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
            {nav()}
          </div>
        </div>

        <div className="mt-3 shrink-0 space-y-3 border-t border-white/10 pt-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/45 transition hover:bg-white/[0.06] hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> View public site
          </Link>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-olive text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold text-white">{user.name}</p>
                <p className="truncate text-[10px] text-white/40">
                  {roleLabels[user.role]} · {user.email}
                </p>
              </div>
            </div>
            <form action={logoutAction} className="mt-3">
              <button
                type="submit"
                className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 text-[11.5px] font-semibold text-white/70 transition hover:border-olive hover:bg-olive hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <div className="sticky top-0 z-30 border-b border-white/10 bg-ink px-4 py-2 lg:hidden">
          <div className="flex items-center justify-between pb-2">
            <Link href="/admin" className="flex items-center gap-2">
              <BrandMark className="h-7 w-7" />
              <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white">
                Admin
              </span>
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex h-7 items-center gap-1 rounded-full border border-white/20 px-3 text-[11px] font-semibold text-white/70"
              >
                <LogOut className="h-3 w-3" aria-hidden="true" /> Sign out
              </button>
            </form>
          </div>
          {nav(true)}
        </div>

        <main id="main" className="min-h-screen bg-[#F5F5F2] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1180px]">{children}</div>
        </main>
      </div>
    </>
  );
}
