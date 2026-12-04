"use client";
import Link from "next/link";
import { useState } from "react";

// "Sound familiar?" Visitors tap the problems that sound like them; a tally offers the free consultation.
export default function PainCheck({ pains }: { pains: string[] }) {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const msg = n === 0 ? "Tap the ones that sound like you." : n < 2 ? "One leak is worth a look." : "That's exactly what we look at.";
  return (
    <div>
      <div className="h-sym">
        {pains.map((p) => {
          const pressed = on.includes(p);
          return (
            <button key={p} type="button" aria-pressed={pressed} onClick={() => setOn((a) => (pressed ? a.filter((x) => x !== p) : [...a, p]))}>
              <i aria-hidden="true">✓</i><span>{p}</span>
            </button>
          );
        })}
      </div>
      <div className="h-tally" aria-live="polite">
        <b>{n} of {pains.length}</b><span>{msg}</span>
        <Link href="/book" className="btn primary">Talk It Through, Free</Link>
      </div>
    </div>
  );
}
