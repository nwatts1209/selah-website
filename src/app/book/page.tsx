import type { Metadata } from "next";
import Topo from "@/components/Topo";
import BookForm from "./BookForm";
import { Mail } from "@/components/Icons";
import { getSettings } from "@/lib/content";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Book a Free Consultation | Chattanooga Business Consultant",
  description: "Schedule a free, no-pressure 30-minute consultation with Selah Consulting to see if we can help your business cut costs and run more efficiently.",
  alternates: { canonical: "/book" },
};

export default async function Book() {
  const site = await getSettings();
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">Free Consultation</span>
          <h1>Schedule a free consultation to see if we can help.</h1>
          <p className="lead">A relaxed, 30-minute conversation about your business. No pitch deck, no pressure, and no cost.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap book">
          <BookForm bookingUrl={site.bookingUrl} />
          <aside className="side-card">
            <h3>What to Expect</h3>
            <ol>
              <li><span><b>Tell us a little</b>Share a few details so we can come prepared.</span></li>
              <li><span><b>We&apos;ll confirm a time</b>We reach out within one business day.</span></li>
              <li><span><b>30-minute call</b>We talk through what&apos;s working, what isn&apos;t, and where the money goes.</span></li>
              <li><span><b>An honest answer</b>If we can help, we&apos;ll explain how. If not, we&apos;ll say so.</span></li>
            </ol>
            <hr />
            {site.phone && <p style={{ margin: "0 0 10px", fontSize: 15.5 }}>Call <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} style={{ color: "var(--champagne)", fontWeight: 600 }}>{site.phone}</a></p>}
            <p style={{ margin: 0, fontSize: 15.5 }}>Prefer email?</p>
            <a href={`mailto:${site.email}`} style={{ color: "var(--champagne)", fontWeight: 600, display: "inline-flex", gap: 8, alignItems: "center", textDecoration: "none", marginTop: 6 }}><Mail width={18} height={18} /> {site.email}</a>
          </aside>
        </div>
      </section>
      <Breadcrumbs items={[{ name: "Book a Consultation", path: "/book" }]} />
    </>
  );
}
