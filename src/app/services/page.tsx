import type { Metadata } from "next";
import Link from "next/link";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import { Arrow, Calendar, Check, serviceIcon } from "@/components/Icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Operational efficiency audits, bill and vendor cost audits, process mapping and SOPs, technology reviews, and implementation support for owner-led businesses.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">Services</span>
          <h1>Practical help where your margins need it most.</h1>
          <p className="lead">Start with a single focused engagement or combine them. Every service ends with clear, prioritized recommendations, not a binder that sits on a shelf.</p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            {services.map((s) => (<a key={s.slug} href={`#${s.slug}`} className="btn ghost-dark" style={{ minHeight: 40, fontSize: 14.5 }}>{s.name}</a>))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {services.map((s) => {
            const I = serviceIcon[s.icon];
            return (
              <article id={s.slug} className="svc" key={s.slug}>
                <div>
                  <div className="icon-badge"><I /></div>
                  <h2>{s.name}</h2>
                  <div className="meta">
                    <span className="pill">{s.duration}</span>
                    <span className="pill navy">{s.pricing}</span>
                  </div>
                  <p className="lead" style={{ fontSize: 18.5 }}>{s.summary}</p>
                  <p><strong>Best for:</strong> {s.bestFor}</p>
                  <Link href="/book" className="card-link">Talk to us about this <Arrow width={16} height={16} /></Link>
                </div>
                <div>
                  <aside>
                    <h4>What You Get</h4>
                    <ul className="checks">{s.outcomes.map((o) => (<li key={o}><Check />{o}</li>))}</ul>
                  </aside>
                  <aside>
                    <h4>Deliverables</h4>
                    <ul className="checks">{s.deliverables.map((o) => (<li key={o}><Check />{o}</li>))}</ul>
                  </aside>
                </div>
              </article>
            );
          })}
          <p className="center" style={{ marginTop: 40, color: "var(--muted)" }}>Not sure which one fits? That&apos;s what the free consultation is for.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}><Link href="/book" className="btn primary"><Calendar /> Book a Free Consultation</Link></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
