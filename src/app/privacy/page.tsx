import type { Metadata } from "next";
import Topo from "@/components/Topo";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default async function Privacy() {
  const s = await getSettings();
  const site = { name: s.businessName, email: s.email };
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap article"><span className="eyebrow">Legal</span><h1>Privacy Policy</h1></div>
      </section>
      <section className="section white">
        <div className="wrap article prose">
          <p>{site.name} respects your privacy. This page explains what we collect through this website and how we use it.</p>
          <h2>What We Collect</h2>
          <p>When you request a consultation, we collect the information you enter in the form, such as your name, email, phone number, company and the details you choose to share about your business.</p>
          <h2>How We Use It</h2>
          <p>We use it only to respond to your request, schedule a conversation and, if you become a client, deliver our services. We do not sell, rent or share your information with third parties for marketing.</p>
          <h2>How We Store It</h2>
          <p>Your information is stored securely with our service providers and is accessible only to Selah staff.</p>
          <h2>Your Choices</h2>
          <p>You can ask us to update or delete your information at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
