import type { MetadataRoute } from "next";
import { exams } from "@/lib/exams";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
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

  return [...staticRoutes, ...examRoutes];
}
