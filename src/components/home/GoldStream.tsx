"use client";
import { useEffect, useRef } from "react";

// A thin gold line down the left edge of the home page that draws itself as you scroll.
const D = "M12 0 C 2 120, 22 260, 12 380 S 2 640, 12 760 S 22 920, 12 1000";

export default function GoldStream() {
  const lit = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = lit.current;
    if (!el) return;
    const L = el.getTotalLength();
    el.style.strokeDasharray = String(L);
    let raf = 0;
    const draw = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const k = max > 0 ? scrollY / max : 0;
      el.style.strokeDashoffset = String(L * (1 - Math.min(1, k * 1.05)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="h-stream" aria-hidden="true">
      <svg preserveAspectRatio="none" viewBox="0 0 24 1000"><path className="bed" d={D} /><path ref={lit} d={D} /></svg>
    </div>
  );
}
