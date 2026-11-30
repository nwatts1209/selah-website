import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import Faqs from "@/components/Faqs";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Arrow, Calendar, Check, TileIcon } from "@/components/Icons";
import { getService, getServices, getSettings } from "@/lib/content";
import { md } from "@/lib/markdown";
import { site } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [x, s] = await Promise.all([getService((await params).slug), getSettings()]);
  if (!x) return { title: "Service Not Found" };
  return {
    title: { absolute: x.seoTitle || `${x.name} in ${s.city}, ${s.region} | ${s.businessName}` },
    description: x.seoDescription || x.summary,
    alternates: { canonical: `/services/${x.slug}` },
    openGraph: { title: x.seoTitle || x.name, description: x.seoDescription || x.summary, url: `${site.url}/services/${x.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const [x, s, all] = await Promise.all([getService((await params).slug), getSettings(), getServices()]);
  if (!x) notFound();
  const others = all.filter((o) => o.slug !== x.slug);
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>/<Link href="/services">Services</Link>/<span>{x.name}</span></nav>
          <span className="eyebrow">{s.city}, {s.region} · {x.duration}</span>
          <h1>{x.name}</h1>
          <p className="lead">{x.summary}</p>
          <div className="btn-row" style={{ marginTop: 26 }}><Link href="/book" className="btn primary shimmer"><Calendar /> Book a Free Consultation</Link></div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap svc-layout">
          <article className="prose" dangerouslySetInnerHTML={{ __html: md(x.body) }} />
          <aside className="svc-side">
            {x.bestFor && <div className="box"><h4>Best For</h4><p style={{ margin: 0 }}>{x.bestFor}</p></div>}
            {x.outcomes.length > 0 && <div className="box"><h4>What You Get</h4><ul className="checks">{x.outcomes.map((o) => (<li key={o}><Check />{o}</li>))}</ul></div>}
            {x.deliverables.length > 0 && <div className="box"><h4>Deliverables</h4><ul className="checks">{x.deliverables.map((o) => (<li key={o}><Check />{o}</li>))}</ul></div>}
            <div className="box navy">
              <h4>Timeline &amp; Pricing</h4>
              <p><strong style={{ color: "#fff" }}>{x.duration}</strong><br />{x.pricing}</p>
              <Link href="/book" className="btn primary" style={{ width: "100%" }}>Talk to Us</Link>
            </div>
          </aside>
        </div>
      </section>

      <Faqs title={`${x.name}: Common Questions`} faqs={x.faqs} />

      {others.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><span className="eyebrow">Related Services</span><h2>Other ways we help</h2></div>
            <div className="grid g4">
              {others.map((o) => (
                <Link key={o.slug} href={`/services/${o.slug}`} className="card post-card">
                  <div className="icon-badge"><TileIcon name={o.icon} /></div>
                  <h3 style={{ fontSize: 19 }}>{o.name}</h3>
                  <span className="card-link">Learn more <Arrow width={16} height={16} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: x.name, serviceType: x.name, description: x.seoDescription || x.summary,
        url: `${site.url}/services/${x.slug}`, provider: { "@id": `${site.url}/#business` },
        areaServed: s.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
      }} />
      <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: x.name, path: `/services/${x.slug}` }]} />
    </>
  );
}
