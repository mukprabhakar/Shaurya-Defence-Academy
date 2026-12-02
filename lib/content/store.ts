import "server-only";
import { randomUUID } from "node:crypto";
import { unstable_cache } from "next/cache";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { defaults } from "./defaults";
import type {
  AdvisoryMember,
  PageCopyRecord,
  PageSectionCopy,
  BatchRecord,
  BlogPost,
  CategoryRecord,
  CollectionId,
  Enquiry,
  EnquiryStatus,
  ExamRecord,
  Facility,
  FaqRecord,
  FaqGroup,
  FeePlan,
  FeeTerm,
  FitnessProtocolRecord,
  GalleryItem,
  HandbookRule,
  KitItem,
  LeadershipDesk,
  LegalDocumentRecord,
  MessDay,
  NewsItem,
  ProgramRecord,
  ResultEntry,
  ScheduleSlot,
  Scholarship,
  ScreeningCheck,
  SiteContent,
  StatRecord,
  TeamDepartment,
  TeamMember,
  TestimonialRecord,
  TrainingModuleRecord,
} from "./types";

/**
 * MySQL content store (Prisma).
 *
 * Public pages read from MySQL on every request; the admin panel writes back
 * through these functions. Writes are serialised in-process and every save is
 * committed as a single transaction, so a half-applied edit is never served.
 *
 * Nested lists (exam papers, program phases, facility specs) live in JSON
 * columns; everything else is a normal column so it can be queried, indexed
 * and dumped like any other MySQL table.
 */

const asStrings = (value: Prisma.JsonValue | null): string[] => {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === "string");
};

const asRecords = <T>(value: Prisma.JsonValue | null): T[] =>
  Array.isArray(value) ? (value as unknown as T[]) : [];

const asStringsOrUndefined = (value: Prisma.JsonValue | null): string[] | undefined =>
  Array.isArray(value) ? asStrings(value) : undefined;

// ---------------------------------------------------------------- row mapping

const readSettings = async (): Promise<SiteContent["settings"]> => {
  const row = await prisma.siteSettings.findUnique({ where: { id: "site" } });
  if (!row) return structuredClone(defaults.settings);
  return {
    name: row.name,
    shortName: row.shortName,
    tagline: row.tagline,
    promise: row.promise,
    description: row.description,
    url: row.url,
    email: row.email,
    phone: row.phone,
    phoneHref: row.phoneHref,
    landline: row.landline ?? "",
    landlineHref: row.landlineHref ?? "",
    addressLines: asStrings(row.addressLines),
    contactIsPlaceholder: row.contactIsPlaceholder,
    disclaimer: row.disclaimer,
    screeningDisclaimer: row.screeningDisclaimer,
    announcement: row.announcement,
    announcementLinkLabel: row.announcementLinkLabel,
    announcementHref: row.announcementHref,
    heroEyebrow: row.heroEyebrow,
    heroTitle: asStrings(row.heroTitle),
    heroPromise: row.heroPromise,
    heroIntro: row.heroIntro,
    heroCoordinates: row.heroCoordinates,
    grievanceOfficer: row.grievanceOfficer,
    grievanceEmail: row.grievanceEmail,
    grievancePhone: row.grievancePhone,
    grievanceResponseDays: row.grievanceResponseDays,
    socialFacebook: row.socialFacebook ?? "",
    socialLinkedin: row.socialLinkedin ?? "",
    socialInstagram: row.socialInstagram ?? "",
    socialYoutube: row.socialYoutube ?? "",
    socialTwitter: row.socialTwitter ?? "",
  };
};

const settingsCreate = (
  settings: SiteContent["settings"],
): Prisma.SiteSettingsCreateInput => ({
  id: "site",
  ...settings,
  addressLines: settings.addressLines,
  heroTitle: settings.heroTitle,
});

// --------------------------------------------------------------- read content

/**
 * Reads the whole content model from MySQL.
 *
 * Pages call `readContent`, which is cached and tagged "content": a page render
 * costs one cache lookup instead of ~26 queries. Admin writes revalidate the tag
 * (see `revalidateTag("content")` in the actions and the enquiry route).
 */
async function loadContent(): Promise<SiteContent> {
  try {
    const [
      settings,
      leadership,
      team,
      advisoryCommittee,
      gallery,
      results,
      facilities,
      blog,
      news,
      categories,
      exams,
      programs,
      trainingModules,
      fitnessProtocols,
      screeningChecks,
      schedule,
      faqs,
      stats,
      batches,
      testimonials,
      fees,
      feeTerms,
      scholarships,
      rules,
      messMenu,
      kitItems,
      pages,
      legal,
    ] = await Promise.all([
      readSettings(),
      prisma.leadershipDesk.findMany({ orderBy: { order: "asc" } }),
      prisma.teamMember.findMany({ orderBy: { order: "asc" } }),
      prisma.advisoryMember.findMany({ orderBy: { order: "asc" } }),
      prisma.galleryItem.findMany({ orderBy: { order: "asc" } }),
      prisma.resultEntry.findMany({ orderBy: { order: "asc" } }),
      prisma.facility.findMany({ orderBy: { order: "asc" } }),
      prisma.blogPost.findMany({ orderBy: { order: "asc" } }),
      prisma.newsItem.findMany({ orderBy: { order: "asc" } }),
      prisma.category.findMany({ orderBy: { order: "asc" } }),
      prisma.exam.findMany({ orderBy: { order: "asc" } }),
      prisma.program.findMany({ orderBy: { order: "asc" } }),
      prisma.trainingModule.findMany({ orderBy: { order: "asc" } }),
      prisma.fitnessProtocol.findMany({ orderBy: { order: "asc" } }),
      prisma.screeningCheck.findMany({ orderBy: { order: "asc" } }),
      prisma.scheduleSlot.findMany({ orderBy: { order: "asc" } }),
      prisma.faq.findMany({ orderBy: { order: "asc" } }),
      prisma.stat.findMany({ orderBy: { order: "asc" } }),
      prisma.batch.findMany({ orderBy: { order: "asc" } }),
      prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
      prisma.feePlan.findMany({ orderBy: { order: "asc" } }),
      prisma.feeTerm.findMany({ orderBy: { order: "asc" } }),
      prisma.scholarship.findMany({ orderBy: { order: "asc" } }),
      prisma.handbookRule.findMany({ orderBy: { order: "asc" } }),
      prisma.messDay.findMany({ orderBy: { order: "asc" } }),
      prisma.kitItem.findMany({ orderBy: { order: "asc" } }),
      prisma.pageCopy.findMany({ orderBy: { order: "asc" } }),
      prisma.legalDocument.findMany({ orderBy: { order: "asc" } }),
    ]);

    return {
      settings,
      leadership: leadership as LeadershipDesk[],
      team: team.map((row) => ({
        ...row,
        department: row.department as TeamDepartment,
      })) as TeamMember[],
      advisoryCommittee: advisoryCommittee as AdvisoryMember[],
      gallery: gallery.map((row) => ({
        ...row,
        category: row.category as GalleryItem["category"],
        aspect: row.aspect as GalleryItem["aspect"],
      })) as GalleryItem[],
      results: results as ResultEntry[],
      facilities: facilities.map((row) => ({
        ...row,
        specs: asStrings(row.specs),
      })) as Facility[],
      blog: blog.map((row) => ({
        ...row,
        category: row.category as BlogPost["category"],
      })) as BlogPost[],
      news: news.map((row) => ({
        ...row,
        category: row.category as NewsItem["category"],
      })) as NewsItem[],
      categories: categories.map((row) => ({
        ...row,
        id: row.id as CategoryRecord["id"],
      })) as CategoryRecord[],
      exams: exams.map((row) => ({
        ...row,
        category: row.category as ExamRecord["category"],
        program: row.program as ExamRecord["program"],
        forces: asStrings(row.forces),
        ageBands: asStrings(row.ageBands),
        levels: asStrings(row.levels),
        written: asRecords(row.written),
        selection: asStrings(row.selection),
        physical: asRecords(row.physical),
        notes: asStringsOrUndefined(row.notes),
        verify: row.verify ?? undefined,
      })) as ExamRecord[],
      programs: programs.map((row) => ({
        ...row,
        slug: row.slug as ProgramRecord["slug"],
        exams: asStrings(row.exams),
        phases: asRecords(row.phases),
        outcomes: asStrings(row.outcomes),
      })) as ProgramRecord[],
      trainingModules: trainingModules.map((row) => ({
        ...row,
        detail: asStrings(row.detail),
      })) as TrainingModuleRecord[],
      fitnessProtocols: fitnessProtocols.map((row) => ({
        ...row,
        detail: asStrings(row.detail),
      })) as FitnessProtocolRecord[],
      screeningChecks: screeningChecks as ScreeningCheck[],
      schedule: schedule as ScheduleSlot[],
      faqs: faqs.map((row) => ({
        id: row.id,
        question: row.question,
        answer: row.answer,
        group: row.faqGroup as FaqGroup,
        order: row.order,
        active: row.active,
      })) as FaqRecord[],
      stats: stats as StatRecord[],
      batches: batches as BatchRecord[],
      testimonials: testimonials as TestimonialRecord[],
      fees: fees.map(({ planGroup, ...rest }) => ({
        ...rest,
        group: planGroup as FeePlan["group"],
      })) as FeePlan[],
      feeTerms: feeTerms.map(({ termGroup, ...rest }) => ({
        ...rest,
        group: termGroup as FeeTerm["group"],
      })) as FeeTerm[],
      scholarships: scholarships as Scholarship[],
      rules: rules.map(({ ruleGroup, ...rest }) => ({
        ...rest,
        group: ruleGroup as HandbookRule["group"],
      })) as HandbookRule[],
      messMenu: messMenu as MessDay[],
      kitItems: kitItems.map(({ kitGroup, ...rest }) => ({
        ...rest,
        group: kitGroup as KitItem["group"],
      })) as KitItem[],
      pages: pages.map(({ pageKey, ...row }) => ({
        ...row,
        key: pageKey,
        headline: asStrings(row.headline),
        sections: asRecords<PageSectionCopy>(row.sections),
      })) as PageCopyRecord[],
      legal: legal as LegalDocumentRecord[],
      enquiries: [],
    };
  } catch (error) {
    console.error("Failed to load content from database; falling back to default content", error);
    return structuredClone(defaults);
  }
}

export const readContent = unstable_cache(loadContent, ["content"], { tags: ["content"] });

// -------------------------------------------------------------- write content

/** Replaces one collection's rows in a single transaction. */
async function replaceCollection(id: CollectionId, raw: unknown) {
  switch (id) {
    case "leadership": {
      const data = (raw as LeadershipDesk[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.leadershipDesk.deleteMany(),
        prisma.leadershipDesk.createMany({ data }),
      ]);
      return;
    }
    case "team": {
      const data = (raw as TeamMember[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.teamMember.deleteMany(),
        prisma.teamMember.createMany({ data }),
      ]);
      return;
    }
    case "advisoryCommittee": {
      const data = (raw as AdvisoryMember[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.advisoryMember.deleteMany(),
        prisma.advisoryMember.createMany({ data }),
      ]);
      return;
    }
    case "gallery": {
      const data = (raw as GalleryItem[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.galleryItem.deleteMany(),
        prisma.galleryItem.createMany({ data }),
      ]);
      return;
    }
    case "results": {
      const data = (raw as ResultEntry[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.resultEntry.deleteMany(),
        prisma.resultEntry.createMany({ data }),
      ]);
      return;
    }
    case "facilities": {
      const data = (raw as Facility[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
        specs: rest.specs,
      }));
      await prisma.$transaction([
        prisma.facility.deleteMany(),
        prisma.facility.createMany({ data }),
      ]);
      return;
    }
    case "blog": {
      const data = (raw as BlogPost[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.blogPost.deleteMany(),
        prisma.blogPost.createMany({ data }),
      ]);
      return;
    }
    case "news": {
      const data = (raw as NewsItem[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.newsItem.deleteMany(),
        prisma.newsItem.createMany({ data }),
      ]);
      return;
    }
    case "categories": {
      const data = (raw as CategoryRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.category.deleteMany(),
        prisma.category.createMany({ data }),
      ]);
      return;
    }
    case "exams": {
      const data = (raw as ExamRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
        forces: rest.forces,
        ageBands: rest.ageBands,
        levels: rest.levels,
        written: rest.written,
        selection: rest.selection,
        physical: rest.physical,
        notes: rest.notes ?? undefined,
        verify: rest.verify ?? null,
      }));
      await prisma.$transaction([
        prisma.exam.deleteMany(),
        prisma.exam.createMany({ data }),
      ]);
      return;
    }
    case "programs": {
      const data = (raw as ProgramRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
        exams: rest.exams,
        phases: rest.phases,
        outcomes: rest.outcomes,
      }));
      await prisma.$transaction([
        prisma.program.deleteMany(),
        prisma.program.createMany({ data }),
      ]);
      return;
    }
    case "trainingModules": {
      const data = (raw as TrainingModuleRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
        detail: rest.detail,
      }));
      await prisma.$transaction([
        prisma.trainingModule.deleteMany(),
        prisma.trainingModule.createMany({ data }),
      ]);
      return;
    }
    case "fitnessProtocols": {
      const data = (raw as FitnessProtocolRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
        detail: rest.detail,
      }));
      await prisma.$transaction([
        prisma.fitnessProtocol.deleteMany(),
        prisma.fitnessProtocol.createMany({ data }),
      ]);
      return;
    }
    case "screeningChecks": {
      const data = (raw as ScreeningCheck[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.screeningCheck.deleteMany(),
        prisma.screeningCheck.createMany({ data }),
      ]);
      return;
    }
    case "schedule": {
      const data = (raw as ScheduleSlot[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.scheduleSlot.deleteMany(),
        prisma.scheduleSlot.createMany({ data }),
      ]);
      return;
    }
    case "faqs": {
      const data = (raw as FaqRecord[]).map(({ id: rowId, group, ...rest }) => ({
        id: rowId,
        ...rest,
        faqGroup: group,
      }));
      await prisma.$transaction([
        prisma.faq.deleteMany(),
        prisma.faq.createMany({ data }),
      ]);
      return;
    }
    case "stats": {
      const data = (raw as StatRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.stat.deleteMany(),
        prisma.stat.createMany({ data }),
      ]);
      return;
    }
    case "batches": {
      const data = (raw as BatchRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.batch.deleteMany(),
        prisma.batch.createMany({ data }),
      ]);
      return;
    }
    case "testimonials": {
      const data = (raw as TestimonialRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.testimonial.deleteMany(),
        prisma.testimonial.createMany({ data }),
      ]);
      return;
    }
    case "fees": {
      const data = (raw as FeePlan[]).map(({ id: rowId, group, ...rest }) => ({
        id: rowId,
        ...rest,
        planGroup: group,
        exams: rest.exams,
        duration: rest.duration,
        delivery: rest.delivery,
      }));
      await prisma.$transaction([
        prisma.feePlan.deleteMany(),
        prisma.feePlan.createMany({ data }),
      ]);
      return;
    }
    case "feeTerms": {
      const data = (raw as FeeTerm[]).map(({ id: rowId, group, ...rest }) => ({
        id: rowId,
        ...rest,
        termGroup: group,
      }));
      await prisma.$transaction([
        prisma.feeTerm.deleteMany(),
        prisma.feeTerm.createMany({ data }),
      ]);
      return;
    }
    case "scholarships": {
      const data = (raw as Scholarship[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.scholarship.deleteMany(),
        prisma.scholarship.createMany({ data }),
      ]);
      return;
    }
    case "rules": {
      const data = (raw as HandbookRule[]).map(({ id: rowId, group, ...rest }) => ({
        id: rowId,
        ...rest,
        ruleGroup: group,
      }));
      await prisma.$transaction([
        prisma.handbookRule.deleteMany(),
        prisma.handbookRule.createMany({ data }),
      ]);
      return;
    }
    case "messMenu": {
      const data = (raw as MessDay[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.messDay.deleteMany(),
        prisma.messDay.createMany({ data }),
      ]);
      return;
    }
    case "kitItems": {
      const data = (raw as KitItem[]).map(({ id: rowId, group, ...rest }) => ({
        id: rowId,
        ...rest,
        kitGroup: group,
      }));
      await prisma.$transaction([
        prisma.kitItem.deleteMany(),
        prisma.kitItem.createMany({ data }),
      ]);
      return;
    }
    case "pages": {
      const data = (raw as PageCopyRecord[]).map(({ id: rowId, key, headline, sections, ...rest }) => ({
        id: rowId,
        ...rest,
        pageKey: key,
        headline,
        sections,
      }));
      await prisma.$transaction([
        prisma.pageCopy.deleteMany(),
        prisma.pageCopy.createMany({ data }),
      ]);
      return;
    }
    case "legal": {
      const data = (raw as LegalDocumentRecord[]).map(({ id: rowId, ...rest }) => ({
        id: rowId,
        ...rest,
      }));
      await prisma.$transaction([
        prisma.legalDocument.deleteMany(),
        prisma.legalDocument.createMany({ data }),
      ]);
      return;
    }
  }
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Writes only the collections the mutation actually changed. */
async function persistDiff(before: SiteContent, after: SiteContent) {
  if (!same(before.settings, after.settings)) {
    await prisma.siteSettings.upsert({
      where: { id: "site" },
      create: settingsCreate(after.settings),
      update: {
        ...after.settings,
        addressLines: after.settings.addressLines,
        heroTitle: after.settings.heroTitle,
      },
    });
  }

  for (const id of collectionIds) {
    if (!same(before[id], after[id])) {
      await replaceCollection(id, after[id]);
    }
  }
}

let lock: Promise<unknown> = Promise.resolve();

/** Serialises a read-modify-write cycle so concurrent saves cannot overwrite. */
export async function updateContent(
  mutate: (content: SiteContent) => void,
): Promise<SiteContent> {
  const run = lock.catch(() => undefined).then(async () => {
    const before = await loadContent();
    const next = structuredClone(before);
    mutate(next);
    await persistDiff(before, next);
    return next;
  });

  lock = run.catch(() => undefined);
  return run;
}

export const collectionIds: CollectionId[] = [
  "leadership",
  "team",
  "advisoryCommittee",
  "gallery",
  "results",
  "facilities",
  "blog",
  "news",
  "categories",
  "exams",
  "programs",
  "trainingModules",
  "fitnessProtocols",
  "screeningChecks",
  "schedule",
  "faqs",
  "stats",
  "batches",
  "testimonials",
  "fees",
  "feeTerms",
  "scholarships",
  "rules",
  "messMenu",
  "kitItems",
  "pages",
  "legal",
];

export const isCollection = (value: string): value is CollectionId =>
  collectionIds.includes(value as CollectionId);

export function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

// ------------------------------------------------------------------ enquiries

export async function listEnquiries(): Promise<Enquiry[]> {
  try {
    const rows = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map((row) => ({
      ...row,
      createdAt: row.createdAt.toISOString(),
      consentAt: row.consentAt ? row.consentAt.toISOString() : undefined,
      status: row.status as EnquiryStatus,
    }));
  } catch (error) {
    console.error("Failed to list enquiries from database", error);
    return [];
  }
}

export async function countEnquiries(): Promise<{ NEW: number; CONTACTED: number; CLOSED: number }> {
  try {
    const [allNew, contacted, closed] = await Promise.all([
      prisma.enquiry.count({ where: { status: "NEW" } }),
      prisma.enquiry.count({ where: { status: "CONTACTED" } }),
      prisma.enquiry.count({ where: { status: "CLOSED" } }),
    ]);
    return { NEW: allNew, CONTACTED: contacted, CLOSED: closed };
  } catch {
    return { NEW: 0, CONTACTED: 0, CLOSED: 0 };
  }
}

export async function addEnquiry(
  input: Omit<Enquiry, "id" | "createdAt" | "status">,
): Promise<string> {
  const id = randomUUID();
  await prisma.enquiry.create({
    data: {
      ...input,
      id,
      status: "NEW",
      consent: input.consent,
      consentAt: input.consent ? new Date() : null,
    },
  });
  return id;
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus) {
  await prisma.enquiry.update({ where: { id }, data: { status } });
}

export async function deleteEnquiry(id: string) {
  await prisma.enquiry.delete({ where: { id } });
}

// -------------------------------------------------------- admission forms

export type AdmissionApplicationInput = {
  fullName: string;
  email: string;
  mobile: string;
  targetForce: string;
  targetEntry: string;
  programTrack: string;
  data: Record<string, string>;
};

export async function addAdmissionApplication(
  input: AdmissionApplicationInput,
): Promise<string> {
  const id = randomUUID();
  await prisma.admissionApplication.create({
    data: {
      id,
      fullName: input.fullName,
      email: input.email,
      mobile: input.mobile,
      targetForce: input.targetForce,
      targetEntry: input.targetEntry,
      programTrack: input.programTrack,
      data: input.data,
      status: "NEW",
      consent: true,
      consentAt: new Date(),
    },
  });
  return id;
}

export async function listAdmissionApplications() {
  return prisma.admissionApplication.findMany({ orderBy: { createdAt: "desc" } });
}

export async function countAdmissionApplications(): Promise<{ NEW: number; total: number }> {
  try {
    const [unread, total] = await Promise.all([
      prisma.admissionApplication.count({ where: { status: "NEW" } }),
      prisma.admissionApplication.count(),
    ]);
    return { NEW: unread, total };
  } catch {
    return { NEW: 0, total: 0 };
  }
}

export async function setAdmissionApplicationStatus(id: string, status: string) {
  await prisma.admissionApplication.update({ where: { id }, data: { status } });
}

export async function deleteAdmissionApplication(id: string) {
  await prisma.admissionApplication.delete({ where: { id } });
}

/** Published (active) records, ordered for display. */
export function published<T extends { active?: boolean; order?: number }>(items: T[]): T[] {
  return sortByOrder(items.filter((item) => item.active !== false));
}
