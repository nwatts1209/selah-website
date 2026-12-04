"use client";
import { useEffect, useRef, useState } from "react";
import type { Tile } from "@/lib/defaults";

const pad = (n: number) => String(n).padStart(2, "0");
const D = "M0 50 C 120 10, 220 10, 125 40 S 330 70, 375 40 S 560 0, 625 40 S 820 70, 875 40 S 980 20, 1000 30";
const DOTS = [125, 375, 625, 875];

// How it works: the gold line draws itself as you scroll and lights each step as it passes.
export default function StepsPath({ steps }: { steps: Tile[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = line.current, w = wrap.current;
    if (!el || !w) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setLit(steps.length); return; }
    const L = el.getTotalLength();
    el.style.strokeDasharray = String(L);
    const draw = () => {
      const r = w.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (r.height * 0.9 + innerHeight * 0.2)));
      el.style.strokeDashoffset = String(L * (1 - p));
      setLit(steps.filter((_, i) => p >= i * 0.25 + 0.08).length);
    };
    draw();
    addEventListener("scroll", draw, { passive: true }); addEventListener("resize", draw);
    return () => { removeEventListener("scroll", draw); removeEventListener("resize", draw); };
  }, [steps]);

  return (
    <div ref={wrap}>
      <svg className="h-path2" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
        <path className="bed" d={D} />
        <path className="lit" ref={line} d={D} />
        {DOTS.slice(0, steps.length).map((x, i) => (<circle key={x} cx={x} cy={40} r={7} className={i < lit ? "on" : undefined} />))}
      </svg>
      <div className="h-stp lt">
        {steps.map((st, i) => (
          <div key={st.title} className={i < lit ? "on" : undefined}><b>{pad(i + 1)}</b><h3>{st.title}</h3><p>{st.text}</p></div>
        ))}
      </div>
    </div>
  );
}
