import Link from "next/link";
import Topo from "./Topo";
import { Calendar } from "./Icons";

export default function CtaBand({ title = "Let's Find Out If We Can Help", text = "Book a free, no-pressure 30-minute consultation. We'll look at where your business is losing time and money, and tell you honestly whether we're the right fit." }: { title?: string; text?: string }) {
  return (
    <section className="section dark deep cta-band">
      <Topo />
      <div className="wrap">
        <span className="eyebrow">Free Consultation</span>
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <div className="btn-row">
          <Link href="/book" className="btn primary shimmer"><Calendar /> Schedule My Free Consultation</Link>
        </div>
      </div>
    </section>
  );
}
