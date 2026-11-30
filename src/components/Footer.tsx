import Link from "next/link";
import Brand from "./Brand";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div>
            <Brand />
            <p style={{ maxWidth: 320 }}>Diagnostic business consulting for owner-led companies. Vendor-neutral, with no referral fees. {site.tagline}</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.slice(0, 4).map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/blog">Insights</Link></li>
              <li><Link href="/book">Book a Consultation</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link href="/book">Schedule a Call</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
