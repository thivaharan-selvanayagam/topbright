import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogs";

const LAST_MODIFIED = new Date("2027-01-01T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://topbright.lk";

  const routes = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/enroll", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/timetable", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/downloads", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/notes", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/exams", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/tools", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/videos", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.75 },
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
