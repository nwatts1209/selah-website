import type { Metadata } from "next";
import Link from "next/link";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import Faqs from "@/components/Faqs";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Arrow, Calendar, Pin, TileIcon } from "@/components/Icons";
import { getLocal, getServices, getSettings } from "@/lib/content";
import { md } from "@/lib/markdown";
import { site } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const l = await getLocal();
  return { title: { absolute: l.seoTitle }, description: l.seoDescription, alternates: { canonical: site.localPath } };
}

export default async function Local() {
  const [l, s, services] = await Promise.all([getLocal(), getSettings(), getServices()]);
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">{s.city}, {s.regionName}</span>
          <h1>{l.heroTitle}</h1>
          <p className="lead">{l.heroText}</p>
          <div className="btn-row" style={{ marginTop: 26 }}><Link href="/book" className="btn primary shimmer"><Calendar /> Book a Free Consultation</Link></div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap svc-layout">
          <article className="prose" dangerouslySetInnerHTML={{ __html: md(l.body) }} />
          <aside className="svc-side">
            <div className="box">
              <h4>Areas We Serve</h4>
              <div className="areas">{s.serviceAreas.map((a) => (<span key={a}><Pin />{a}</span>))}</div>
            </div>
            <div className="box">
              <h4>Our Services</h4>
              <ul className="checks">{services.map((x) => (<li key={x.slug}><TileIcon name={x.icon} /><Link href={`/services/${x.slug}`}>{x.name}</Link></li>))}</ul>
            </div>
          </aside>
        </div>
      </section>

      {l.industries.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head center"><span className="eyebrow">Industries</span><h2>{l.industriesTitle}</h2><p className="lead">{l.industriesText}</p></div>
            <div className="grid g4">
              {l.industries.map((t) => (<div className="card" key={t.title}><h3 style={{ fontSize: 19 }}>{t.title}</h3><p>{t.text}</p></div>))}
            </div>
            <div className="btn-row" style={{ justifyContent: "center", marginTop: 32 }}><Link href="/services" className="btn">See All Services <Arrow /></Link></div>
          </div>
        </section>
      )}

      <Faqs title={`${s.city} Business Consulting: Common Questions`} faqs={l.faqs} />
      <CtaBand title={`Let's talk about your ${s.city} business.`} />
      <Breadcrumbs items={[{ name: `${s.city} Business Consultant`, path: site.localPath }]} />
    </>
  );
}
