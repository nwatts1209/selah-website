import Link from "next/link";
import Topo from "@/components/Topo";

export default function NotFound() {
  return (
    <section className="dark page-hero" style={{ minHeight: "60vh" }}>
      <Topo />
      <div className="wrap center">
        <span className="eyebrow">404</span>
        <h1 style={{ margin: "0 auto 16px" }}>This page took a pause.</h1>
        <p className="lead">We couldn&apos;t find what you were looking for.</p>
        <div className="btn-row" style={{ justifyContent: "center", marginTop: 24 }}>
          <Link href="/" className="btn primary">Back to Home</Link>
          <Link href="/book" className="btn ghost-dark">Book a Consultation</Link>
        </div>
      </div>
    </section>
  );
}
