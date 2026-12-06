import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/blog";
import { getServices } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, services] = await Promise.all([listPosts(), getServices()]);
  const page = (p: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({ url: `${site.url}${p}`, priority, changeFrequency });
  return [
    page("", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page(site.localPath, 0.9),
    page("/book", 0.8),
    page("/card", 0.5),
    page("/about", 0.7),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated_at, priority: 0.6, changeFrequency: "yearly" as const })),
    page("/privacy", 0.2, "yearly"),
  ];
}
