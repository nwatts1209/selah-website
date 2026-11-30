import type { Metadata } from "next";
import Image from "next/image";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Check, TileIcon } from "@/components/Icons";
import { getAbout } from "@/lib/content";
import { md } from "@/lib/markdown";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAbout();
  return { title: { absolute: a.seoTitle }, description: a.seoDescription, alternates: { canonical: "/about" } };
}

export default async function About() {
  const a = await getAbout();
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">About Selah</span>
          <h1>{a.heroTitle}</h1>
          <p className="lead">{a.heroText}</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{a.storyEyebrow}</span>
            <h2>{a.storyTitle}</h2>
            <div className="prose" style={{ fontSize: 17.5 }} dangerouslySetInnerHTML={{ __html: md(a.story) }} />
          </div>
          <div style={{ display: "grid", placeItems: "center", background: "var(--navy)", borderRadius: "var(--radius)", padding: 48 }}>
            <Image src="/brand/lion-champagne.png" alt="Selah Consulting lion emblem" width={1024} height={1065} style={{ width: "min(280px, 70%)" }} />
          </div>
        </div>
      </section>

      {a.founderBio.trim() && (
        <section className="section">
          <div className="wrap founder">
            <span className="eyebrow">{a.founderTitle || "Founder"}</span>
            <h2>{a.founderName || "Meet the Founder"}</h2>
            <div className="prose" style={{ fontSize: 17.5 }} dangerouslySetInnerHTML={{ __html: md(a.founderBio) }} />
          </div>
        </section>
      )}

      <section className={`section${a.founderBio.trim() ? " white" : ""}`}>
        <div className="wrap split">
          <div>
            <span className="eyebrow">Who We Help</span>
            <h2>{a.whoTitle}</h2>
            <p className="lead">{a.whoText}</p>
          </div>
          <ul className="checks" style={{ fontSize: 17.5, gap: 16, alignSelf: "center" }}>
            {a.whoList.map((w) => (<li key={w}><Check />{w}</li>))}
          </ul>
        </div>
      </section>

      <section className={`section${a.founderBio.trim() ? "" : " white"}`}>
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">What We Stand For</span>
            <h2>{a.valuesTitle}</h2>
          </div>
          <div className="grid g3">
            {a.values.map((t) => (<div className="card" key={t.title}><div className="icon-badge"><TileIcon name={t.icon} /></div><h3>{t.title}</h3><p>{t.text}</p></div>))}
          </div>
        </div>
      </section>
      <CtaBand />
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
    </>
  );
}
