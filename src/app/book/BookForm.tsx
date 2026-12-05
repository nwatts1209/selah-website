"use client";
import { useActionState, useEffect, useState } from "react";
import { submitInquiry, type BookState } from "./actions";
import { interestOptions, sizeOptions } from "@/lib/site";
import { Check } from "@/components/Icons";

// If the request can't reach the server at all (offline, dropped connection), say so instead of crashing the page.
const send = async (prev: BookState, form: FormData): Promise<BookState> => {
  try { return await submitInquiry(prev, form); }
  catch { return { ok: false, error: "We couldn't send your request. Check your connection, then try again." }; }
};

export default function BookForm({ bookingUrl }: { bookingUrl?: string }) {
  const [state, action, pending] = useActionState<BookState, FormData>(send, { ok: false });
  // After a successful send the button shows a crown stamp and "Sent" for a moment, then the thank-you appears.
  const [thanks, setThanks] = useState(false);
  useEffect(() => {
    if (!state.ok) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setThanks(true), reduce ? 0 : 1200);
    return () => clearTimeout(t);
  }, [state]);
  const btn = pending ? "saving" : state.ok ? "done" : state.error ? "fail" : "";
  // Topics picked on the homepage arrive as ?interest=A,B and start ticked.
  useEffect(() => {
    const picked = new URLSearchParams(window.location.search).get("interest")?.split(",") ?? [];
    document.querySelectorAll<HTMLInputElement>('input[name="interests"]').forEach((el) => { if (picked.includes(el.value)) el.checked = true; });
  }, []);

  if (state.ok && thanks) {
    return (
      <div className="form success" role="status">
        <div className="icon-badge"><Check /></div>
        <h2>Thank you{state.firstName ? `, ${state.firstName}` : ""}!</h2>
        <p className="lead" style={{ margin: "0 auto 24px" }}>We&apos;ve received your request and will reach out within one business day to confirm a time for your free consultation.</p>
        {bookingUrl && (
          <a className="btn primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Pick a Time Now</a>
        )}
      </div>
    );
  }

  return (
    <form className="form" action={action} noValidate={false}>
      <h2 style={{ fontSize: 28 }}>Request Your Free Consultation</h2>
      <p style={{ color: "var(--muted)", marginBottom: 26 }}>Takes about two minutes. Only name and email are required.</p>
      {state.error && <div className="alert err" role="alert">{state.error}</div>}
      <div className="fields">
        <div className="field"><label htmlFor="name">Full Name</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="phone">Phone <span className="opt">(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="company">Company <span className="opt">(optional)</span></label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field"><label htmlFor="job_title">Your Role <span className="opt">(optional)</span></label><input id="job_title" name="job_title" placeholder="e.g. Owner, COO" autoComplete="organization-title" /></div>
        <div className="field">
          <label htmlFor="company_size">Number of Employees <span className="opt">(optional)</span></label>
          <select id="company_size" name="company_size" defaultValue="">
            <option value="">Select…</option>
            {sizeOptions.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </div>
        <fieldset className="field full">
          <legend>What Would You Like Help With? <span className="opt">(pick any)</span></legend>
          <div className="chips">
            {interestOptions.map((o) => (
              <label className="chip" key={o}><input type="checkbox" name="interests" value={o} /><span>{o}</span></label>
            ))}
          </div>
        </fieldset>
        <div className="field full"><label htmlFor="challenge">What&apos;s Your Biggest Challenge Right Now? <span className="opt">(optional)</span></label><textarea id="challenge" name="challenge" placeholder="A few sentences is plenty." /></div>
        <div className="field"><label htmlFor="preferred_times">Best Days / Times for a Call <span className="opt">(optional)</span></label><input id="preferred_times" name="preferred_times" placeholder="e.g. Tue or Thu mornings" /></div>
        <div className="field"><label htmlFor="how_heard">How Did You Hear About Us? <span className="opt">(optional)</span></label><input id="how_heard" name="how_heard" /></div>
        <div className="hp" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      </div>
      <div className="form-foot">
        <button className={`btn primary ld-btn${btn ? ` ${btn}` : " shimmer"}`} type="submit" disabled={pending || state.ok} aria-live="polite">
          {btn && <span className="mini" aria-hidden="true" />}
          <span>{pending ? "Sending…" : state.ok ? "Sent" : state.error ? "Didn't Send · Try Again" : "Request My Free Consultation"}</span>
        </button>
        <small>We never share your information.</small>
      </div>
    </form>
  );
}
