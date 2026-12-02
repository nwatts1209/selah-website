"use client";
import Link from "next/link";
import { useState } from "react";
import { interestOptions } from "@/lib/site";
import { Calendar } from "@/components/Icons";

// Final call to action: pick what's on your mind, then go to the booking form with those already ticked.
export default function TopicChips({ button }: { button: string }) {
  const [on, setOn] = useState<string[]>([]);
  const href = on.length ? `/book?interest=${on.map(encodeURIComponent).join(",")}` : "/book";
  return (
    <>
      <div className="h-chips center-chips" aria-label="What's On Your Mind?">
        {interestOptions.map((x) => (
          <button key={x} type="button" aria-pressed={on.includes(x)} className={on.includes(x) ? "on" : ""} onClick={() => setOn((a) => (a.includes(x) ? a.filter((y) => y !== x) : [...a, x]))}>{x}</button>
        ))}
      </div>
      <Link href={href} className="btn primary"><Calendar /> {button}</Link>
    </>
  );
}
