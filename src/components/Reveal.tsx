"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Fades sections in as they scroll into view. Anything already on screen (or scrolled past) shows at once,
// and without JavaScript nothing is ever hidden.
export default function Reveal() {
  const path = usePathname();
  useLayoutEffect(() => {
    const check = () => {
      const limit = innerHeight * 0.92;
      document.querySelectorAll(".rv:not(.in)").forEach((el) => { if (el.getBoundingClientRect().top < limit) el.classList.add("in"); });
    };
    check();
    document.documentElement.classList.add("rv-on");
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [path]);
  return null;
}
