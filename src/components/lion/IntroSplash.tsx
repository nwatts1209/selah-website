"use client";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import { runIntro } from "./introEngine";

// First visit to the site only (any page). A tiny inline script decides before paint whether to show it (never with
// reduced motion); CSS removes it on its own after 9 seconds, so it can never get stuck. Tap or press any key to skip.
// Same "seen" key as the earlier intro, so people who already saw that one aren't shown this one.
const KEY = "selah-intro-seen";
// Never on the digital card page: people scanning a QR code should see the card straight away.
export const introScript = `try{if(!/^\\/card/.test(location.pathname)&&!localStorage.getItem("${KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-on")}catch(e){}`;

// Each letter of SELAH flies in from its own direction
const FLY = [[-220, -140, -28], [-90, 180, 22], [0, -230, -12], [120, 200, 30], [240, -120, 18]];

export default function IntroSplash({ tagline }: { tagline: string }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on") || !root.current || !canvas.current) return;
    try { localStorage.setItem(KEY, "1"); } catch {}
    let stop: (() => void) | undefined, done = false;
    const end = () => {
      if (done) return; done = true;
      html.classList.remove("intro-on"); html.classList.add("intro-reveal");
      window.setTimeout(() => html.classList.remove("intro-reveal"), 1000);
    };
    runIntro({
      root: root.current, canvas: canvas.current,
      masks: { full: "/brand/lion-mask.png", body: "/brand/lion-body.png", crown: "/brand/lion-crown.png" },
      logo: () => document.querySelector(".hdr .brandmark")?.getBoundingClientRect() ?? null,
      onDone: end,
    }).then((s) => { stop = s; }).catch(end);
    return () => { stop?.(); end(); };
  }, []);

  return (
    <div className="ld-intro" ref={root} aria-hidden="true">
      <div className="veil" />
      <canvas ref={canvas} />
      <div className="txt">
        <div className="word">
          {[..."SELAH"].map((c, i) => (
            <span key={i} style={{ "--dx": `${FLY[i][0]}px`, "--dy": `${FLY[i][1]}px`, "--r": `${FLY[i][2]}deg`, "--dl": `${i * 0.07}s` } as CSSProperties}>{c}</span>
          ))}
        </div>
        <div className="rule" />
        <div className="subw">CONSULTING</div>
        <div className="tag">{tagline.split(" ").map((w, i) => (<span key={i} style={{ "--dl": `${1.1 + i * 0.09}s` } as CSSProperties}>{w}&nbsp;</span>))}</div>
      </div>
      <div className="ld-skip">Tap To Skip</div>
    </div>
  );
}
