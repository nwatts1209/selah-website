// Tiny Supabase REST helper. Uses the publishable key only; row-level security
// in the database controls what the public website can read and write.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabaseReady = Boolean(URL_ && KEY);

function headers(extra: Record<string, string> = {}) {
  return { apikey: KEY!, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", ...extra };
}

export async function sbSelect<T>(path: string, revalidate = 300, tags: string[] = ["blog"]): Promise<T[]> {
  if (!supabaseReady) return [];
  try {
    const res = await fetch(`${URL_}/rest/v1/${path}`, { headers: headers(), next: { revalidate, tags } });
    if (!res.ok) return [];
    return (await res.json()) as T[];
  } catch {
    return [];
  }
}

export async function sbInsert(table: string, row: Record<string, unknown>): Promise<boolean> {
  if (!supabaseReady) return false;
  const res = await fetch(`${URL_}/rest/v1/${table}`, {
    method: "POST",
    headers: headers({ Prefer: "return=minimal" }),
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) console.error("Supabase insert failed", res.status, await res.text());
  return res.ok;
}
