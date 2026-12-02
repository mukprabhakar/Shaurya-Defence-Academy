import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { NewsTicker } from "@/components/home/NewsTicker";
import { AcademyIntro } from "@/components/home/AcademyIntro";
import { ExamFamilies } from "@/components/home/ExamFamilies";
import { ProgramTracks } from "@/components/home/ProgramTracks";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Achievements, Batches, Testimonials } from "@/components/home/ProofSections";
import { AdvisoryBoard } from "@/components/home/AdvisoryBoard";
import { FaqSection } from "@/components/home/FaqSection";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { published, readContent } from "@/lib/content/store";
import type { NewsItem } from "@/lib/content/types";
import { buildPageMetadata, jsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readContent();
  const title = `${settings.name} — ${settings.tagline}`;

  return buildPageMetadata({
    title,
    absoluteTitle: true,
    ogTitle: title,
    description: settings.description,
    path: "/",
    languages: { "en-IN": "/", "hi-IN": "/hi" },
  });
}

export default async function HomePage() {
  const content = await readContent();
  const faqs = published(content.faqs);

  // Pinned notices first, then newest — every live notice joins the ticker.
  const tickerNews: NewsItem[] = [...published(content.news)].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const dateA = a.date ? Date.parse(a.date) : 0;
    const dateB = b.date ? Date.parse(b.date) : 0;
    if (dateB !== dateA) return dateB - dateA;
    return (a.order ?? 0) - (b.order ?? 0);
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <Hero settings={content.settings} facts={published(content.stats)} />
      <NewsTicker items={tickerNews} />
      <AcademyIntro />
      <ExamFamilies />
      <ProgramTracks />
      <WhyChoose />
      <Achievements />
      <AdvisoryBoard />
      <Testimonials />
      <Batches />
      <FaqSection />
      <EnquiryCta />
      {faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
        />
      ) : null}
    </>
  );
}
