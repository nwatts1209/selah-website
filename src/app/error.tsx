"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lion from "@/components/lion/Lion";
import { pageName } from "@/components/lion/pageName";

// A page failed to load: the lion goes grey and the crown slips. Nothing on the site is lost.
export default function RouteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const path = usePathname();
  const router = useRouter();
  useEffect(() => { window.dispatchEvent(new Event("selah:route-error")); }, []);
  return (
    <div className="ld-screen" role="alert" style={{ position: "relative", minHeight: "70vh", animation: "none" }}>
      <Lion p={0.55} width="min(132px, 36vw)" className="err" />
      <h2>{pageName(path)} Didn&apos;t Load</h2>
      <div className="line">Nothing was lost. Check your connection, then try again.</div>
      <div className="acts">
        <button type="button" className="btn primary" onClick={() => { router.refresh(); reset(); }}>Try Again</button>
        <button type="button" className="btn" onClick={() => router.back()}>Go Back</button>
      </div>
    </div>
  );
}
