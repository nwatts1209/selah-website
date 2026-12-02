"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Service } from "@/lib/defaults";

const pad = (n: number) => String(n).padStart(2, "0");

// Stacked, swipeable service cards with chips and prev/next arrows.
export default function ServiceDeck({ services, eyebrow, title, accent, text }: { services: Service[]; eyebrow: string; title: string; accent: string; text: string }) {
  const [i, setI] = useState(0);
  const [h, setH] = useState<number | undefined>();
  const cards = useRef<(HTMLElement | null)[]>([]);
  const sx = useRef<number | null>(null);
  const n = services.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    const fit = () => { const c = cards.current[i]; if (c) setH(c.offsetHeight + 30); };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [i]);

  if (!n) return null;
  return (
    <div className="wrap h-deck">
      <div className="rv">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title} <em>{accent}</em></h2>
        <p className="lead">{text}</p>
        <div className="h-chips" role="tablist" aria-label="Services">
          {services.map((s, k) => (
            <button key={s.slug} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => go(k)}>{s.name}</button>
          ))}
        </div>
        <div className="h-navs">
          <button type="button" aria-label="Previous Service" onClick={() => go(i - 1)}>←</button>
          <button type="button" aria-label="Next Service" onClick={() => go(i + 1)}>→</button>
          <span className="ct">{pad(i + 1)} <small>/ {pad(n)}</small></span>
        </div>
      </div>
      <div
        className="h-stack rv"
        style={{ height: h }}
        onPointerDown={(e) => { sx.current = e.clientX; }}
        onPointerUp={(e) => { if (sx.current != null && Math.abs(e.clientX - sx.current) > 40) go(i + (e.clientX < sx.current ? 1 : -1)); sx.current = null; }}
      >
        {services.map((s, k) => {
          const o = (k - i + n) % n;
          const cols = [["What we look at", s.lookAt], ["What you get", s.deliverables.length ? s.deliverables : s.outcomes], ["How it works", s.howItWorks]].filter(([, l]) => (l as string[]).length) as [string, string[]][];
          return (
            <article
              key={s.slug}
              ref={(el) => { cards.current[k] = el; }}
              className={`h-card${o ? " is-back" : ""}`}
              aria-hidden={o ? true : undefined}
              style={{ zIndex: 10 - o, opacity: o > 1 ? 0 : 1, transform: `translate(${o * 12}px,${o * 14}px) scale(${1 - o * 0.03})`, pointerEvents: o ? "none" : "auto" }}
            >
              <div className="art" style={s.photo ? { backgroundImage: `linear-gradient(180deg,rgba(10,14,26,.15),rgba(10,14,26,.55)),url(${s.photo})` } : undefined}>
                {s.tag && <span className="tag">{s.tag}</span>}
                <span className="num">{pad(k + 1)}</span>
              </div>
              <div className="body">
                <h3>{s.name}</h3>
                <p className="sum">{s.summary}</p>
                {cols.length > 0 && (
                  <div className="cols">
                    {cols.map(([t, l]) => (<div key={t}><h4>{t}</h4><ul>{l.map((x) => (<li key={x}>{x}</li>))}</ul></div>))}
                  </div>
                )}
                <div className="foot">
                  {s.bestFor && <span><b>Best for:</b> {s.bestFor}</span>}
                  <Link className="go" href={`/services/${s.slug}`} tabIndex={o ? -1 : undefined}>Learn more →</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
