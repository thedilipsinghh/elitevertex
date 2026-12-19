import type { MetadataRoute } from "next";
import {
  canonicalUrl,
  fetchPublicApi,
  type PublicCourseItem,
  type PublishedPageData,
} from "@/lib/seo";

const PUBLIC_INDEXABLE_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/book-counselling", changeFrequency: "weekly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
  { path: "/verify-certificate", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [homePage, courses] = await Promise.all([
    fetchPublicApi<PublishedPageData>("/pages/home", 300),
    fetchPublicApi<PublicCourseItem[]>("/courses", 300),
  ]);

  const stableFallbackDate = new Date("2026-12-19T00:00:00.000Z");
  const homeLastModified = homePage?.publishedAt
    ? new Date(homePage.publishedAt)
    : stableFallbackDate;

  const latestCourseTimestamp = Array.isArray(courses)
    ? courses.reduce<number>((max, course) => {
        const raw = course.updatedAt || course.updated_at;
        const ts = raw ? Date.parse(raw) : NaN;
        return Number.isFinite(ts) && ts > max ? ts : max;
      }, 0)
    : 0;
  const coursesLastModified = latestCourseTimestamp
    ? new Date(latestCourseTimestamp)
    : stableFallbackDate;

  return PUBLIC_INDEXABLE_ROUTES.map((route) => ({
    url: canonicalUrl(route.path),
    lastModified:
      route.path === "/"
        ? homeLastModified
        : route.path === "/courses"
          ? coursesLastModified
          : stableFallbackDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
