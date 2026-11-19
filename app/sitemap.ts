import type { MetadataRoute } from "next";
import { exams } from "@/lib/exams";
import { site } from "@/lib/site";
import { published, readContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/team`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/results`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${site.url}/eligibility-calculator`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${site.url}/exams`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/programs`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${site.url}/physical-training`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    { url: `${site.url}/admission`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  const examRoutes: MetadataRoute.Sitemap = exams.map((exam) => ({
    url: `${site.url}/exams/${exam.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const content = await readContent();

  const blogRoutes: MetadataRoute.Sitemap = published(content.blog)
    .filter((post) => Boolean(post.slug))
    .map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  const newsRoutes: MetadataRoute.Sitemap = published(content.news)
    .filter((item) => Boolean(item.slug))
    .map((item) => ({
      url: `${site.url}/news/${item.slug}`,
      lastModified: item.date ? new Date(item.date) : now,
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...examRoutes, ...blogRoutes, ...newsRoutes];
}
