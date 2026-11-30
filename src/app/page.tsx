import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import Faqs from "@/components/Faqs";
import { Alert, Arrow, Calendar, Check, Pin, TileIcon } from "@/components/Icons";
import { listPosts, formatDate } from "@/lib/blog";
import { getHome, getServices, getSettings } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const h = await getHome();
  return { title: { absolute: h.seoTitle }, description: h.seoDescription, alternates: { canonical: "/" } };
}

export default async function Home() {
  const [h, s, services, posts] = await Promise.all([getHome(), getSettings(), getServices(), listPosts(3)]);
  return (
    <>
      <section className="dark hero">
        <Topo />
        <div className="wrap">
          <div>
            <span className="eyebrow">{h.heroEyebrow}</span>
            <h1>{h.heroTitle} <em>{h.heroAccent}</em></h1>
            <p className="lead">{h.heroText}</p>
            <div className="btn-row">
              <Link href="/book" className="btn primary shimmer"><Calendar /> {h.heroButton}</Link>
              <Link href="/services" className="btn ghost-dark">Explore Services <Arrow /></Link>
            </div>
            <div className="hero-proof">
              {h.heroBullets.map((b) => (<span key={b}><Check /> {b}</span>))}
            </div>
          </div>
          <Image className="hero-mark" src="/brand/lion-champagne.png" alt={`${s.businessName} lion emblem`} width={1024} height={1065} priority />
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{h.painsEyebrow}</span>
            <h2>{h.painsTitle}</h2>
            <p className="lead">{h.painsText}</p>
          </div>
          <div className="pains">
            {h.pains.map((p) => (<div key={p}><Alert /><span>{p}</span></div>))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{h.pillarsEyebrow}</span>
            <h2>{h.pillarsTitle}</h2>
            <p className="lead">{h.pillarsText}</p>
          </div>
          <div className={`grid ${h.pillars.length % 3 === 0 ? "g3" : h.pillars.length === 4 ? "g4" : "g2"}`}>
            {h.pillars.map((t) => (
              <div className="card" key={t.title}>
                <div className="icon-badge"><TileIcon name={t.icon} /></div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                {t.href && <Link className="card-link" href={t.href}>Learn more <Arrow width={16} height={16} /></Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <Topo />
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{h.stepsEyebrow}</span>
            <h2 style={{ color: "#fff" }}>{h.stepsTitle}</h2>
            <p className="lead">{h.stepsText}</p>
          </div>
          <div className="steps">
            {h.steps.map((st, i) => (
              <div className="step" key={st.title}>
                <div className="num">{i + 1}</div>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Services</span>
            <h2>How we can help.</h2>
          </div>
          <div className="grid g3">
            {services.map((x) => (
              <Link href={`/services/${x.slug}`} className="card post-card" key={x.slug}>
                <div className="icon-badge"><TileIcon name={x.icon} /></div>
                <h3>{x.name}</h3>
                <p>{x.summary}</p>
                <span className="card-link">Learn more <Arrow width={16} height={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{h.whyEyebrow}</span>
            <h2>{h.whyTitle}</h2>
          </div>
          <div className="promise">
            {h.why.map((t) => (<div key={t.title}><div className="icon-badge"><TileIcon name={t.icon} /></div><b>{t.title}</b><p>{t.text}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section dark tight">
        <Topo />
        <div className="wrap split">
          <div>
            <span className="eyebrow">Local To {s.city}</span>
            <h2 style={{ color: "#fff" }}>Proudly serving {s.city} and the surrounding area.</h2>
            <p className="lead">On-site when it matters, remote when it&apos;s easier. We work with businesses across the region and beyond.</p>
            <Link href={site.localPath} className="btn ghost-dark" style={{ marginTop: 8 }}>{s.city} Business Consulting <Arrow /></Link>
          </div>
          <div className="areas" style={{ alignSelf: "center" }}>
            {s.serviceAreas.map((a) => (<span key={a}><Pin />{a}</span>))}
          </div>
        </div>
      </section>

      <Faqs title={h.faqTitle} faqs={h.faqs} />

      {posts.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, flexWrap: "wrap" }}>
              <div>
                <span className="eyebrow">Insights</span>
                <h2 style={{ marginBottom: 0 }}>From the blog</h2>
              </div>
              <Link href="/blog" className="btn">All Articles <Arrow /></Link>
            </div>
            <div className="grid g3">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card post-card">
                  {p.category && <span className="cat">{p.category}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="by">{formatDate(p.published_at)}{p.read_minutes ? ` · ${p.read_minutes} min read` : ""}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
