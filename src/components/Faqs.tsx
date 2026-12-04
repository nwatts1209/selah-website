import type { Faq } from "@/lib/defaults";
import JsonLd from "./JsonLd";
import { Plus } from "./Icons";

export default function Faqs({ title = "Common Questions", faqs, eyebrow = "FAQ" }: { title?: string; faqs: Faq[]; eyebrow?: string }) {
  const list = faqs.filter((f) => f.q && f.a);
  if (!list.length) return null;
  return (
    <section className="section white">
      <div className="wrap faq-wrap">
        <div className="section-head center rv">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title.includes(": ") ? (<>{title.slice(0, title.indexOf(": ") + 1)} <em>{title.slice(title.indexOf(": ") + 2)}</em></>) : title}</h2>
        </div>
        <div className="faqs rv">
          {list.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<Plus /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  );
}
