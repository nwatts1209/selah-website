"use client";
import { useEffect, useRef } from "react";
import type { Tile } from "@/lib/defaults";

// Hero: a sample month of costs flows through three checks into a 30/60/90 plan, in a tilted glass window.
// The check and plan labels are the four "orbit" cards from the portal's website editor. The bill is a fixed illustration.
const BILL: { label: string; amt: string; hit?: number }[] = [
  { label: "Payroll software", amt: "$410.00" },
  { label: "CRM + 2 add-ons", amt: "$486.00", hit: 0 },
  { label: "Phones & internet", amt: "$642.18" },
  { label: "Card processing", amt: "$1,214.60", hit: 1 },
  { label: "Waste pickup", amt: "$310.00" },
  { label: "Admin re-keying", amt: "18 hrs", hit: 2 },
];
const FOUND = [2640, 3920, 9360]; // sample yearly dollars per finding
const money = (v: number) => "$" + Math.round(v).toLocaleString("en-US");

export default function AuditFlow({ cards }: { cards: Tile[] }) {
  const glass = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  const checks = cards.slice(0, 3);
  const plan = cards[3] ?? { title: "Clear 30/60/90 plan", text: "Quick wins first" };

  useEffect(() => {
    const fl = flow.current, gl = glass.current;
    if (!fl || !gl) return;
    const q = <T extends Element>(s: string) => [...fl.querySelectorAll<T>(s)];
    const wires = fl.querySelector("svg")!;
    const hits = q<HTMLElement>(".l[data-k]").sort((a, b) => +a.dataset.k! - +b.dataset.k!);
    const nodes = q<HTMLElement>(".node.chk");
    const sum = fl.querySelector<HTMLElement>(".node.sum")!;
    const sumN = sum.querySelector("b")!;
    const pct = gl.querySelector<HTMLElement>(".pct")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;

    const layout = () => {
      const W = fl.clientWidth, H = fl.clientHeight, narrow = W < 470, fr = fl.getBoundingClientRect();
      const pt = (el: Element, side: "l" | "r") => { const r = el.getBoundingClientRect(); return [(side === "r" ? r.right : r.left) - fr.left, r.top - fr.top + r.height / 2]; };
      if (narrow) {
        let y = 0;
        nodes.forEach((c) => { c.style.left = W - c.offsetWidth + "px"; c.style.top = y + "px"; y += c.offsetHeight + 8; });
        sum.style.left = W - sum.offsetWidth + "px"; sum.style.top = H - sum.offsetHeight + "px";
      } else {
        nodes.forEach((c, i) => { c.style.left = W * 0.41 + "px"; c.style.top = H * 0.1 + i * H * 0.29 + "px"; });
        sum.style.left = W - sum.offsetWidth + "px"; sum.style.top = H * 0.36 + "px";
      }
      const paths: string[] = [];
      hits.forEach((h, i) => {
        const n = nodes[i]; if (!n) return;
        const a = pt(h, "r"), b = pt(n, "l"), c = pt(n, "r"), e = pt(sum, "l");
        paths.push(`M${a[0]} ${a[1]} C ${a[0] + 40} ${a[1]}, ${b[0] - 40} ${b[1]}, ${b[0]} ${b[1]}`);
        if (narrow) {
          const r = n.getBoundingClientRect(), sr = sum.getBoundingClientRect();
          const x0 = r.left - fr.left + 12 + i * 10, y0 = r.bottom - fr.top, x1 = sr.left - fr.left + 20 + i * 30, y1 = sr.top - fr.top;
          paths.push(`M${x0} ${y0} C ${x0} ${y0 + 30}, ${x1} ${y1 - 30}, ${x1} ${y1}`);
        } else paths.push(`M${c[0]} ${c[1]} C ${c[0] + 30} ${c[1]}, ${e[0] - 30} ${e[1]}, ${e[0]} ${e[1]}`);
      });
      wires.innerHTML = paths.map((p) => `<path class="wire" d="${p}"/>`).join("") + paths.map((p) => `<path class="pulse" d="${p}"/>`).join("");
    };
    const ro = new ResizeObserver(layout); ro.observe(fl); layout();
    document.fonts?.ready.then(() => alive && layout());

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const run = async () => {
      await wait(1200);
      while (alive) {
        let found = 0; sumN.textContent = money(0); pct.textContent = "0%";
        hits.forEach((h) => h.classList.remove("hit")); [...nodes, sum].forEach((c) => c.classList.remove("lit"));
        await wait(700);
        for (let i = 0; i < hits.length && alive; i++) {
          hits[i].classList.add("hit"); await wait(450);
          const ps = [...wires.querySelectorAll<SVGPathElement>(".pulse")];
          for (const [k, p] of [ps[i * 2], ps[i * 2 + 1]].entries()) {
            if (!p) continue;
            const L = p.getTotalLength(); p.style.strokeDasharray = `14 ${L + 20}`;
            p.animate([{ strokeDashoffset: L + 14 }, { strokeDashoffset: 0 }], { duration: 700, easing: "ease-in-out" });
            await wait(700); if (k === 0) nodes[i]?.classList.add("lit");
          }
          sum.classList.add("lit");
          const from = found; found += FOUND[i]; const st = performance.now();
          await new Promise<void>((r) => { const f = (n: number) => { const k = Math.min(1, (n - st) / 600); sumN.textContent = money(from + (found - from) * k); if (k < 1) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); });
          pct.textContent = Math.round(((i + 1) / 3) * 100) + "%"; await wait(400);
        }
        await wait(3800);
      }
    };
    if (reduce) { hits.forEach((h) => h.classList.add("hit")); [...nodes, sum].forEach((c) => c.classList.add("lit")); sumN.textContent = money(FOUND.reduce((a, b) => a + b, 0)); pct.textContent = "100%"; }
    else run();

    const tilt = (e: PointerEvent) => { if (!reduce && innerWidth > 760) gl.style.transform = `rotateY(${-12 + (e.clientX / innerWidth - 0.5) * 8}deg) rotateX(${5 - (e.clientY / innerHeight - 0.5) * 6}deg)`; };
    addEventListener("pointermove", tilt, { passive: true });
    return () => { alive = false; ro.disconnect(); removeEventListener("pointermove", tilt); };
  }, []);

  return (
    <div className="h-win" aria-label="Sample audit, for illustration">
      <div className="h-glass" ref={glass}>
        <div className="gh"><b>Sample audit</b><span className="h-mono">1 business / 3 leaks</span><span className="h-mono pct">0%</span></div>
        <div className="flow" ref={flow}>
          <svg aria-hidden="true" />
          <div className="bill">
            <div className="v">Monthly costs · sample</div>
            {BILL.map((l) => (
              <div className="l" key={l.label} data-k={l.hit}><span>{l.label}</span><span>{l.amt}</span></div>
            ))}
            <div className="t"><span>Total</span><span>$3,062.78</span></div>
          </div>
          {checks.map((c) => (<div className="node chk" key={c.title}><b>{c.title}</b><small>{c.text}</small></div>))}
          <div className="node sum"><small>{plan.title}</small><b>$0</b><small>a year · {plan.text}</small></div>
        </div>
        <div className="gfoot h-mono"><span>Sample numbers, for illustration</span><span>Vendor-neutral · no referral fees</span></div>
      </div>
    </div>
  );
}
