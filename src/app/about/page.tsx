import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFx from "@/components/pages/PageFx";
import { TileIcon } from "@/components/Icons";
import { getAbout } from "@/lib/content";
import { md } from "@/lib/markdown";
import { accent } from "@/lib/prose";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAbout();
  return { title: { absolute: a.seoTitle }, description: a.seoDescription, alternates: { canonical: "/about" } };
}

// "Pause. See clearly. Then act." -> three phrases that arrive one at a time (that's what "Selah" means).
const phrases = (t: string) => t.match(/[^.!?]+[.!?]*/g)?.map((p) => p.trim()).filter(Boolean) ?? [t];

// Gold the part after a comma ("…feel busy, but not profitable enough.") or else the last two words.
function goldTail(t: string): [string, string] {
  const i = t.lastIndexOf(", ");
  return i > 0 ? [t.slice(0, i + 1), t.slice(i + 2)] : accent(t);
}

export default async function About() {
  const a = await getAbout();
  const [sa, sb] = a.storyTitle.includes(", ") ? goldTail(a.storyTitle) : accent(a.storyTitle, 3);
  const [wa, wb] = goldTail(a.whoTitle);
  const [va, vb] = accent(a.valuesTitle);
  return (
    <div className="pg">
      <PageFx />
      <section className="dark page-hero" data-ink>
        <div className="wrap">
          <span className="eyebrow">About Selah</span>
          <h1 className="p-words">{phrases(a.heroTitle).map((p, i) => (<span key={i} style={{ animationDelay: `${0.25 + i * 0.65}s` }}>{p}</span>))}</h1>
          <p className="lead rv">{a.heroText}</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div className="rv">
            <span className="eyebrow">{a.storyEyebrow}</span>
            <h2>{sa} <em>{sb}</em></h2>
            <div className="prose" style={{ fontSize: 17.5 }} dangerouslySetInnerHTML={{ __html: md(a.story) }} />
          </div>
          <div className="p-lionbox rv" aria-hidden="true">
            <span className="r r1" /><span className="r r2" />
            <Image src="/brand/lion-champagne.png" alt="" width={1024} height={1065} />
            <span className="cap">Selah · pause and reflect</span>
          </div>
        </div>
      </section>

      {a.founderBio.trim() && (
        <section className="section">
          <div className="wrap founder rv">
            <span className="eyebrow">{a.founderTitle || "Founder"}</span>
            <h2>{a.founderName || "Meet the Founder"}</h2>
            <div className="prose" style={{ fontSize: 17.5 }} dangerouslySetInnerHTML={{ __html: md(a.founderBio) }} />
          </div>
        </section>
      )}

      <section className={`section${a.founderBio.trim() ? " white" : ""}`}>
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div className="rv">
            <span className="eyebrow">Who We Help</span>
            <h2>{wa} <em>{wb}</em></h2>
            <p className="lead">{a.whoText}</p>
          </div>
          <ul className="p-who" data-lightup>
            {a.whoList.map((w) => (<li key={w}><i aria-hidden="true">✓</i>{w}</li>))}
          </ul>
        </div>
      </section>

      <section className={`section${a.founderBio.trim() ? "" : " white"}`}>
        <div className="wrap">
          <div className="section-head center rv">
            <span className="eyebrow">What We Stand For</span>
            <h2>{va} <em>{vb}</em></h2>
          </div>
          <div className="grid g3 p-vals rv">
            {a.values.map((t) => (<div className="card" key={t.title}><div className="icon-badge"><TileIcon name={t.icon} /></div><h3>{t.title}</h3><p>{t.text}</p></div>))}
          </div>
        </div>
      </section>
      <CtaBand />
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
    </div>
  );
}
