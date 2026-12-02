import { NextResponse } from "next/server";
import { byNewest } from "@/lib/content/presentation";
import { published, readContent } from "@/lib/content/store";
import { campusLocation } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * GEO / AI-crawler summary document (`/llms.txt`) following the llms.txt convention.
 * Gives Gemini, ChatGPT, Perplexity, and Claude an authoritative, plain-text index
 * of Aharada Defence Academy's programs, exams, location, and guidance pages.
 */
export async function GET() {
  const content = await readContent();
  const { settings } = content;
  const base = settings.url.replace(/\/$/, "");
  const address = settings.addressLines.filter(Boolean).join(", ");

  const programs = published(content.programs);
  const exams = published(content.exams);
  const blogs = byNewest(published(content.blog)).slice(0, 12);
  const faqs = published(content.faqs).slice(0, 10);

  const lines: string[] = [
    `# ${settings.name}`,
    "",
    `> ${settings.description}`,
    "",
    "## Academy Identity & Contact",
    `- Official Website: ${base}`,
    `- Hindi Overview: ${base}/hi`,
    `- Campus Address: ${address}`,
    `- Campus Coordinates: ${campusLocation.dms} (${campusLocation.latitude}, ${campusLocation.longitude})`,
    `- Google Maps Pin: ${campusLocation.mapSearchUrl}`,
    `- Admissions Phone: ${settings.phone}${settings.landline ? ` / ${settings.landline}` : ""}`,
    `- Admissions Email: ${settings.email}`,
    `- Geographic Service Area: Meerut, Hapur, Ghaziabad, Modinagar, Bulandshahr, Baghpat, Muzaffarnagar, Western Uttar Pradesh, Delhi NCR, and pan-India residential candidates.`,
    `- Policy Note: ${settings.disclaimer}`,
    "",
    "## Core Pages",
    `- [Home](${base}/): Overview of training tracks, batches, and FAQs`,
    `- [About the Academy](${base}/about): Campus leadership, methodology, and training standards`,
    `- [Advisory Committee](${base}/advisory-committee): Defence and government advisory committee`,
    `- [Examinations Directory](${base}/exams): Eligibility, age limits, syllabus, and selection stages`,
    `- [Eligibility Calculator](${base}/eligibility-calculator): Check eligible defence entries by DOB and qualification`,
    `- [Training Programs](${base}/programs): Foundation, Officer, Soldier/Police, and SSB capsule batches`,
    `- [Physical Training](${base}/physical-training): Ground conditioning, track, obstacle course, and screening checks`,
    `- [Fees & Scholarships](${base}/fees): Day-scholar and residential fee bands, instalments, and concessions`,
    `- [Admission & Enquiry](${base}/admission): Admission steps and counselling form`,
    `- [Results](${base}/results): Verified selection records`,
    `- [Blog](${base}/blog): Guidance articles on defence preparation`,
    `- [News & Notices](${base}/news): Academy announcements and admission notices`,
    "",
    "## Training Programs",
    ...programs.map((program) => `- **${program.title}**: ${program.summary} (${base}/programs)`),
    "",
    "## Examinations Covered",
    ...exams.map(
      (exam) =>
        `- [${exam.name}](${base}/exams/${exam.slug}): Age ${exam.age}; Qualification ${exam.qualification}.`,
    ),
    "",
    "## Guidance Articles",
    ...blogs.map(
      (post) => `- [${post.title}](${base}/blog/${post.slug}): ${post.excerpt}`,
    ),
    "",
    "## Frequently Asked Questions",
    ...faqs.flatMap((faq) => [`- **Q: ${faq.question}**`, `  A: ${faq.answer}`]),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
