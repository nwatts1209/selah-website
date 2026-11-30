import { cache } from "react";
import { defaults, type AboutContent, type ContentKey, type HomeContent, type LocalContent, type Service, type SiteSettings } from "./defaults";
import { sbSelect } from "./supabase";

type Row = { key: ContentKey; data: unknown };

// One request per page render for all content; cached for 60s and refreshed instantly when the portal saves (tag "content").
const loadAll = cache(async () => {
  const rows = await sbSelect<Row>("site_content?select=key,data", 60, ["content"]);
  return Object.fromEntries(rows.map((r) => [r.key, r.data])) as Partial<Record<ContentKey, unknown>>;
});

function merge<T extends object>(base: T, over: unknown): T {
  if (!over || typeof over !== "object" || Array.isArray(over)) return base;
  const out = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
    if (v === null || v === undefined) continue;
    if (k in out && typeof out[k] !== typeof v) continue; // ignore wrong-typed values
    out[k] = v;
  }
  return out as T;
}

export async function getSettings(): Promise<SiteSettings> {
  const s = merge(defaults.settings, (await loadAll()).settings);
  if (!s.bookingUrl && process.env.NEXT_PUBLIC_BOOKING_URL) s.bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  return s;
}
export async function getHome(): Promise<HomeContent> { return merge(defaults.home, (await loadAll()).home); }
export async function getAbout(): Promise<AboutContent> { return merge(defaults.about, (await loadAll()).about); }
export async function getLocal(): Promise<LocalContent> { return merge(defaults.local, (await loadAll()).local); }

export async function getServices(includeHidden = false): Promise<Service[]> {
  const raw = (await loadAll()).services;
  const list = Array.isArray(raw) && raw.length ? (raw as Partial<Service>[]) : defaults.services;
  return list
    .filter((s): s is Partial<Service> & { slug: string; name: string } => !!s && typeof s.slug === "string" && /^[a-z0-9-]+$/.test(s.slug) && typeof s.name === "string")
    .map((s) => merge({ ...defaults.services[0], body: "", faqs: [], outcomes: [], deliverables: [], seoTitle: "", seoDescription: "", visible: true }, s))
    .filter((s) => includeHidden || s.visible !== false);
}
export async function getService(slug: string) { return (await getServices()).find((s) => s.slug === slug) ?? null; }
