"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Service } from "@/lib/defaults";

const pad = (n: number) => String(n).padStart(2, "0");

// Services: a tab list beside one glass panel. It moves to the next service every 9 seconds until someone clicks a tab.
export default function ServiceTabs({ services, eyebrow, title, accent, text }: { services: Service[]; eyebrow: string; title: string; accent: string; text: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const n = services.length;

  useEffect(() => {
    if (!auto || n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((k) => (k + 1) % n), 9000);
    return () => clearTimeout(t);
  }, [i, auto, n]);

  if (!n) return null;
  const s = services[i];
  const cols = ([["What we look at", s.lookAt], ["What you get", s.deliverables.length ? s.deliverables : s.outcomes], ["How it works", s.howItWorks]] as [string, string[]][]).filter(([, l]) => l.length);

  return (
    <div className="wrap">
      <div className="rv">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title} <em>{accent}</em></h2>
        <p className="lead">{text}</p>
      </div>
      <div className={`h-svcg rv${auto ? "" : " paused"}`}>
        <div className="h-tabs" role="tablist" aria-label="Services">
          {services.map((x, k) => (
            <button key={x.slug} type="button" role="tab" id={`svc-tab-${k}`} aria-selected={k === i} aria-controls="svc-panel" onClick={() => { setAuto(false); setI(k); }}>
              <span>{pad(k + 1)}</span>{x.name}<i key={k === i ? `on-${i}` : "off"} />
            </button>
          ))}
        </div>
        <div className="h-sp" id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${i}`}>
          <div className="swap" key={s.slug}>
            <div className="ph" style={s.photo ? { backgroundImage: `url(${s.photo})` } : undefined}>
              {s.tag ? <span className="tag">{s.tag}</span> : <span />}
              <span className="num">{pad(i + 1)}</span>
            </div>
            <div className="bd">
              <span className="h-mono">{pad(i + 1)} / {pad(n)}</span>
              <h3>{s.name}</h3>
              <p className="sum">{s.summary}</p>
              {cols.length > 0 && (
                <div className="cols">
                  {cols.map(([t, l]) => (<div key={t}><h4>{t}</h4>{t === "How it works" ? <ol>{l.map((x) => (<li key={x}>{x}</li>))}</ol> : <ul>{l.map((x) => (<li key={x}>{x}</li>))}</ul>}</div>))}
                </div>
              )}
              <div className="foot">
                {s.bestFor ? <p><b>Best for:</b> {s.bestFor}</p> : <span />}
                <Link className="go" href={`/services/${s.slug}`}>Learn more →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
