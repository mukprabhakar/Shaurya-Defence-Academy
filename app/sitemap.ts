import type { MetadataRoute } from "next";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await readContent();
  const base = content.settings.url.replace(/\/$/, "");

  const parseDate = (value?: string) => {
    if (!value) return undefined;
    const timestamp = Date.parse(value);
    return Number.isNaN(timestamp) ? undefined : new Date(timestamp);
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { "en-IN": `${base}/`, "hi-IN": `${base}/hi` } },
    },
    {
      url: `${base}/hi`,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { "en-IN": `${base}/`, "hi-IN": `${base}/hi` } },
    },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/team`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/advisory-committee`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/news`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/results`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/eligibility-calculator`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/exams`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/programs`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/fees`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/handbook`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/physical-training`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/admission`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/admission-form`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/grievance`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/policies`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const examRoutes: MetadataRoute.Sitemap = published(content.exams)
    .filter((exam) => Boolean(exam.slug))
    .map((exam) => ({
      url: `${base}/exams/${exam.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const blogRoutes: MetadataRoute.Sitemap = published(content.blog)
    .filter((post) => Boolean(post.slug))
    .map((post) => {
      const lastModified = parseDate(post.date);
      return {
        url: `${base}/blog/${post.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });

  const newsRoutes: MetadataRoute.Sitemap = published(content.news)
    .filter((item) => Boolean(item.slug))
    .map((item) => {
      const lastModified = parseDate(item.date);
      return {
        url: `${base}/news/${item.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });

  // Legal documents are served at /policies/[slug]; /privacy, /grievance and
  // /terms are the canonical short addresses for three of them.
  const aliasedSlugs = new Set(["privacy-policy", "grievance-redressal", "terms-of-use"]);
  const legalRoutes: MetadataRoute.Sitemap = published(content.legal)
    .filter((document) => document.slug && !aliasedSlugs.has(document.slug))
    .map((document) => {
      const lastModified = parseDate(document.updated);
      return {
        url: `${base}/policies/${document.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "yearly" as const,
        priority: 0.4,
      };
    });

  return [...staticRoutes, ...examRoutes, ...blogRoutes, ...newsRoutes, ...legalRoutes];
}
