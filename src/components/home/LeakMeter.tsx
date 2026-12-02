"use client";
import { useEffect, useRef, useState } from "react";
import { leak } from "@/lib/site";

// "So far this year, a business your size likely leaked about…" An illustration only:
// about leak.perPersonYear dollars per person per year, times the share of the year that has passed.
const fmt = (v: number) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function LeakMeter() {
  const [size, setSize] = useState(leak.sizes[1]);
  const big = useRef<HTMLDivElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    const yr = size * leak.perPersonYear;
    const ytd = () => { const n = new Date(); const s = new Date(n.getFullYear(), 0, 1); return yr * ((n.getTime() - s.getTime()) / (365 * 864e5)); };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = shown.current, to = ytd(), t0 = performance.now();
    let raf = 0;
    const step = () => {
      const k = reduce ? 1 : Math.min(1, (performance.now() - t0) / 1600);
      const e = 1 - Math.pow(1 - k, 3);
      shown.current = k < 1 ? from + (to - from) * e : ytd();
      if (big.current) big.current.textContent = fmt(shown.current);
      raf = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return (
    <div className="h-meter">
      <div className="h-mono">So far this year, a business your size likely leaked about</div>
      <div className="big" ref={big} aria-live="off">$0.00</div>
      <div className="sz" role="radiogroup" aria-label="Team Size">
        {leak.sizes.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={n === size} className={n === size ? "on" : ""} onClick={() => setSize(n)}>{n} people</button>
        ))}
      </div>
      <small>≈ <b>${(size * leak.perPersonYear).toLocaleString("en-US")}</b> a year in billing errors, unused tools and busywork. An illustration, not a quote; your free consultation finds the real number.</small>
    </div>
  );
}
