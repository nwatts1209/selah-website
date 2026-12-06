import { readFile } from "node:fs/promises";
import path from "node:path";
import { getSettings } from "@/lib/content";
import { site } from "@/lib/site";

// The contact card behind the header's "Save Contact" button. A .vcf file is the one format every device knows:
// iPhone shows a contact preview with "Create New Contact", Android opens it in Contacts, and computers open it in
// Contacts or Outlook. Everything comes from Company Profile in the portal, so it stays current.
export const revalidate = 300;

// vCard text values escape \ , ; and new lines, and long lines are folded at 75 bytes
const esc = (v: string) => v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\;");
function fold(line: string) {
  const out: string[] = []; let cur = "", bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}

export async function GET() {
  const s = await getSettings();
  let photo = "";
  try { photo = (await readFile(path.join(process.cwd(), "public/brand/contact-photo.jpg"))).toString("base64"); } catch {}
  const tel = s.phone.trim();
  const portal = (s.portalUrl || site.portalUrl).replace(/\/$/, "");
  // With a person's name the card is theirs at the company; without one it shows as the company
  const name = s.contactName.trim(), parts = name.split(/\s+/);
  const first = name ? parts.slice(0, -1).join(" ") || parts[0] : "", last = parts.length > 1 ? parts[parts.length - 1] : "";
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(name || s.businessName)}`,
    `ORG:${esc(s.businessName)}`,
    name ? (s.contactTitle && `TITLE:${esc(s.contactTitle)}`) : "X-ABShowAs:COMPANY",
    tel && `TEL;TYPE=WORK,VOICE,pref:${tel}`,
    s.email && `EMAIL;TYPE=INTERNET,WORK:${esc(s.email)}`,
    `item1.URL:${site.url}`,
    "item1.X-ABLabel:Website",
    portal && `item2.URL:${portal}/login`,
    portal && "item2.X-ABLabel:Client Portal Login",
    // A city-only address just adds a big map of the whole city and pushes Create New Contact down, so only a real street address goes on
    s.streetAddress && `ADR;TYPE=WORK:;;${esc(s.streetAddress)};${esc(s.city)};${esc(s.region)};${esc(s.postalCode)};`,
    s.linkedinUrl && `X-SOCIALPROFILE;TYPE=linkedin:${s.linkedinUrl}`,
    s.contactNote && `NOTE:${esc(s.contactNote)}`,
    photo && `PHOTO;ENCODING=b;TYPE=JPEG:${photo}`,
    "END:VCARD",
  ].filter(Boolean) as string[];
  const body = lines.map(fold).join("\r\n") + "\r\n";
  const file = `${s.businessName.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "Contact"}.vcf`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      // inline: the phone opens the card right away instead of asking to download a file first
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "public, max-age=0, s-maxage=300",
    },
  });
}
