"use client";
import { useEffect, useRef } from "react";

// The gold line through the four steps; it draws itself as you scroll down.
export default function DrawPath() {
  const p = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = p.current;
    if (!el) return;
    const L = el.getTotalLength();
    el.style.strokeDasharray = String(L);
    const draw = () => {
      const r = el.getBoundingClientRect();
      const g = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.7)));
      el.style.strokeDashoffset = String(L * (1 - g));
    };
    draw();
    addEventListener("scroll", draw, { passive: true });
    return () => removeEventListener("scroll", draw);
  }, []);
  return (
    <svg className="h-path" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <path ref={p} d="M60 70 C 200 10, 300 10, 375 50 S 560 90, 625 50 S 820 10, 940 40" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <g fill="var(--navy)" stroke="var(--gold)" strokeWidth="2.5"><circle cx="60" cy="70" r="9" /><circle cx="375" cy="50" r="9" /><circle cx="625" cy="50" r="9" /><circle cx="940" cy="40" r="9" /></g>
    </svg>
  );
}
