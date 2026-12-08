import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { courses } from "@/data/courses";
import { blogArticles } from "@/data/blog";

const base = site.url;
const now = new Date().toISOString();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: `${base}/`, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${base}/about`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}/training-development`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/courses`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${base}/blog`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${base}/kc-groups`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "monthly" as const, priority: 0.7 },
  ].map((p) => ({ ...p, lastModified: now }));

  const coursePages = courses.map((c) => ({
    url: `${base}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPages = blogArticles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: a.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...coursePages, ...blogPages];
}
