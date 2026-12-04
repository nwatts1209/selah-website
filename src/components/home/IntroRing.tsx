"use client";
import { useEffect } from "react";

// First visit only: a gold ring counts to 100 around the lion, then the lion glides into the header logo.
// A tiny inline script decides before paint whether to show it (never with reduced motion), and CSS hides it
// on its own after a few seconds, so it can never get stuck on screen.
const KEY = "selah-intro-seen";
export const introScript = `try{if(!localStorage.getItem("${KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-on")}catch(e){}`;

export default function IntroRing() {
  useEffect(() => {
    const root = document.documentElement;
    try { localStorage.setItem(KEY, "1"); } catch {}
    if (!root.classList.contains("intro-on")) return;
    const box = document.getElementById("h-intro");
    const ring = box?.querySelector<SVGCircleElement>(".rg");
    const num = box?.querySelector<HTMLElement>(".n");
    const lion = box?.querySelector<HTMLElement>(".lion");
    if (!box || !ring || !num || !lion) return;
    const L = 339.3, st = performance.now();
    let raf = 0, t = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - st) / 1000), e = 1 - Math.pow(1 - k, 3);
      ring.style.strokeDashoffset = String(L * (1 - e)); num.textContent = String(Math.round(e * 100)); lion.style.opacity = String(e);
      if (k < 1) { raf = requestAnimationFrame(step); return; }
      const mark = document.querySelector(".hdr .brandmark")?.getBoundingClientRect();
      box.classList.add("go");
      if (mark) lion.style.transform = `translate(${mark.left + mark.width / 2 - innerWidth / 2}px,${mark.top + mark.height / 2 - innerHeight / 2}px) scale(${mark.width / 56})`;
      t = window.setTimeout(() => root.classList.remove("intro-on"), 650);
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); root.classList.remove("intro-on"); };
  }, []);

  return (
    <div className="h-intro" id="h-intro" aria-hidden="true">
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" className="bg" /><circle cx="60" cy="60" r="54" className="rg" transform="rotate(-90 60 60)" /></svg>
      <span className="lion" />
      <span className="n">0</span>
    </div>
  );
}
