// First-visit intro: gold dust pours in from every edge on silk ribbons, swirls into a large lion, turns to solid gold,
// the crown drops with a shockwave and sparkles, SELAH lands, then the lion breaks back into dust that streams into the
// header logo as the screen opens onto the page. Pure canvas, no libraries. Colors come from the CSS tokens.

export type IntroOptions = {
  root: HTMLElement;            // the overlay (gets classes: "run", "solid", "text", "exit")
  canvas: HTMLCanvasElement;
  masks: { full: string; body: string; crown: string };
  logo?: () => DOMRect | null;  // where the dust flies at the end (the header logo)
  onDone: () => void;
};

type P = { tx: number; ty: number; sx: number; sy: number; x: number; y: number; d: number; dur: number; spin: number; c: string; r: number; crown: boolean; ex: number; ey: number; ed: number };

const T = { pourEnd: 2.5, solid: 2.35, crownFrom: 2.55, crownLand: 3.0, text: 3.05, exit: 4.9, end: 5.9 };
const ease = (k: number) => 1 - Math.pow(1 - k, 3);
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const clamp01 = (k: number) => Math.max(0, Math.min(1, k));
const bounce = (k: number) => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375; return n * (k -= 2.625 / d) * k + 0.984375; };

function load(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

export async function runIntro(o: IntroOptions): Promise<() => void> {
  const css = getComputedStyle(document.documentElement);
  const tok = (n: string, f: string) => css.getPropertyValue(n).trim() || f;
  const C = { pale: tok("--gold-pale", "#F1DDB0"), champ: tok("--champagne", "#E3C88E"), gold: tok("--gold", "#C5A059"), bronze: tok("--bronze", "#A9843F"), deep: tok("--navy-deep", "#0B1222") };
  const palette = [C.pale, C.champ, C.champ, C.gold, C.gold, C.bronze];

  const [full, body, crown] = await Promise.all([load(o.masks.full), load(o.masks.body), load(o.masks.crown)]);
  const ctx = o.canvas.getContext("2d")!;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let W = 0, H = 0, lw = 0, lh = 0, lx = 0, ly = 0, parts: P[] = [], solidBody: HTMLCanvasElement, solidCrown: HTMLCanvasElement, glintCv: HTMLCanvasElement;
  let amb: { x: number; y: number; v: number; r: number; c: string; ph: number }[] = [];
  let t0 = 0, raf = 0, exitAt = T.exit, stopped = false, clearedOnce = false, burst: { a: number; v: number; c: string }[] = [];

  // A gold-filled copy of a mask, sized to the lion box
  const goldCopy = (img: HTMLImageElement) => {
    const c = document.createElement("canvas"); c.width = Math.ceil(lw * dpr); c.height = Math.ceil(lh * dpr);
    const g = c.getContext("2d")!; g.drawImage(img, 0, 0, c.width, c.height); g.globalCompositeOperation = "source-in";
    const gr = g.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, C.pale); gr.addColorStop(0.35, C.champ); gr.addColorStop(0.75, C.gold); gr.addColorStop(1, C.bronze);
    g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); return c;
  };

  function layout() {
    W = window.innerWidth; H = window.innerHeight;
    o.canvas.width = W * dpr; o.canvas.height = H * dpr; o.canvas.style.width = W + "px"; o.canvas.style.height = H + "px";
    lh = Math.min(H * 0.5, W * 0.76 * (532 / 512)); lw = lh * (512 / 532);
    lx = W / 2 - lw / 2; ly = H * 0.39 - lh / 2;
    o.root.style.setProperty("--lion-bottom", `${ly + lh}px`);
    o.root.style.setProperty("--lion-top", `${ly}px`); o.root.style.setProperty("--lion-h", `${lh}px`);
    solidBody = goldCopy(body); solidCrown = goldCopy(crown);
    glintCv = document.createElement("canvas"); glintCv.width = solidBody.width; glintCv.height = solidBody.height;
    // Ambient dust drifting on the current from the first frame, so the screen is alive at once
    amb = Array.from({ length: W < 700 ? 160 : 360 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 0.4 + Math.random() * 1.2, r: 0.4 + Math.random() * 1.1, c: palette[(Math.random() * palette.length) | 0], ph: Math.random() * 6.28 }));
    // Sample the logo into dust targets
    const s = document.createElement("canvas"); s.width = Math.round(lw); s.height = Math.round(lh);
    const g = s.getContext("2d")!; g.drawImage(full, 0, 0, s.width, s.height);
    const px = g.getImageData(0, 0, s.width, s.height).data;
    const max = W < 700 ? 1500 : 3200;
    const step = Math.max(1.6, Math.sqrt((s.width * s.height * 0.42) / max));
    const pts: [number, number][] = [];
    for (let y = 0; y < s.height; y += step) for (let x = 0; x < s.width; x += step) {
      const jx = x + (Math.random() - 0.5) * step, jy = y + (Math.random() - 0.5) * step;
      const i = (Math.round(Math.min(s.height - 1, Math.max(0, jy))) * s.width + Math.round(Math.min(s.width - 1, Math.max(0, jx)))) * 4 + 3;
      if (px[i] > 120) pts.push([jx, jy]);
    }
    const R = Math.hypot(W, H) * 0.62, cx = W / 2, cy = ly + lh / 2, crownLine = lh * (121 / 532);
    parts = pts.map(([x, y]) => {
      const isCrown = y < crownLine;
      const a = Math.random() * Math.PI * 2, rr = R * (0.85 + Math.random() * 0.5);
      const tx = lx + x, ty = ly + y;
      return {
        tx, ty, sx: isCrown ? tx + (Math.random() - 0.5) * lw * 0.3 : cx + Math.cos(a) * rr, sy: isCrown ? ty - lh * (0.55 + Math.random() * 0.4) : cy + Math.sin(a) * rr,
        x: 0, y: 0, d: isCrown ? 0 : Math.random() * 0.7 + (1 - y / lh) * 0.35, dur: 1.25 + Math.random() * 0.55, spin: (Math.random() < 0.82 ? 1 : -1) * (2.4 + Math.random() * 1.8),
        c: palette[(Math.random() * palette.length) | 0], r: (0.55 + Math.random() * 1.05) * (W < 700 ? 0.9 : 1), crown: isCrown,
        ex: 0, ey: 0, ed: Math.random() * 0.35,
      };
    });
    burst = Array.from({ length: 14 }, (_, k) => ({ a: (k / 14) * Math.PI * 2 + Math.random() * 0.3, v: 0.7 + Math.random() * 0.6, c: k % 2 ? C.pale : C.champ }));
  }

  // Silk ribbons: a few soft gold curves that sweep across early on
  function ribbons(t: number, alpha: number) {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    for (let k = 0; k < 4; k++) {
      const ph = t * (0.9 + k * 0.17) + k * 1.7, yb = H * (0.22 + k * 0.17), amp = H * (0.09 + k * 0.025);
      const sweep = clamp01((t - k * 0.12) / 1.3);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = i / 60; if (u > sweep) break;
        const x = -W * 0.1 + u * W * 1.2;
        const y = yb + Math.sin(u * 5.2 + ph) * amp + Math.sin(u * 2.1 - ph * 0.7) * amp * 0.6;
        i ? ctx.lineTo(x * dpr, y * dpr) : ctx.moveTo(x * dpr, y * dpr);
      }
      const gr = ctx.createLinearGradient(0, 0, W * dpr, 0);
      gr.addColorStop(0, "rgba(197,160,89,0)"); gr.addColorStop(0.5, C.champ); gr.addColorStop(1, "rgba(197,160,89,0)");
      ctx.strokeStyle = gr; ctx.globalAlpha = alpha * (0.22 + k * 0.05); ctx.lineWidth = (1 + k * 0.6) * dpr; ctx.stroke();
    }
    ctx.restore();
  }

  function frame(now: number) {
    if (stopped) return;
    const t = (now - t0) / 1000;
    // Trails: fade the last frame instead of clearing it, so the dust leaves streaks
    ctx.globalCompositeOperation = "source-over";
    const exitK = clamp01((t - exitAt) / (T.end - T.exit));
    if (t > exitAt) {
      // Let the page show through, but keep short streaks behind the dust
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "#000"; ctx.globalAlpha = 0.3; ctx.fillRect(0, 0, W * dpr, H * dpr);
      if (!clearedOnce) { ctx.globalAlpha = 1; ctx.fillRect(0, 0, W * dpr, H * dpr); clearedOnce = true; }
    } else { ctx.fillStyle = C.deep; ctx.globalAlpha = t < 0.05 ? 1 : 0.24; ctx.fillRect(0, 0, W * dpr, H * dpr); }
    ctx.globalAlpha = 1;
    // Ambient current
    if (t < exitAt + 0.4) {
      ctx.globalCompositeOperation = "lighter";
      const af = Math.min(1, t * 3) * (t > exitAt ? 1 - (t - exitAt) / 0.4 : 1);
      for (const m of amb) {
        m.x += m.v * 1.6; m.y += Math.sin(m.x * 0.006 + m.ph + t) * m.v * 0.9;
        if (m.x > W + 10) { m.x = -10; m.y = Math.random() * H; }
        ctx.globalAlpha = af * 0.55; ctx.fillStyle = m.c; ctx.beginPath(); ctx.arc(m.x * dpr, m.y * dpr, m.r * dpr, 0, 6.283); ctx.fill();
      }
    }

    ribbons(t, t < T.pourEnd ? Math.min(1, t * 2) * (1 - clamp01((t - 1.8) / 0.7)) : 0);

    const solidK = clamp01((t - T.solid) / 0.45);
    const crownK = clamp01((t - T.crownFrom) / (T.crownLand - T.crownFrom));
    const logo = o.logo?.();

    // Dust
    ctx.globalCompositeOperation = "lighter";
    for (const q of parts) {
      let a = 1;
      if (t < exitAt) {
        if (q.crown) {
          const k = bounce(crownK);
          q.x = q.tx + (q.sx - q.tx) * (1 - k) * 0.15; q.y = q.sy + (q.ty - q.sy) * k;
          a = crownK > 0 ? Math.min(1, crownK * 3) * (1 - clamp01((t - T.crownLand - 0.05) / 0.35)) : 0;
        } else {
          const k = ease(clamp01((t - q.d) / q.dur));
          const ang = q.spin * (1 - k) * (1 - k), dx = q.sx - q.tx, dy = q.sy - q.ty, f = 1 - k;
          q.x = q.tx + (dx * Math.cos(ang) - dy * Math.sin(ang)) * f;
          q.y = q.ty + (dx * Math.sin(ang) + dy * Math.cos(ang)) * f;
          a = (t > q.d ? 1 : 0) * (1 - solidK * 0.85);
        }
        q.ex = q.x; q.ey = q.y;
      } else {
        // Exit: the lion breaks into dust that streams into the header logo
        const k = easeInOut(clamp01((t - exitAt - q.ed) / 0.85));
        const gx = logo ? logo.left + logo.width / 2 : W * 0.08, gy = logo ? logo.top + logo.height / 2 : 36;
        const mx = (q.ex + gx) / 2 + (q.ey - H / 2) * 0.35, my = (q.ey + gy) / 2 - H * 0.12;
        q.x = (1 - k) * (1 - k) * q.ex + 2 * (1 - k) * k * mx + k * k * gx;
        q.y = (1 - k) * (1 - k) * q.ey + 2 * (1 - k) * k * my + k * k * gy;
        a = (1 - k * k) * (t > exitAt + q.ed ? 1 : 0.9);
      }
      if (a <= 0.01) continue;
      ctx.globalAlpha = a; ctx.fillStyle = q.c;
      ctx.beginPath(); ctx.arc(q.x * dpr, q.y * dpr, q.r * (t > exitAt ? 1.5 : 1) * dpr, 0, 6.283); ctx.fill();
    }

    // Solid gold lion, a glint, then the crown with a shockwave and sparkles
    if (solidK > 0 && t < exitAt + 0.2) {
      ctx.globalCompositeOperation = "source-over";
      const fade = t > exitAt ? 1 - clamp01((t - exitAt) / 0.2) : 1;
      ctx.globalAlpha = solidK * fade; ctx.drawImage(solidBody, lx * dpr, ly * dpr);
      const gk = clamp01((t - T.solid - 0.2) / 0.7);
      if (gk > 0 && gk < 1) {
        // A white band, cut to the lion's shape, sweeps across
        const g = glintCv.getContext("2d")!; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, glintCv.width, glintCv.height);
        g.drawImage(solidBody, 0, 0); g.globalCompositeOperation = "source-in";
        const gx = (-lw * 0.5 + gk * lw * 2) * dpr; const gr = g.createLinearGradient(gx - 50 * dpr, 0, gx + 50 * dpr, 0);
        gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,.95)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr; g.fillRect(0, 0, glintCv.width, glintCv.height);
        ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.8 * fade; ctx.drawImage(glintCv, lx * dpr, ly * dpr); ctx.restore();
      }
      if (t >= T.crownLand) {
        const ck = clamp01((t - T.crownLand) / 0.25);
        ctx.globalAlpha = ck * fade; ctx.drawImage(solidCrown, lx * dpr, (ly - (1 - ck) * lh * 0.04) * dpr);
      }
    }
    if (t >= T.crownLand && t < T.crownLand + 1.2) {
      const k = (t - T.crownLand) / 1.2, cx = lx + lw * 0.72, cy = ly + lh * 0.12;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (const [delay, scale] of [[0, 1], [0.12, 0.7]] as const) {
        const kk = clamp01((k - delay) / (1 - delay)); if (kk <= 0) continue;
        ctx.globalAlpha = (1 - kk) * 0.7; ctx.strokeStyle = C.champ; ctx.lineWidth = (2.5 - kk * 2) * dpr;
        ctx.beginPath(); ctx.arc(W / 2 * dpr, (ly + lh / 2) * dpr, ease(kk) * Math.max(W, H) * 0.6 * scale * dpr, 0, 6.283); ctx.stroke();
      }
      for (const b of burst) {
        const d = ease(k) * lw * 0.55 * b.v, s = (1 - k) * 7 * dpr;
        const x = (cx + Math.cos(b.a) * d) * dpr, y = (cy + Math.sin(b.a) * d) * dpr;
        ctx.globalAlpha = 1 - k; ctx.fillStyle = b.c; ctx.beginPath();
        ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.22, y - s * 0.22); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.22, y + s * 0.22);
        ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.22, y + s * 0.22); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.22, y - s * 0.22); ctx.fill();
      }
      ctx.restore();
    }

    if (t >= T.text && !o.root.classList.contains("text")) o.root.classList.add("text");
    if (t >= exitAt && !o.root.classList.contains("exit")) o.root.classList.add("exit");
    if (t >= exitAt + (T.end - T.exit) || exitK >= 1) { stop(); o.onDone(); return; }
    raf = requestAnimationFrame(frame);
  }

  function stop() { stopped = true; cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); }
  const onResize = () => { if (!stopped) layout(); };
  const skip = () => {
    const t = (performance.now() - t0) / 1000;
    if (t >= exitAt) return;
    // Jump to the end: make sure the dust starts from the lion, not mid-swirl
    for (const q of parts) { q.ex = q.tx; q.ey = q.ty; }
    exitAt = t;
  };

  layout();
  window.addEventListener("resize", onResize);
  o.root.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });
  o.root.classList.add("run");
  t0 = performance.now();
  raf = requestAnimationFrame(frame);
  return () => { stop(); o.root.removeEventListener("click", skip); window.removeEventListener("keydown", skip); };
}
