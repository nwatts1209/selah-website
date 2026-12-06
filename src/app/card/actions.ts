"use server";
import { sbInsert } from "@/lib/supabase";

export type CardState = { ok: boolean; error?: string; firstName?: string; values?: Record<string, string> };

const clip = (v: FormDataEntryValue | null, max: number) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s ? s.slice(0, max) : null;
};

/** "Share your info" on the digital card: lands in the portal as a lead labelled Digital Card. */
export async function submitCardContact(_prev: CardState, form: FormData): Promise<CardState> {
  if (clip(form.get("website"), 200)) return { ok: true }; // honeypot

  const values = Object.fromEntries(["name", "phone", "email", "company", "met"].map((k) => [k, String(form.get(k) ?? "")]));
  const fail = (error: string): CardState => ({ ok: false, error, values });
  const name = clip(form.get("name"), 200);
  const email = clip(form.get("email"), 320);
  const phone = clip(form.get("phone"), 50);
  if (!name) return fail("Add your name so we know who you are.");
  if (!email && !phone) return fail("Add a phone number or an email so we can reach you.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("That email address doesn't look right.");
  if (phone && phone.replace(/\D/g, "").length < 7) return fail("That phone number looks too short.");

  const ok = await sbInsert("website_inquiries", {
    source: "Digital Card",
    name, email, phone,
    company: clip(form.get("company"), 200),
    challenge: clip(form.get("met"), 2000),
    interests: [],
  });
  if (!ok) return fail("Something went wrong sending your info. Please try again.");
  return { ok: true, firstName: name.split(/\s+/)[0] };
}
