import type { Metadata } from "next";
import Image from "next/image";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import { Check, Compass, Shield, Trend } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "Selah Consulting is a vendor-neutral, diagnostic consulting firm helping owner-led businesses pause, see clearly, and act.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Shield, t: "Independent", d: "We're vendor-neutral and take no referral fees. Our only incentive is your result." },
  { icon: Compass, t: "Honest", d: "If we don't think we can help, we'll tell you, and point you to someone who can." },
  { icon: Trend, t: "Practical", d: "Recommendations you can actually act on, prioritized by impact and effort." },
];

export default function About() {
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">About Selah</span>
          <h1>Pause. See clearly. Then act.</h1>
          <p className="lead">Selah is a diagnostic business consulting firm. We help owner-led companies step back from the daily rush, see exactly where time and money are going, and make confident changes.</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Why &ldquo;Selah&rdquo;</span>
            <h2>A word that means pause and reflect.</h2>
            <p>&ldquo;Selah&rdquo; is an ancient word, found throughout the Psalms, that is often understood as a call to pause and reflect before moving on.</p>
            <p>That&apos;s what most business owners never get to do. They&apos;re too busy running the business to step back and look at it. We do the stepping back for you, and turn what we find into action.</p>
          </div>
          <div style={{ display: "grid", placeItems: "center", background: "var(--navy)", borderRadius: "var(--radius)", padding: 48 }}>
            <Image src="/brand/lion-champagne.png" alt="Selah Consulting lion emblem" width={1024} height={1065} style={{ width: "min(280px, 70%)" }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Who We Help</span>
            <h2>Owner-led businesses that feel busy, but not profitable enough.</h2>
            <p className="lead">We work best with companies of roughly 10–150 employees: field service, trades, multi-location offices and other operations-heavy businesses.</p>
          </div>
          <ul className="checks" style={{ fontSize: 17.5, gap: 16, alignSelf: "center" }}>
            <li><Check />Owners who suspect they&apos;re overpaying but don&apos;t have time to dig in</li>
            <li><Check />Businesses whose growth has outpaced their processes</li>
            <li><Check />Teams relying on tribal knowledge instead of documented systems</li>
            <li><Check />Companies going through a tough stretch and needing a clear plan to turn it around</li>
          </ul>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">What We Stand For</span>
            <h2>How we work.</h2>
          </div>
          <div className="grid g3">
            {values.map(({ icon: I, t, d }) => (
              <div className="card" key={t}><div className="icon-badge"><I /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
