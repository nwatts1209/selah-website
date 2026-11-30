import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/services", "/about", "/book", "/blog", "/privacy"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
  const posts = (await listPosts()).map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated_at, priority: 0.6 }));
  return [...pages, ...posts];
}
