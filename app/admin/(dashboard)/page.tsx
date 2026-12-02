import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  Backpack,
  BellRing,
  BadgePercent,
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Clock,
  Dumbbell,
  FileCheck2,
  FileText,
  Gauge,
  GraduationCap,
  HelpCircle,
  Images,
  Inbox,
  Layers,
  LayoutTemplate,
  ListChecks,
  Megaphone,
  MessageSquareQuote,
  Quote,
  Scale,
  ShieldCheck,
  Trophy,
  UsersRound,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { PageHeader, Panel, StatCard } from "@/components/admin/AdminUI";
import { countAdmissionApplications, listEnquiries, readContent } from "@/lib/content/store";
import { collections } from "@/lib/admin/collections";
import { requireAdmin } from "@/lib/admin/auth";
import { canManageCollection, canViewEnquiries, roleDescriptions, roleLabels } from "@/lib/admin/roles";
import type { CollectionId } from "@/lib/content/types";

export const dynamic = "force-dynamic";

export const metadata = { title: "Overview" };

const icons = {
  leadership: Quote,
  team: UsersRound,
  advisoryCommittee: Award,
  gallery: Images,
  results: Trophy,
  facilities: Dumbbell,
  blog: FileText,
  news: Megaphone,
  categories: Layers,
  exams: ClipboardList,
  programs: GraduationCap,
  trainingModules: Activity,
  fitnessProtocols: Gauge,
  screeningChecks: ListChecks,
  schedule: Clock,
  faqs: HelpCircle,
  stats: BarChart3,
  batches: CalendarDays,
  testimonials: MessageSquareQuote,
  fees: Wallet,
  feeTerms: BadgePercent,
  scholarships: BadgePercent,
  rules: BookOpen,
  messMenu: UtensilsCrossed,
  kitItems: Backpack,
  pages: LayoutTemplate,
  legal: Scale,
} as const satisfies Record<CollectionId, typeof Quote>;

export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const user = requireAdmin();
  const showEnquiries = canViewEnquiries(user.role);

  const [content, enquiries, admissionInbox] = await Promise.all([
    readContent(),
    showEnquiries ? listEnquiries() : Promise.resolve([]),
    showEnquiries
      ? countAdmissionApplications()
      : Promise.resolve({ NEW: 0, total: 0 }),
  ]);

  const newEnquiries = enquiries.filter((item) => item.status === "NEW");
  const newAdmissions = admissionInbox.NEW;
  const contacted = enquiries.filter((item) => item.status === "CONTACTED");
  const activeTeam = content.team.filter((item) => item.active !== false).length;
  const activeResults = content.results.filter((item) => item.active !== false).length;
  const publishedPosts = content.blog.filter((item) => item.active !== false);
  const draftPosts = content.blog.filter((item) => item.active === false);
  const publishedNews = content.news.filter((item) => item.active !== false);

  const visibleCollections = collections.filter((collection) =>
    canManageCollection(user.role, collection.id),
  );

  const latestPosts = [...publishedPosts]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Control room · ${roleLabels[user.role]}`}
        title="Academy overview"
        description={`Signed in as ${user.name}. ${roleDescriptions[user.role]} Everything you publish here appears on the public page immediately.`}
        actions={
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 px-4 text-[12.5px] font-semibold text-ink transition hover:border-ink"
          >
            View public site
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      {showEnquiries && (newEnquiries.length > 0 || newAdmissions > 0) ? (
        <div
          role="status"
          className="flex flex-col gap-3 rounded-xl border border-olive/30 bg-olive/[0.07] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
            <p className="text-[12.5px] leading-relaxed text-ink">
              <span className="font-semibold">New submissions waiting.</span>{" "}
              {newEnquiries.length} new enquir{newEnquiries.length === 1 ? "y" : "ies"} and{" "}
              {newAdmissions} admission form{newAdmissions === 1 ? "" : "s"} have not been
              contacted yet.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 pl-6 sm:pl-0">
            <Link
              href="/admin/enquiries"
              className="inline-flex h-8 items-center rounded-full bg-olive px-3.5 text-[11.5px] font-semibold text-white transition hover:bg-ink"
            >
              Open enquiries
            </Link>
            <Link
              href="/admin/admissions"
              className="inline-flex h-8 items-center rounded-full border border-ink/20 px-3.5 text-[11.5px] font-semibold text-ink transition hover:border-ink"
            >
              Admission forms
            </Link>
          </div>
        </div>
      ) : null}

      {searchParams.error === "forbidden" ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-700/25 bg-amber-50 px-4 py-3 text-[12.5px] leading-relaxed text-amber-900"
        >
          Your role ({roleLabels[user.role]}) does not have access to that section. Ask the Super
          Admin if you need it added.
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {showEnquiries ? (
          <>
            <StatCard
              label="New enquiries"
              value={newEnquiries.length}
              hint={`${enquiries.length} total in the inbox`}
              icon={<Inbox className="h-4 w-4" aria-hidden="true" />}
              accent
            />
            <StatCard
              label="Admission forms"
              value={newAdmissions}
              hint={`${admissionInbox.total} total received`}
              icon={<FileCheck2 className="h-4 w-4" aria-hidden="true" />}
            />
            <StatCard
              label="Follow-up in progress"
              value={contacted.length}
              hint="Marked as contacted"
              icon={<UsersRound className="h-4 w-4" aria-hidden="true" />}
            />
          </>
        ) : (
          <>
            <StatCard
              label="Published articles"
              value={publishedPosts.length}
              hint={`${draftPosts.length} in draft`}
              icon={<FileText className="h-4 w-4" aria-hidden="true" />}
              accent
            />
            <StatCard
              label="News notices"
              value={publishedNews.length}
              hint="Live on the News page"
              icon={<Megaphone className="h-4 w-4" aria-hidden="true" />}
            />
          </>
        )}

        {showEnquiries ? (
          <>
            <StatCard
              label="Team appointments"
              value={activeTeam}
              hint="Published profiles"
              icon={<UsersRound className="h-4 w-4" aria-hidden="true" />}
            />
            <StatCard
              label="Verified results"
              value={activeResults}
              hint={activeResults === 0 ? "None published yet" : "Published records"}
              icon={<Trophy className="h-4 w-4" aria-hidden="true" />}
            />
          </>
        ) : (
          <>
            <StatCard
              label="Drafts waiting"
              value={draftPosts.length}
              hint="Hidden from the public Blog page"
              icon={<FileText className="h-4 w-4" aria-hidden="true" />}
            />
            <StatCard
              label="Pinned notices"
              value={publishedNews.filter((item) => item.pinned).length}
              hint="Held above newer notices"
              icon={<Megaphone className="h-4 w-4" aria-hidden="true" />}
            />
          </>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <Panel
          className="lg:col-span-7"
          title={showEnquiries ? "Latest enquiries" : "Recently published articles"}
          description={
            showEnquiries
              ? "Submitted through the admission form. Personal details stay inside the admin panel."
              : "The newest articles currently live on the Blog page."
          }
          actions={
            showEnquiries ? (
              <Link
                href="/admin/enquiries"
                className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive hover:text-ink"
              >
                Open inbox <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/admin/content/blog"
                className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-olive hover:text-ink"
              >
                Manage blog <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            )
          }
          bodyClassName="p-0"
        >
          {showEnquiries ? (
            enquiries.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="font-display text-[14px] font-semibold text-ink">No enquiries yet.</p>
                <p className="mt-1 text-[12.5px] text-ink/50">
                  Submissions from the admission form appear here automatically.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-ink/[0.07]">
                {enquiries.slice(0, 5).map((enquiry) => (
                  <li key={enquiry.id} className="flex items-start justify-between gap-4 px-5 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-ink">
                        {enquiry.studentName}
                      </p>
                      <p className="mt-0.5 truncate text-[11.5px] text-ink/45">
                        {enquiry.exam} · {enquiry.program}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                        enquiry.status === "NEW"
                          ? "border-olive/30 bg-olive/[0.08] text-olive"
                          : enquiry.status === "CONTACTED"
                            ? "border-ink/15 bg-paper text-ink/60"
                            : "border-ink/10 text-ink/35"
                      }`}
                    >
                      {enquiry.status}
                    </span>
                  </li>
                ))}
              </ul>
            )
          ) : latestPosts.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="font-display text-[14px] font-semibold text-ink">Nothing published yet.</p>
              <p className="mt-1 text-[12.5px] text-ink/50">
                Write the first article and publish it from the Blog collection.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-ink/[0.07]">
              {latestPosts.map((post) => (
                <li key={post.id} className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-ink">{post.title}</p>
                    <p className="mt-0.5 truncate text-[11.5px] text-ink/45">
                      {post.category} · {post.date}
                    </p>
                  </div>
                  <Link
                    href={`/admin/content/blog/${post.id}`}
                    className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-olive hover:text-ink"
                  >
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          className="lg:col-span-5"
          title="Content status"
          description="Sections your role can edit, and what is live on the public site."
          bodyClassName="p-3"
        >
          <ul className="space-y-1">
            {visibleCollections.map((collection) => {
              const Icon = icons[collection.id];
              const rows = content[collection.id] as unknown as Array<{ active?: boolean }>;
              const live = rows.filter((row) => row.active !== false).length;
              return (
                <li key={collection.id}>
                  <Link
                    href={`/admin/content/${collection.id}`}
                    className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-paper"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-ink">
                      {collection.label}
                    </span>
                    <span className="font-mono text-[10px] text-ink/40">
                      {live}/{rows.length}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
          <div>
            <p className="font-display text-[14px] font-semibold uppercase tracking-wide text-ink">
              Publishing rule
            </p>
            <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-ink/50">
              Publish a result only where a recommendation letter, merit-list entry or joining letter
              is held and the candidate has consented. Publish a facility only once it is available to
              a batch. A blog article carries an author role line; a notice carries a date.
            </p>
          </div>
        </div>
        {canManageCollection(user.role, "results") ? (
          <Link
            href="/admin/content/results"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-olive px-4 text-[12.5px] font-semibold text-white transition hover:bg-ink"
          >
            Manage results
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/admin/content/blog"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-olive px-4 text-[12.5px] font-semibold text-white transition hover:bg-ink"
          >
            Write an article
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
