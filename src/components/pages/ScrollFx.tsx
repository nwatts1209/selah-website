"use client";
import { useEffect } from "react";

// Scroll effects for the inner pages, all driven by data attributes in the page markup:
//  [data-steps]   numbered steps light up (and a gold line fills) as you read down
//  [data-lightup] list items check themselves off as they come into view
//  [data-spy]     a side list (services rail / "In This Article") highlights the section you're reading
//  [data-progress] a thin bar fills as you read the element named in data-progress
export default function ScrollFx() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const run = () => {
      raf = 0;
      const H = innerHeight;
      document.querySelectorAll<HTMLElement>("[data-steps]").forEach((st) => {
        const r = st.getBoundingClientRect();
        const p = reduce ? 1 : Math.max(0, Math.min(1, (H * 0.7 - r.top) / r.height));
        st.style.setProperty("--fill", String(p));
        const li = st.querySelectorAll("li");
        li.forEach((l, i) => l.classList.toggle("on", p >= (i + 0.35) / li.length));
      });
      document.querySelectorAll<HTMLElement>("[data-lightup] li").forEach((li) => {
        if (reduce || li.getBoundingClientRect().top < H * 0.78) li.classList.add("on");
      });
      document.querySelectorAll<HTMLElement>("[data-spy]").forEach((nav) => {
        const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
        let on = "";
        links.forEach((a) => { const t = document.getElementById(decodeURIComponent(a.hash.slice(1))); if (t && t.getBoundingClientRect().top < H * 0.4) on = a.hash; });
        if (!on && links[0] && nav.dataset.spy === "first") on = links[0].hash;
        links.forEach((a) => a.classList.toggle("on", a.hash === on));
      });
      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((bar) => {
        const el = document.getElementById(bar.dataset.progress || "");
        if (!el) return;
        const r = el.getBoundingClientRect();
        bar.style.transform = `scaleX(${Math.max(0, Math.min(1, (H * 0.3 - r.top) / Math.max(1, r.height - H * 0.5)))})`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
