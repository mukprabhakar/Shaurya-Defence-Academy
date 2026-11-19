import type { MetadataRoute } from "next";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const content = await readContent();
  const base = content.settings.url.replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/team`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/results`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${base}/eligibility-calculator`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${base}/exams`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/programs`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/fees`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/handbook`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    {
      url: `${base}/physical-training`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    { url: `${base}/admission`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  const examRoutes: MetadataRoute.Sitemap = published(content.exams)
    .filter((exam) => Boolean(exam.slug))
    .map((exam) => ({
      url: `${base}/exams/${exam.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    }));

  const blogRoutes: MetadataRoute.Sitemap = published(content.blog)
    .filter((post) => Boolean(post.slug))
    .map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  const newsRoutes: MetadataRoute.Sitemap = published(content.news)
    .filter((item) => Boolean(item.slug))
    .map((item) => ({
      url: `${base}/news/${item.slug}`,
      lastModified: item.date ? new Date(item.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...examRoutes, ...blogRoutes, ...newsRoutes];
}
