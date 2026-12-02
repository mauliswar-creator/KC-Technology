import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { courses } from "@/data/courses";
import { mechCategories } from "@/data/mechanical";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/courses", "/mechanical-engineering", "/phd-research", "/it-services", "/contact", "/apply"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...mechCategories.map((c) => ({ url: `${site.url}/mechanical-engineering/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...courses.map((c) => ({ url: `${site.url}/courses/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
