import { sbSelect } from "./supabase";

export type Post = {
  slug: string;
  title: string;
  excerpt: string | null;
  content_md: string;
  category: string | null;
  author: string;
  read_minutes: number | null;
  published_at: string;
  updated_at: string;
};

const LIST = "slug,title,excerpt,category,author,read_minutes,published_at,updated_at";

export async function listPosts(limit?: number) {
  return sbSelect<Omit<Post, "content_md">>(
    `blog_posts?select=${LIST}&order=published_at.desc${limit ? `&limit=${limit}` : ""}`,
  );
}

export async function getPost(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const rows = await sbSelect<Post>(`blog_posts?select=${LIST},content_md&slug=eq.${slug}&limit=1`);
  return rows[0] ?? null;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
