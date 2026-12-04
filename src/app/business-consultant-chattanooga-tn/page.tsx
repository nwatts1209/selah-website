import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faqs from "@/components/Faqs";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFx from "@/components/pages/PageFx";
import { Arrow } from "@/components/Icons";
import { getLocal, getServices, getSettings } from "@/lib/content";
import { md } from "@/lib/markdown";
import { accent, enhanceProse } from "@/lib/prose";
import { site } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const l = await getLocal();
  return { title: { absolute: l.seoTitle }, description: l.seoDescription, alternates: { canonical: site.localPath } };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Local() {
  const [l, s, services] = await Promise.all([getLocal(), getSettings(), getServices()]);
  const [h1a, h1b] = accent(l.heroTitle);
  const [ia, ib] = accent(l.industriesTitle);
  const { html } = enhanceProse(md(l.body));
  return (
    <div className="pg">
      <PageFx />
      <section className="dark page-hero p-lochero" data-ink>
        <div className="wrap rv">
          <span className="eyebrow">{s.city}, {s.regionName}</span>
          <h1>{h1a} <em>{h1b}</em></h1>
          <p className="lead">{l.heroText}</p>
          <div className="btn-row" style={{ marginTop: 26 }}><Link href="/book" className="btn primary shimmer">Book a Free Consultation</Link></div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap svc-layout">
          <article className="prose rv" dangerouslySetInnerHTML={{ __html: html }} />
          <aside className="svc-side rv">
            <div className="box">
              <h4>Areas We Serve</h4>
              <div className="p-towns">{s.serviceAreas.map((a) => (<span key={a}>{a}</span>))}</div>
            </div>
            <div className="box">
              <h4>Our Services</h4>
              <ul className="p-svclinks">{services.map((x) => (<li key={x.slug}><Link href={`/services/${x.slug}`}>{x.name}</Link></li>))}</ul>
            </div>
          </aside>
        </div>
      </section>

      {l.industries.length > 0 && (
        <section className="section cream">
          <div className="wrap">
            <div className="section-head center rv"><span className="eyebrow">Industries</span><h2>{ia} <em>{ib}</em></h2><p className="lead">{l.industriesText}</p></div>
            <div className="grid g4 p-ind">
              {l.industries.map((t, i) => (<div className="card rv" key={t.title} style={{ transitionDelay: `${(i % 4) * 0.08}s` }}><span className="n">{pad(i + 1)}</span><h3>{t.title}</h3><p>{t.text}</p></div>))}
            </div>
            <div className="btn-row rv" style={{ justifyContent: "center", marginTop: 32 }}><Link href="/services" className="btn">See All Services <Arrow /></Link></div>
          </div>
        </section>
      )}

      <Faqs title={`${s.city} Business Consulting: Common Questions`} faqs={l.faqs} />
      <CtaBand title={`Let's talk about your ${s.city} business.`} gold={2} />
      <Breadcrumbs items={[{ name: `${s.city} Business Consultant`, path: site.localPath }]} />
    </div>
  );
}
