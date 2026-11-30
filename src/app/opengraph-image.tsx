import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Selah Consulting: Chattanooga business consulting. Turn insight into action.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const lion = await readFile(path.join(process.cwd(), "public/brand/lion-champagne.png"));
  const src = `data:image/png;base64,${lion.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "linear-gradient(135deg, #0B1222 0%, #111A2E 60%, #19243C 100%)", padding: "70px 80px", color: "#F1EEE6", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#E3C88E", textTransform: "uppercase", marginBottom: 24 }}>Selah Consulting · Chattanooga, TN</div>
          <div style={{ fontSize: 68, lineHeight: 1.1, fontWeight: 700, marginBottom: 28 }}>Find the profit hiding in your operations.</div>
          <div style={{ fontSize: 30, color: "#B4BAC6" }}>Cost reduction · Operational efficiency · Bill audits</div>
        </div>
        <img src={src} width={320} height={333} alt="" style={{ marginLeft: 40 }} />
      </div>
    ),
    size,
  );
}
