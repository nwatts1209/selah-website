import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFx from "@/components/pages/PageFx";
import { Arrow, Check } from "@/components/Icons";
import { getServices, getSettings } from "@/lib/content";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: `Business Consulting Services in ${s.city}, ${s.region}`,
    description: `Operational efficiency audits, bill and vendor cost audits, process mapping and SOPs, technology reviews and implementation support for businesses in ${s.city} and beyond.`,
    alternates: { canonical: "/services" },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Services() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  const total = pad(services.length);
  return (
    <div className="pg">
      <PageFx />
      <section className="dark page-hero" data-ink>
        <div className="wrap rv">
          <span className="eyebrow">{s.city} Consulting Services</span>
          <h1>Practical help where your margins <em>need it most.</em></h1>
          <p className="lead">Start with a single focused engagement or combine them. Every service ends with clear, prioritized recommendations, not a binder that sits on a shelf.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="p-svwrap">
            <nav className="p-rail" aria-label="Services on this page" data-spy="first">
              {services.map((x, i) => (<a key={x.slug} href={`#${x.slug}`}><span>{pad(i + 1)}</span>{x.name}</a>))}
            </nav>
            <div className="p-svlist">
              {services.map((x, i) => (
                <article id={x.slug} className="svc rv" key={x.slug}>
                  <div className="ph" style={x.photo ? { backgroundImage: `url(${x.photo})` } : undefined}>
                    <span className="tag">{pad(i + 1)} / {total}</span><span className="num" aria-hidden="true">{pad(i + 1)}</span>
                  </div>
                  <div className="main">
                    <h2><Link href={`/services/${x.slug}`} style={{ textDecoration: "none" }}>{x.name}</Link></h2>
                    <div className="meta">
                      {x.duration && <span className="pill">{x.duration}</span>}
                      {x.pricing && <span className="pill navy">{x.pricing}</span>}
                    </div>
                    <p className="sum">{x.summary}</p>
                    {x.bestFor && <p><strong>Best for:</strong> {x.bestFor}</p>}
                    <Link href={`/services/${x.slug}`} className="card-link">Learn more about {x.name} <Arrow width={16} height={16} /></Link>
                  </div>
                  {(x.outcomes.length > 0 || x.deliverables.length > 0) && (
                    <div className="side">
                      {x.outcomes.length > 0 && <div><h4>What You Get</h4><ul className="checks">{x.outcomes.map((o) => (<li key={o}><Check />{o}</li>))}</ul></div>}
                      {x.deliverables.length > 0 && <div><h4>Deliverables</h4><ul className="checks">{x.deliverables.map((o) => (<li key={o}><Check />{o}</li>))}</ul></div>}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="rv">
            <p className="center" style={{ marginTop: 40, color: "var(--muted)" }}>Not sure which one fits? That&apos;s what the free consultation is for.</p>
            <div className="btn-row" style={{ justifyContent: "center" }}><Link href="/book" className="btn primary">Book a Free Consultation</Link></div>
          </div>
        </div>
      </section>
      <CtaBand />
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
    </div>
  );
}
