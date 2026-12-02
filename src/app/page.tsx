import type { Metadata } from "next";
import Link from "next/link";
import Faqs from "@/components/Faqs";
import { Arrow, Calendar } from "@/components/Icons";
import LeakMeter from "@/components/home/LeakMeter";
import ServiceDeck from "@/components/home/ServiceDeck";
import DrawPath from "@/components/home/DrawPath";
import TopicChips from "@/components/home/TopicChips";
import { listPosts, formatDate } from "@/lib/blog";
import { getHome, getServices, getSettings } from "@/lib/content";
import { orbitColors, site } from "@/lib/site";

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
      {/* Hero: headline, leak meter, and the lion with its four floating cards */}
      <section className="dark h-hero">
        <div className="h-glow" aria-hidden="true" />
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
          <div className="h-orb" aria-hidden="true">
            <span className="ring" /><span className="ring r2" /><span className="ring r3" /><span className="planet"><i /></span>
            <div className="core"><span className="lion" /></div>
            {h.orbit.slice(0, 4).map((c, k) => (
              <div key={c.title} className={`chip c${k + 1}`} style={{ ["--c" as string]: orbitColors[k] }}><b><i />{c.title}</b>{c.text}</div>
            ))}
          </div>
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
        <div className="h-glow soft" aria-hidden="true" />
        <ServiceDeck services={services} eyebrow="Our Services" title="How we can" accent="help." text="Pick a service to see what we look at, what you get, and how it works." />
      </section>

      {/* Why Selah */}
      <section className="section cream">
        <div className="wrap h-why">
          <div className="h-collage rv" aria-hidden="true">
            <div className="tile t1"><small>Typical engagement</small><b>2–10</b><small>weeks, with quick wins along the way</small></div>
            <div className="tile t2"><small>Referral fees we take</small><b>$0</b><small>We&apos;re on your side of the table</small></div>
            <div className="tile t3"><small>Your plan</small><b>30/60/90</b><small>day action plan, costed and prioritized</small></div>
            <div className="sticker">Vendor<br />Neutral</div>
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
      <section className="section white">
        <div className="wrap h-pgrid">
          <div className="rv">
            <span className="eyebrow">{h.painsEyebrow}</span>
            <h2>{h.painsTitle}</h2>
            <p className="lead">{h.painsText}</p>
            <div className="h-pphoto" role="img" aria-label="Hands at work on a job" />
          </div>
          <div className="h-plist">{h.pains.map((p) => (<div className="rv" key={p}>{p}</div>))}</div>
        </div>
      </section>

      {/* How it works */}
      <section className="dark section">
        <div className="h-glow soft" aria-hidden="true" />
        <div className="wrap">
          <div className="section-head center rv">
            <span className="eyebrow">{h.stepsEyebrow}</span>
            <h2>{h.stepsTitle}</h2>
            <p className="lead">{h.stepsText}</p>
          </div>
          <DrawPath />
          <div className="h-stp">
            {h.steps.map((st, i) => (<div className="rv" key={st.title}><b>{pad(i + 1)}</b><h3>{st.title}</h3><p>{st.text}</p></div>))}
          </div>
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
      <section className="dark section h-final">
        <div className="h-fphoto" aria-hidden="true" />
        <div className="h-glow" aria-hidden="true" />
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
