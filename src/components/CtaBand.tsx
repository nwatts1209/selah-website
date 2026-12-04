import Link from "next/link";
import Topo from "./Topo";
import { getSettings } from "@/lib/content";
import { accent } from "@/lib/prose";

export default async function CtaBand({ title, text, gold = 4 }: { title?: string; text?: string; gold?: number }) {
  const s = await getSettings();
  const [a, b] = accent(title ?? s.ctaTitle, gold);
  return (
    <section className="section dark deep cta-band" data-ink>
      <div className="h-fphoto" aria-hidden="true" />
      <Topo />
      <div className="wrap rv">
        <span className="eyebrow">{s.ctaEyebrow}</span>
        <h2>{a} <em>{b}</em></h2>
        <p className="lead">{text ?? s.ctaText}</p>
        <div className="btn-row">
          <Link href="/book" className="btn primary shimmer">{s.ctaButton}</Link>
        </div>
      </div>
    </section>
  );
}
