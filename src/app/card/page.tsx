import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { site } from "@/lib/site";
import { qrPath } from "./qr";
import CardView from "./CardView";
import "./card.css";

// The digital business card (selahimpact.com/card): what the QR code, NFC card and header "Save Contact" button open.
// Everything on it comes from Company Profile in the portal.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const who = s.contactName ? `${s.contactName}, ${s.businessName}` : s.businessName;
  return {
    title: { absolute: who },
    description: s.contactNote || s.tagline,
    alternates: { canonical: "/card" },
    openGraph: { title: who, description: s.contactNote || s.tagline, url: `${site.url}/card` },
  };
}

// "4235210111" or "+1 423-521-0111" → "(423) 521-0111"
function prettyPhone(p: string) {
  const d = p.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : p;
}
const telOf = (p: string) => { const d = p.replace(/\D/g, ""); return d.length === 10 ? `+1${d}` : `+${d}`; };

export default async function CardPage() {
  const s = await getSettings();
  const cardUrl = `${site.url}/card`;
  const host = site.url.replace(/^https?:\/\//, "");
  const phone = s.phone.trim();
  return (
    <CardView
      d={{
        name: s.contactName || s.businessName,
        first: (s.contactName || "us").split(/\s+/)[0],
        title: s.contactTitle,
        business: s.businessName,
        tagline: s.tagline.replace(/\.$/, ""),
        note: s.contactNote,
        email: s.email,
        phone: phone ? prettyPhone(phone) : "",
        tel: phone ? telOf(phone) : "",
        site: site.url, host,
        portal: `${(s.portalUrl || site.portalUrl).replace(/\/$/, "")}/login`,
        book: s.bookingUrl || "/book",
        place: [s.streetAddress, `${s.city}, ${s.region}`].filter(Boolean).join(", "),
        cardHost: `${host}/card`,
      }}
      qr={qrPath(cardUrl)}
    />
  );
}
