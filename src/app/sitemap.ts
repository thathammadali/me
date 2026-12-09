import type { MetadataRoute } from "next";
import { getBooks, getProjects } from "@/lib/content";
import { serverUrl } from "@/lib/format";
import { WORK_TYPES } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = serverUrl();
  const [projects, books] = await Promise.all([getProjects(), getBooks()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/work`, changeFrequency: "weekly", priority: 0.9 },
    ...Object.keys(WORK_TYPES).map((t) => ({
      url: `${base}/work/${t}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/books`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/now`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/calendar`, changeFrequency: "daily", priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/work/${p.type}/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const bookRoutes: MetadataRoute.Sitemap = books.map((b) => ({
    url: `${base}/books/${b.slug}`,
    lastModified: b.updatedAt ? new Date(b.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes, ...bookRoutes];
}
