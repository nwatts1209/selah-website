"use client";
import { useState } from "react";

// "What could be leaking?" Monthly recurring bills x 12 x an illustrative 5–15%. Not a quote.
const fmt = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
const MIN = 2000, MAX = 60000;

export default function LeakSlider() {
  const [v, setV] = useState(12000);
  return (
    <div className="p-meter rv">
      <h3>What could be <em>leaking?</em></h3>
      <div className="top">
        <label htmlFor="spend">Monthly recurring bills <b>{fmt(v)}</b></label>
        <span className="mono">phones, internet, card fees, software, waste, leases</span>
      </div>
      <input id="spend" type="range" min={MIN} max={MAX} step={500} value={v} onChange={(e) => setV(+e.target.value)}
        aria-describedby="spend-note" style={{ ["--f" as string]: `${((v - MIN) / (MAX - MIN)) * 100}%` }} />
      <div className="out"><b>{fmt(v * 12 * 0.05)} – {fmt(v * 12 * 0.15)}</b><span>a year in typical findings</span></div>
      <p className="mono" id="spend-note">An illustrative 5–15% planning range, not a quote. Your audit finds the real number.</p>
    </div>
  );
}
