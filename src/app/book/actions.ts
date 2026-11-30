"use server";
import { sbInsert } from "@/lib/supabase";
import { interestOptions, sizeOptions } from "@/lib/site";

export type BookState = { ok: boolean; error?: string; firstName?: string };

const clip = (v: FormDataEntryValue | null, max: number) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s ? s.slice(0, max) : null;
};

export async function submitInquiry(_prev: BookState, form: FormData): Promise<BookState> {
  // Honeypot: real people never fill this hidden field.
  if (clip(form.get("website"), 200)) return { ok: true };

  const name = clip(form.get("name"), 200);
  const email = clip(form.get("email"), 320);
  if (!name) return { ok: false, error: "Please enter your name." };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };

  const size = clip(form.get("company_size"), 50);
  const interests = form.getAll("interests").filter((v): v is string => typeof v === "string" && interestOptions.includes(v));

  const ok = await sbInsert("website_inquiries", {
    name,
    email,
    phone: clip(form.get("phone"), 50),
    company: clip(form.get("company"), 200),
    job_title: clip(form.get("job_title"), 200),
    company_size: size && sizeOptions.includes(size) ? size : null,
    interests,
    challenge: clip(form.get("challenge"), 5000),
    preferred_times: clip(form.get("preferred_times"), 500),
    how_heard: clip(form.get("how_heard"), 200),
  });

  if (!ok) return { ok: false, error: "Something went wrong sending your request. Please try again, or email us directly." };
  return { ok: true, firstName: name.split(/\s+/)[0] };
}
