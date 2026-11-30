import type { Metadata } from "next";
import Link from "next/link";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Arrow, Calendar, Check, TileIcon } from "@/components/Icons";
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

export default async function Services() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">{s.city} Consulting Services</span>
          <h1>Practical help where your margins need it most.</h1>
          <p className="lead">Start with a single focused engagement or combine them. Every service ends with clear, prioritized recommendations, not a binder that sits on a shelf.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {services.map((x) => (
            <article id={x.slug} className="svc" key={x.slug}>
              <div>
                <div className="icon-badge"><TileIcon name={x.icon} /></div>
                <h2><Link href={`/services/${x.slug}`} style={{ textDecoration: "none" }}>{x.name}</Link></h2>
                <div className="meta">
                  {x.duration && <span className="pill">{x.duration}</span>}
                  {x.pricing && <span className="pill navy">{x.pricing}</span>}
                </div>
                <p className="lead" style={{ fontSize: 18.5 }}>{x.summary}</p>
                {x.bestFor && <p><strong>Best for:</strong> {x.bestFor}</p>}
                <Link href={`/services/${x.slug}`} className="card-link">Learn more about {x.name} <Arrow width={16} height={16} /></Link>
              </div>
              <div>
                {x.outcomes.length > 0 && <aside><h4>What You Get</h4><ul className="checks">{x.outcomes.map((o) => (<li key={o}><Check />{o}</li>))}</ul></aside>}
                {x.deliverables.length > 0 && <aside><h4>Deliverables</h4><ul className="checks">{x.deliverables.map((o) => (<li key={o}><Check />{o}</li>))}</ul></aside>}
              </div>
            </article>
          ))}
          <p className="center" style={{ marginTop: 40, color: "var(--muted)" }}>Not sure which one fits? That&apos;s what the free consultation is for.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}><Link href="/book" className="btn primary"><Calendar /> Book a Free Consultation</Link></div>
        </div>
      </section>
      <CtaBand />
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
    </>
  );
}
