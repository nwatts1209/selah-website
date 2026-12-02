import Link from "next/link";
import Topo from "./Topo";
import { Calendar } from "./Icons";
import { getSettings } from "@/lib/content";

export default async function CtaBand({ title, text }: { title?: string; text?: string }) {
  const s = await getSettings();
  return (
    <section className="section dark deep cta-band">
      <div className="h-fphoto" aria-hidden="true" />
      <Topo />
      <div className="wrap">
        <span className="eyebrow">{s.ctaEyebrow}</span>
        <h2>{title ?? s.ctaTitle}</h2>
        <p className="lead">{text ?? s.ctaText}</p>
        <div className="btn-row">
          <Link href="/book" className="btn primary shimmer"><Calendar /> {s.ctaButton}</Link>
        </div>
      </div>
    </section>
  );
}
