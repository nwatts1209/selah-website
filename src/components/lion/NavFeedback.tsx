"use client";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Lion from "./Lion";
import { pageName } from "./pageName";

// Loading feedback for every page change (timing copied from the portal's approved loading-lion mockup):
//  - every tap answers with a soft gold ripple
//  - a gold line runs across the top with a tiny crown, creeping toward 90% until the page arrives
//  - only if the page takes longer than 0.7s: the lion fills with gold over a faint outline of the page
//  - after 6s: "Still Loading…", the lion glows, Cancel appears
//  - a failed page: red line, tilted crown; offline: a banner with a grey crown
const LINES = {
  wait: ["Gathering the details…", "Lining up the numbers…", "Almost there…"],
  slow: ["Still working on it. Your connection or our server is slow right now.", "Nothing is lost. It will show up as soon as it arrives.", "You can keep waiting or cancel and come back."],
};
type Phase = "idle" | "pending" | "wait" | "slow" | "err";
const RIPPLE_ON = "a, button, summary, [role='button'], [role='tab'], label.chip, .card, .post-card";

export default function NavFeedback() {
  const path = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [name, setName] = useState("Page");
  const [p, setP] = useState(0);
  const [line, setLine] = useState(0);
  const [swap, setSwap] = useState(false);
  const [crowned, setCrowned] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [bar, setBar] = useState<{ on: boolean; w: number; bad: boolean }>({ on: false, w: 0, bad: false });
  const [off, setOff] = useState<{ on: boolean; back: boolean }>({ on: false, back: false });
  const [still, setStill] = useState(false); // reduced motion

  const timers = useRef<number[]>([]);
  const creep = useRef(0);
  const target = useRef<string | null>(null);
  const prevPath = useRef(path);
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout); timers.current = [];
    clearInterval(creep.current);
  }, []);
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const hideBar = useCallback((bad = false) => {
    setBar({ on: true, w: 100, bad });
    later(() => setBar({ on: false, w: 0, bad: false }), bad ? 900 : 350);
  }, []);

  const reset = useCallback(() => {
    clearAll();
    document.documentElement.classList.remove("ld-wait");
    setPhase("idle"); setCrowned(false); setLeaving(false); setLine(0); setP(0);
    target.current = null;
  }, [clearAll]);

  // A page change starts
  const start = useCallback((href: string, label: string) => {
    clearAll();
    target.current = href;
    setName(label); setCrowned(false); setLeaving(false); setLine(0);
    let v = 0.04;
    setP(v); setBar({ on: true, w: 8 + v * 88, bad: false }); setPhase("pending");
    creep.current = window.setInterval(() => { v = Math.min(0.9, v + (0.9 - v) * 0.07); setP(v); setBar((b) => ({ ...b, w: 8 + v * 88 })); }, 250);
    later(() => { document.documentElement.classList.add("ld-wait"); setPhase("wait"); }, 700);
    later(() => { setPhase("slow"); setLine(0); }, 6000);
  }, [clearAll]);

  // The page arrived: crown lands, lion fades, page slides up
  const finish = useCallback(() => {
    const was = phaseRef.current;
    clearInterval(creep.current);
    timers.current.forEach(clearTimeout); timers.current = [];
    target.current = null;
    if (was === "idle" || was === "err") return;
    setP(1); hideBar();
    if (was === "pending") { setPhase("idle"); return; }
    const pageIn = () => {
      document.documentElement.classList.remove("ld-wait");
      document.documentElement.classList.add("ld-pagein");
      setPhase("idle"); setCrowned(false); setLeaving(false);
      later(() => document.documentElement.classList.remove("ld-pagein"), 500);
    };
    if (still) { pageIn(); return; }
    setCrowned(true);
    later(() => { setLeaving(true); later(pageIn, 380); }, 650);
  }, [hideBar, still]);

  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  // Route arrived
  useEffect(() => {
    if (prevPath.current !== path) { prevPath.current = path; finish(); }
  }, [path, finish]);

  // Rotate the short line every 2.6s
  useEffect(() => {
    if ((phase !== "wait" && phase !== "slow") || still) return;
    const id = window.setInterval(() => {
      setSwap(true);
      window.setTimeout(() => { setLine((i) => (i + 1) % LINES.wait.length); setSwap(false); }, 300);
    }, 2600);
    return () => clearInterval(id);
  }, [phase, still]);

  // Taps: ripple everywhere; internal links start the loading feedback; offline links show the error instead
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el || !(el instanceof Element)) return;
      const hit = el.closest(RIPPLE_ON) as HTMLElement | null;
      if (hit && !matchMedia("(prefers-reduced-motion: reduce)").matches) ripple(hit, e);

      const a = el.closest("a[href]") as HTMLAnchorElement | null;
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (anchors, filters)
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // a file (contact card, PDF), not a page
      const label = pageName(url.pathname, a.getAttribute("aria-label") || a.textContent);
      if (!navigator.onLine) {
        // Don't let the browser show its own offline page: explain and offer Try Again.
        e.preventDefault(); e.stopPropagation();
        target.current = url.pathname + url.search;
        setName(label); setOff({ on: true, back: false });
        setBar({ on: true, w: 100, bad: true }); later(() => setBar({ on: false, w: 0, bad: false }), 900);
        setP(0.55); setPhase("err");
        return;
      }
      start(url.pathname + url.search, label);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [start]);

  // A page failed to render (error.tsx tells us)
  useEffect(() => {
    const onErr = () => { clearAll(); document.documentElement.classList.remove("ld-wait"); setPhase("idle"); setBar({ on: true, w: 100, bad: true }); later(() => setBar({ on: false, w: 0, bad: false }), 900); };
    window.addEventListener("selah:route-error", onErr);
    return () => window.removeEventListener("selah:route-error", onErr);
  }, [clearAll]);

  // Offline banner
  useEffect(() => {
    let t = 0;
    const down = () => { clearTimeout(t); setOff({ on: true, back: false }); };
    const up = () => { setOff({ on: true, back: true }); clearTimeout(t); t = window.setTimeout(() => setOff({ on: false, back: false }), 2500); };
    if (!navigator.onLine) down();
    window.addEventListener("offline", down); window.addEventListener("online", up);
    return () => { window.removeEventListener("offline", down); window.removeEventListener("online", up); clearTimeout(t); };
  }, []);

  const cancel = () => { const back = prevPath.current; reset(); setBar({ on: false, w: 0, bad: false }); router.replace(back); };
  const retry = () => { const to = target.current; reset(); if (!to) return; if (!navigator.onLine) { setOff({ on: true, back: false }); setP(0.55); setPhase("err"); target.current = to; return; } start(to, name); router.push(to); };

  const showScreen = phase === "wait" || phase === "slow" || phase === "err";
  const heading = phase === "err" ? `${name} Didn't Load` : still ? "Loading…" : phase === "slow" ? "Still Loading…" : `Loading ${name}`;
  const text = phase === "err" ? "Nothing was lost. Check your connection, then try again." : (phase === "slow" ? LINES.slow : LINES.wait)[line];

  return (
    <>
      <div className={`ld-top${bar.on ? " on" : ""}${bar.bad ? " bad" : ""}`} style={{ width: `${bar.w}%` }} aria-hidden="true"><i /></div>
      <div className={`ld-off${off.on ? " on" : ""}${off.back ? " back" : ""}`} role="status" aria-live="polite">
        <span className="cr" />
        {off.back ? <div>Back Online<small>Everything&apos;s caught up.</small></div> : <div>You&apos;re Offline<small>We&apos;ll keep trying.</small></div>}
      </div>
      {showScreen && (
        <div className={`ld-screen${leaving ? " leaving" : ""}`} role="status" aria-live="polite">
          <Lion
            p={still && phase !== "err" ? 1 : p}
            width="min(132px, 36vw)"
            className={phase === "err" ? "err" : `${crowned ? "crowned" : ""}${phase === "slow" && !crowned ? " breathe" : ""}`}
          />
          <h2>{heading}</h2>
          {!(still && phase !== "err") && <div className={`line${swap ? " swap" : ""}`}>{text}</div>}
          {phase !== "err" && !still && <div className="pct">{Math.round(p * 100)}%</div>}
          {phase === "slow" && <div className="acts"><button type="button" className="btn" onClick={cancel}>Cancel</button></div>}
          {phase === "err" && (
            <div className="acts">
              <button type="button" className="btn primary" onClick={retry}>Try Again</button>
              <button type="button" className="btn" onClick={() => { reset(); }}>Go Back</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

// Soft gold ripple from where you tapped, clipped to the thing you tapped (without changing its styles).
function ripple(el: HTMLElement, e: MouseEvent) {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const box = document.createElement("span");
  box.className = "ld-rip";
  Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: getComputedStyle(el).borderRadius });
  const dot = document.createElement("i");
  dot.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`;
  dot.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`;
  box.appendChild(dot);
  document.body.appendChild(box);
  window.setTimeout(() => box.remove(), 650);
}
