import type { CSSProperties } from "react";

// The Selah lion as four stacked layers: faint outline, rising gold, glint, crown (+ three sparkles for the landing).
// `p` is how full the gold is (0–1). Classes: "crowned" (crown lands), "breathe" (slow glow), "err" (grey, crown slips).
export default function Lion({ p = 0, width = "120px", className = "" }: { p?: number; width?: string; className?: string }) {
  return (
    <div className={`ld-lion ${className}`} style={{ "--p": p, "--w": width } as CSSProperties} aria-hidden="true">
      <i className="l-base" /><i className="l-fill" /><i className="l-crown" />
      <span className="spark" style={{ "--x": "52%", "--y": "2%" } as CSSProperties} />
      <span className="spark" style={{ "--x": "86%", "--y": "6%", "--d": ".12s" } as CSSProperties} />
      <span className="spark" style={{ "--x": "70%", "--y": "-6%", "--d": ".24s" } as CSSProperties} />
    </div>
  );
}
