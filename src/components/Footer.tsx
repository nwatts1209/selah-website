import Link from "next/link";
import Brand from "./Brand";
import { getServices, getSettings } from "@/lib/content";
import { site } from "@/lib/site";

export default async function Footer() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div>
            <Brand />
            <p style={{ maxWidth: 340 }}>Business consulting based in {s.city}, {s.region}. Vendor-neutral, with no referral fees. {s.tagline}</p>
            <p style={{ fontSize: 14 }}>Serving {s.serviceAreas.slice(0, 6).join(", ")} and beyond.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.map((x) => (<li key={x.slug}><Link href={`/services/${x.slug}`}>{x.name}</Link></li>))}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href={site.localPath}>{s.city} Business Consulting</Link></li>
              <li><Link href="/blog">Insights</Link></li>
              <li><Link href="/book">Book a Consultation</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{s.streetAddress ? <>{s.streetAddress}<br /></> : null}{s.city}, {s.region}{s.postalCode ? ` ${s.postalCode}` : ""}</li>
              {s.phone && <li><a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a></li>}
              <li><a href={`mailto:${s.email}`}>{s.email}</a></li>
              {s.linkedinUrl && <li><a href={s.linkedinUrl} target="_blank" rel="noopener">LinkedIn</a></li>}
              {s.googleBusinessUrl && <li><a href={s.googleBusinessUrl} target="_blank" rel="noopener">Google Reviews</a></li>}
              <li><Link href="/book">Schedule a Call</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {s.businessName}. All rights reserved.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
