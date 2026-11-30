import Link from "next/link";
import Image from "next/image";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import { Alert, Arrow, Bills, Calendar, Check, Compass, Ops, Shield, Trend } from "@/components/Icons";
import { listPosts, formatDate } from "@/lib/blog";

export const revalidate = 300;

const pains = [
  "Revenue is up, but profit isn't keeping pace",
  "Your team is always busy, yet work still slips through the cracks",
  "Bills and vendor contracts keep creeping up and nobody has time to check them",
  "Processes live in people's heads instead of on paper",
  "You pay for software that overlaps, or that nobody really uses",
  "You know something needs to change, but not where to start",
];

const pillars = [
  { icon: Ops, title: "Find the Inefficiencies", text: "We spend time inside your operation: shadowing your team, mapping workflows and following the money, to pinpoint where time and margin are leaking.", href: "/services#operational-efficiency-audit" },
  { icon: Bills, title: "Cut Costs Without Cutting Corners", text: "We review your recurring bills and vendor contracts line by line to catch errors, overcharges and better options, often improving service at the same time.", href: "/services#bill-vendor-cost-audit" },
  { icon: Compass, title: "Get a Clear Plan Forward", text: "You get prioritized, costed recommendations and a 30/60/90-day action plan. If you'd like, we stay on to help you put them in place.", href: "/services#implementation-support" },
];

const steps = [
  { t: "Listen", d: "A free conversation about your business, your goals, and what's keeping you up at night." },
  { t: "Discover", d: "We gather the data: bills, contracts, workflows, and time with the people doing the work." },
  { t: "Analyze", d: "We benchmark, quantify every finding, and separate quick wins from bigger moves." },
  { t: "Act", d: "You get a clear, prioritized plan. We can help you carry it out and make it stick." },
];

export default async function Home() {
  const posts = await listPosts(3);
  return (
    <>
      <section className="dark hero">
        <Topo />
        <div className="wrap">
          <div>
            <span className="eyebrow">Business Consulting for Owner-Led Companies</span>
            <h1>Find the profit hiding in <em>your operations.</em></h1>
            <p className="lead">Selah helps struggling and growing businesses uncover the inefficiencies and overcharges eating their margins, then builds a clear plan to fix them. Turn insight into action.</p>
            <div className="btn-row">
              <Link href="/book" className="btn primary shimmer"><Calendar /> Book a Free Consultation</Link>
              <Link href="/services" className="btn ghost-dark">Explore Services <Arrow /></Link>
            </div>
            <div className="hero-proof">
              <span><Check /> Vendor-neutral</span>
              <span><Check /> No referral fees</span>
              <span><Check /> Bill audits: no savings, no fee</span>
            </div>
          </div>
          <Image className="hero-mark" src="/brand/lion-champagne.png" alt="" width={1024} height={1065} priority />
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Sound Familiar?</span>
            <h2>Working harder isn&apos;t fixing the bottom line.</h2>
            <p className="lead">Most margin problems aren&apos;t effort problems. They come from small leaks in processes, bills and systems that nobody has had time to look at. That&apos;s what we look at.</p>
          </div>
          <div className="pains">
            {pains.map((p) => (<div key={p}><Alert /><span>{p}</span></div>))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">What We Do</span>
            <h2>Clarity first. Then action.</h2>
            <p className="lead">Three ways we help you protect and grow your margins.</p>
          </div>
          <div className="grid g3">
            {pillars.map(({ icon: I, title, text, href }) => (
              <div className="card" key={title}>
                <div className="icon-badge"><I /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link className="card-link" href={href}>Learn more <Arrow width={16} height={16} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <Topo />
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">How It Works</span>
            <h2 style={{ color: "#fff" }}>A simple, proven process.</h2>
            <p className="lead">No jargon, no 200-page binders. Just a clear look at your business and a plan you can act on.</p>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.t}>
                <div className="num">{i + 1}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Why Selah</span>
            <h2>On your side of the table.</h2>
          </div>
          <div className="promise">
            <div><div className="icon-badge"><Shield /></div><b>Vendor-Neutral</b><p>We don&apos;t sell software or take referral fees, so every recommendation is about what&apos;s best for you.</p></div>
            <div><div className="icon-badge"><Trend /></div><b>Results You Can Measure</b><p>Every finding comes with an estimated dollar impact, so you know exactly what&apos;s worth doing first.</p></div>
            <div><div className="icon-badge"><Bills /></div><b>Aligned Incentives</b><p>Our bill and vendor audits are paid only from verified savings. No savings, no fee.</p></div>
          </div>
        </div>
      </section>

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
