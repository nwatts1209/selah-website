import QRCode from "qrcode";

// QR code as one SVG path. High error correction lets the middle be cleared for the lion and still scan.
export function qrPath(text: string) {
  const q = QRCode.create(text, { errorCorrectionLevel: "H" });
  const n = q.modules.size, m = 4, size = n + m * 2;
  const hole = Math.ceil(n * 0.24 / 2) + 1, mid = (n - 1) / 2;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (!q.modules.get(x, y)) continue;
    if (Math.abs(x - mid) < hole && Math.abs(y - mid) < hole) continue;
    d += `M${x + m} ${y + m}h1v1h-1z`;
  }
  return { d, size };
}
