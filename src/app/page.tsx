import type { Metadata } from "next";
import Link from "next/link";
import Faqs from "@/components/Faqs";
import { Arrow, Calendar } from "@/components/Icons";
import LeakMeter from "@/components/home/LeakMeter";
import ServiceTabs from "@/components/home/ServiceTabs";
import StepsPath from "@/components/home/StepsPath";
import TopicChips from "@/components/home/TopicChips";
import AuditFlow from "@/components/home/AuditFlow";
import InkSmoke from "@/components/home/InkSmoke";
import GoldStream from "@/components/home/GoldStream";
import PainCheck from "@/components/home/PainCheck";
import IntroRing, { introScript } from "@/components/home/IntroRing";
import "./home.css";
import { listPosts, formatDate } from "@/lib/blog";
import { getHome, getServices, getSettings } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const h = await getHome();
  return { title: { absolute: h.seoTitle }, description: h.seoDescription, alternates: { canonical: "/" } };
}

// Blog cards without their own image get one of these, in order.
const blogPhotos = ["/photos/consult.jpg", "/photos/efficiency.jpg", "/photos/calc.jpg"];
const pad = (n: number) => String(n).padStart(2, "0");

export default async function Home() {
  const [h, s, services, posts] = await Promise.all([getHome(), getSettings(), getServices(), listPosts(3)]);
  const words = h.tickerWords.length ? h.tickerWords : [];
  return (
    <div className="home">
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <IntroRing />
      <InkSmoke />
      <GoldStream />
      {/* Hero: headline, leak meter, and a live sample audit (its labels are the four "orbit" cards) */}
      <section className="dark h-hero" data-ink>
        <div className="wrap h-hgrid">
          <div>
            <span className="eyebrow">{h.heroEyebrow}</span>
            <h1>{h.heroTitle} <em>{h.heroAccent}</em></h1>
            <p className="lead">{h.heroText}</p>
            <div className="btn-row">
              <Link href="/book" className="btn primary"><Calendar /> {h.heroButton}</Link>
              <Link href="#services" className="btn ghost-dark">Explore Services <Arrow /></Link>
            </div>
            <div className="h-ticks">{h.heroBullets.map((b) => (<span key={b}>{b}</span>))}</div>
            <LeakMeter />
          </div>
          <AuditFlow cards={h.orbit} />
        </div>
      </section>

      {words.length > 0 && (
        <div className="h-tick" aria-hidden="true">
          <div className="row">{[...words, ...words].map((w, k) => (<span key={k}><span>{w}</span><i>✦</i></span>))}</div>
        </div>
      )}

      {/* What we do */}
      <section className="section white">
        <div className="wrap">
          <div className="section-head center rv">
            <span className="eyebrow">{h.pillarsEyebrow}</span>
            <h2>{h.pillarsTitle}</h2>
            <p className="lead">{h.pillarsText}</p>
          </div>
          <div className="h-cards3">
            {h.pillars.map((t, k) => (
              <div className="h-ccard rv" key={t.title}>
                <span className="n">{pad(k + 1)}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                {t.href && <Link className="card-link" href={t.href}>Learn more <Arrow width={16} height={16} /></Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services deck */}
      <section className="dark section h-svc" id="services">
        <ServiceTabs services={services} eyebrow="Our Services" title="How we can" accent="help." text="Pick a service to see what we look at, what you get, and how it works." />
      </section>

      {/* Why Selah */}
      <section className="section cream">
        <div className="wrap h-why">
          <div className="h-collage rv" aria-hidden="true">
            <div className="tile t1"><small>Typical engagement</small><b>2–10</b><small>weeks, with quick wins along the way</small></div>
            <div className="tile t2"><small>Referral fees we take</small><b>$0</b><small>We&apos;re on your side of the table</small></div>
            <div className="tile t3"><small>Your plan</small><b>30/60/90</b><small>day action plan, costed and prioritized</small></div>
            <div className="sticker"><span className="lion" />Vendor<br />Neutral</div>
          </div>
          <div className="rv">
            <span className="eyebrow">{h.whyEyebrow}</span>
            <h2>{h.whyTitle}</h2>
            <p className="lead">We don&apos;t sell software or take referral fees, so every recommendation is about what&apos;s best for you, and every finding comes with a dollar figure.</p>
          </div>
          <div className="h-feat">
            {h.why.map((t) => (<div className="rv" key={t.title}><h3>{t.title}</h3><p>{t.text}</p></div>))}
          </div>
        </div>
      </section>

      {/* Sound familiar? */}
      <section className="dark section h-fam">
        <div className="wrap h-pgrid">
          <div className="rv">
            <span className="eyebrow">{h.painsEyebrow}</span>
            <h2>{h.painsTitle}</h2>
            <p className="lead">{h.painsText}</p>
          </div>
          <div className="rv"><PainCheck pains={h.pains} /></div>
        </div>
      </section>

      {/* How it works */}
      <section className="section white">
        <div className="wrap">
          <div className="section-head center rv">
            <span className="eyebrow">{h.stepsEyebrow}</span>
            <h2>{h.stepsTitle}</h2>
            <p className="lead">{h.stepsText}</p>
          </div>
          <div className="rv"><StepsPath steps={h.steps} /></div>
        </div>
      </section>

      {/* Service area, over the Chattanooga aerial photo */}
      <section className="dark h-area">
        <div className="h-areaph" role="img" aria-label={`${s.city} riverfront, Walnut Street Bridge and Lookout Mountain`} />
        <div className="wrap h-areagrid">
          <div className="rv">
            <span className="eyebrow">Local To {s.city}</span>
            <h2>Proudly serving {s.city} and the surrounding area.</h2>
            <p className="lead">On-site when it matters, remote when it&apos;s easier. We work with businesses across the region and beyond.</p>
            <Link href={site.localPath} className="btn ghost-dark">{s.city} Business Consulting <Arrow /></Link>
          </div>
          <div className="h-towns rv">{s.serviceAreas.map((a) => (<span key={a}>{a}</span>))}</div>
        </div>
      </section>

      <Faqs title={h.faqTitle} faqs={h.faqs} />

      {posts.length > 0 && (
        <section className="section cream">
          <div className="wrap">
            <div className="section-head rv h-blog-head">
              <div>
                <span className="eyebrow">Insights</span>
                <h2>From the blog</h2>
              </div>
              <Link href="/blog" className="btn">All Articles <Arrow /></Link>
            </div>
            <div className="h-blog">
              {posts.map((p, k) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="rv">
                  <span className="bimg" style={{ backgroundImage: `url(${blogPhotos[k % blogPhotos.length]})` }} />
                  {p.category && <span className="k">{p.category}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <small>{formatDate(p.published_at)}{p.read_minutes ? ` · ${p.read_minutes} min read` : ""}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final call to action */}
      <section className="dark section h-final" data-ink>
        <div className="wrap center rv">
          <span className="eyebrow">{s.ctaEyebrow}</span>
          <h2>{s.ctaTitle}</h2>
          <p className="lead">{s.ctaText}</p>
          <TopicChips button={s.ctaButton} />
        </div>
      </section>
    </div>
  );
}
