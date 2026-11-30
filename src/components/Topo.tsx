// Faint topographic contour lines used behind navy sections (same motif as the portal).
export default function Topo() {
  return (
    <svg className="topo" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-40 120 C 160 40 360 220 600 120 S 1040 40 1240 140" /><path d="M-40 170 C 180 90 380 280 600 170 S 1040 90 1240 190" /><path d="M-40 220 C 200 140 400 330 600 220 S 1040 140 1240 240" />
      <path d="M-40 420 C 140 360 340 540 620 440 S 1020 360 1240 460" /><path d="M-40 470 C 160 410 360 600 620 490 S 1020 410 1240 510" /><path d="M-40 520 C 180 460 380 650 640 540 S 1040 460 1240 560" />
      <path d="M-40 700 C 200 640 420 800 660 700 S 1060 640 1240 720" />
      <ellipse cx="900" cy="330" rx="120" ry="52" /><ellipse cx="900" cy="330" rx="74" ry="30" /><ellipse cx="900" cy="330" rx="34" ry="12" />
      <ellipse cx="230" cy="620" rx="90" ry="38" /><ellipse cx="230" cy="620" rx="48" ry="18" />
    </svg>
  );
}
