"use client";
import { useEffect, useRef } from "react";

// Slow gold "ink smoke" behind the dark parts of the home page (WebGL, drawn at half resolution).
// It only animates while a section marked data-ink is on screen; otherwise it holds its last frame.
const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=R*p*2.02;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y*1.6;float T=t*.045;
 vec2 q=vec2(fbm(p+vec2(0.,T)),fbm(p+vec2(5.2,1.3)-T));
 vec2 w=vec2(fbm(p+3.*q+vec2(1.7,9.2)+T*1.3+(m-.5)*.6),fbm(p+3.*q+vec2(8.3,2.8)-T));
 float f=fbm(p+3.5*w);
 vec3 navy=vec3(.043,.071,.133),slate=vec3(.13,.18,.29),deep=vec3(.36,.25,.09),gold=vec3(.77,.63,.35),champ=vec3(.89,.78,.56);
 vec3 c=mix(navy,slate,smoothstep(.25,.85,f));
 float plume=smoothstep(.45,.95,length(w))*smoothstep(1.25,.1,length(uv-vec2(.72,.45))*1.6);
 c=mix(c,deep,plume*.85);c=mix(c,gold,smoothstep(.55,.95,plume*f*1.7));c+=champ*pow(max(0.,plume*f*1.6-.55),2.)*1.3;
 c*=.78+.22*smoothstep(1.2,.2,length(uv-vec2(.6,.45)));
 gl_FragColor=vec4(c,1.);}`;

export default function InkSmoke() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!cv || !gl) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r"), ut = gl.getUniformLocation(pr, "t"), um = gl.getUniformLocation(pr, "m");
    let mx = 0.7, my = 0.4, tmx = 0.7, tmy = 0.4, raf = 0, last = 0, visible = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, reduce ? 20 : (now - t0) / 1000 + 20); gl.uniform2f(um, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const size = () => { const s = innerWidth < 760 ? 0.4 : 0.5; cv.width = Math.round(innerWidth * s); cv.height = Math.round(innerHeight * s); gl.viewport(0, 0, cv.width, cv.height); frame(performance.now()); };
    const loop = (now: number) => { raf = 0; if (visible > 0 && !document.hidden) { if (now - last > 32) { last = now; frame(now); } raf = requestAnimationFrame(loop); } };
    const start = () => { if (!reduce && !raf) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver((es) => { es.forEach((e) => { visible += e.isIntersecting ? 1 : -1; }); visible = Math.max(0, visible); start(); });
    document.querySelectorAll("[data-ink]").forEach((el) => io.observe(el));
    const move = (e: PointerEvent) => { tmx = e.clientX / innerWidth; tmy = 1 - e.clientY / innerHeight; };
    size();
    addEventListener("resize", size); addEventListener("pointermove", move, { passive: true }); document.addEventListener("visibilitychange", start);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", start); };
  }, []);
  return <canvas ref={ref} className="h-ink" aria-hidden="true" />;
}
