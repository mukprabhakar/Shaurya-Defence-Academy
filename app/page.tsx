import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AcademyIntro } from "@/components/home/AcademyIntro";
import { ExamFamilies } from "@/components/home/ExamFamilies";
import { ProgramTracks } from "@/components/home/ProgramTracks";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Achievements, Batches, Testimonials } from "@/components/home/ProofSections";
import { FaqSection } from "@/components/home/FaqSection";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — Discipline. Courage. Honour.`,
  description:
    "Defence academy preparation for UPSC NDA, CDS, AFCAT, CAPF AC, Agniveer, Navy, Coast Guard, SSC, state police and defence boarding schools — written exams, ground conditioning and SSB training.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: `${site.name} — Discipline. Courage. Honour.`,
    description: site.description,
  },
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <Hero />
      <AcademyIntro />
      <ExamFamilies />
      <ProgramTracks />
      <WhyChoose />
      <Achievements />
      <Testimonials />
      <Batches />
      <FaqSection />
      <EnquiryCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
