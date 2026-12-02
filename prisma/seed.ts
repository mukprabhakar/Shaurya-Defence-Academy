/**
 * Seeds MySQL with the academy's default content.
 *
 *   npm run db:seed          # seeds only when the database is empty
 *   npm run db:seed -- --force   # wipes content tables and reseeds
 *
 * Enquiries are never touched by this script.
 */

import { PrismaClient } from "@prisma/client";
import { defaults } from "../lib/content/defaults";

const prisma = new PrismaClient();
const force = process.argv.includes("--force");

async function main() {
  const existing = await prisma.exam.count();
  const settings = await prisma.siteSettings.findUnique({ where: { id: "site" } });

  if ((existing > 0 || settings) && !force) {
    console.log(
      `Database already has content (${existing} exams). Use "npm run db:seed -- --force" to reset it.`,
    );
    return;
  }

  if (force) {
    await prisma.$transaction([
      prisma.leadershipDesk.deleteMany(),
      prisma.teamMember.deleteMany(),
      prisma.advisoryMember.deleteMany(),
      prisma.galleryItem.deleteMany(),
      prisma.resultEntry.deleteMany(),
      prisma.facility.deleteMany(),
      prisma.blogPost.deleteMany(),
      prisma.newsItem.deleteMany(),
      prisma.category.deleteMany(),
      prisma.exam.deleteMany(),
      prisma.program.deleteMany(),
      prisma.trainingModule.deleteMany(),
      prisma.fitnessProtocol.deleteMany(),
      prisma.screeningCheck.deleteMany(),
      prisma.scheduleSlot.deleteMany(),
      prisma.faq.deleteMany(),
      prisma.stat.deleteMany(),
      prisma.batch.deleteMany(),
      prisma.testimonial.deleteMany(),
      prisma.feePlan.deleteMany(),
      prisma.feeTerm.deleteMany(),
      prisma.scholarship.deleteMany(),
      prisma.handbookRule.deleteMany(),
      prisma.messDay.deleteMany(),
      prisma.kitItem.deleteMany(),
      prisma.pageCopy.deleteMany(),
      prisma.legalDocument.deleteMany(),
    ]);
  }

  const s = defaults.settings;
  await prisma.siteSettings.upsert({
    where: { id: "site" },
    create: { id: "site", ...s, addressLines: s.addressLines, heroTitle: s.heroTitle },
    update: { ...s, addressLines: s.addressLines, heroTitle: s.heroTitle },
  });

  await prisma.leadershipDesk.createMany({ data: defaults.leadership });
  await prisma.teamMember.createMany({ data: defaults.team });
  if (defaults.advisoryCommittee.length > 0) {
    await prisma.advisoryMember.createMany({ data: defaults.advisoryCommittee });
  }
  await prisma.galleryItem.createMany({ data: defaults.gallery });
  await prisma.resultEntry.createMany({ data: defaults.results });
  await prisma.facility.createMany({
    data: defaults.facilities.map((item) => ({ ...item, specs: item.specs })),
  });
  await prisma.blogPost.createMany({ data: defaults.blog });
  await prisma.newsItem.createMany({ data: defaults.news });
  await prisma.category.createMany({ data: defaults.categories });
  await prisma.exam.createMany({
    data: defaults.exams.map((item) => ({
      ...item,
      forces: item.forces,
      ageBands: item.ageBands,
      levels: item.levels,
      written: item.written,
      selection: item.selection,
      physical: item.physical,
      notes: item.notes ?? undefined,
      verify: item.verify ?? null,
    })),
  });
  await prisma.program.createMany({
    data: defaults.programs.map((item) => ({
      ...item,
      exams: item.exams,
      phases: item.phases,
      outcomes: item.outcomes,
    })),
  });
  await prisma.trainingModule.createMany({
    data: defaults.trainingModules.map((item) => ({ ...item, detail: item.detail })),
  });
  await prisma.fitnessProtocol.createMany({
    data: defaults.fitnessProtocols.map((item) => ({ ...item, detail: item.detail })),
  });
  await prisma.screeningCheck.createMany({ data: defaults.screeningChecks });
  await prisma.scheduleSlot.createMany({ data: defaults.schedule });
  await prisma.faq.createMany({
    data: defaults.faqs.map(({ group, ...rest }) => ({ ...rest, faqGroup: group })),
  });
  await prisma.stat.createMany({ data: defaults.stats });
  await prisma.batch.createMany({ data: defaults.batches });
  await prisma.testimonial.createMany({ data: defaults.testimonials });
  await prisma.feePlan.createMany({
    data: defaults.fees.map(({ group, id, order, active, ...rest }) => ({
      ...rest,
      id,
      order,
      active,
      planGroup: group,
    })),
  });
  await prisma.feeTerm.createMany({
    data: defaults.feeTerms.map(({ group, ...rest }) => ({ ...rest, termGroup: group })),
  });
  await prisma.scholarship.createMany({ data: defaults.scholarships });
  await prisma.handbookRule.createMany({
    data: defaults.rules.map(({ group, ...rest }) => ({ ...rest, ruleGroup: group })),
  });
  await prisma.messDay.createMany({ data: defaults.messMenu });
  await prisma.kitItem.createMany({
    data: defaults.kitItems.map(({ group, ...rest }) => ({ ...rest, kitGroup: group })),
  });
  await prisma.pageCopy.createMany({
    data: defaults.pages.map(({ key, ...rest }) => ({ ...rest, pageKey: key })),
  });
  await prisma.legalDocument.createMany({ data: defaults.legal });

  const counts = {
    exams: await prisma.exam.count(),
    programs: await prisma.program.count(),
    faqs: await prisma.faq.count(),
    team: await prisma.teamMember.count(),
    gallery: await prisma.galleryItem.count(),
    batches: await prisma.batch.count(),
    fees: await prisma.feePlan.count(),
    rules: await prisma.handbookRule.count(),
    messDays: await prisma.messDay.count(),
    kitItems: await prisma.kitItem.count(),
    pages: await prisma.pageCopy.count(),
    legal: await prisma.legalDocument.count(),
  };
  console.log("Seeded MySQL:", counts);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
