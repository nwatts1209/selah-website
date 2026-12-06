"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { Calendar, Chat, Check, Chevron, ContactAdd, Globe, Lock, Mail, Phone, Pin, QrIcon } from "@/components/Icons";
import { submitCardContact, type CardState } from "./actions";

export type CardData = {
  name: string; first: string; title: string; business: string; tagline: string; note: string;
  email: string; phone: string; tel: string; site: string; host: string; portal: string; book: string; place: string; cardHost: string;
};

function Qr({ qr, label }: { qr: { d: string; size: number }; label: string }) {
  return (
    <div className="vc-qr">
      <svg viewBox={`0 0 ${qr.size} ${qr.size}`} shapeRendering="crispEdges" role="img" aria-label={label}><path d={qr.d} /></svg>
      <i aria-hidden="true" />
    </div>
  );
}

export default function CardView({ d, qr }: { d: CardData; qr: { d: string; size: number } }) {
  const [state, send, sending] = useActionState<CardState, FormData>(submitCardContact, { ok: false });
  const [qrOpen, setQrOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [toast, setToast] = useState("");
  const share = useRef<HTMLElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!qrOpen) return;
    close.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setQrOpen(false); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [qrOpen]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 4500); return () => clearTimeout(t); }, [toast]);

  // After saving, invite them to send their details back
  function saved() {
    if (state.ok) return;
    setTimeout(() => {
      share.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setNudge(true); setTimeout(() => setNudge(false), 2600);
      setToast(`Saved? Now share yours with ${d.first} below.`);
    }, 900);
  }

  const v = state.values ?? {};
  const qrLabel = `QR code for ${d.cardHost}`;
  return (
    <div className="vc-page">
      <div className="vc-stage">
        <article className="vc-card" aria-label={`${d.name}, ${d.business}`}>
          <div className="vc-top">
            <div className="vc-seal"><i /></div>
            <h1>{d.name}</h1>
            <div className="vc-role">{d.title && <>{d.title} · </>}<b>{d.business}</b></div>
            <div className="vc-tag">{d.tagline}</div>
          </div>
          <div className="vc-body">
            <a className="vc-save" href="/contact.vcf" onClick={saved}><ContactAdd />Save Contact</a>
            <div className="vc-save-note">Adds {d.first} to your phone&apos;s contacts</div>
            <div className="vc-acts">
              {d.tel && <a className="vc-act" href={`tel:${d.tel}`}><span><Phone /></span>Call</a>}
              {d.tel && <a className="vc-act" href={`sms:${d.tel}`}><span><Chat /></span>Text</a>}
              <a className="vc-act" href={`mailto:${d.email}`}><span><Mail /></span>Email</a>
              <a className="vc-act" href={d.book}><span><Calendar /></span>Book</a>
            </div>
            <div className="vc-rows">
              {d.phone && <a className="vc-row" href={`tel:${d.tel}`}><Phone /><span className="t"><small>Phone</small><b>{d.phone}</b></span></a>}
              <a className="vc-row" href={`mailto:${d.email}`}><Mail /><span className="t"><small>Email</small><b>{d.email}</b></span></a>
              <a className="vc-row" href={d.site}><Globe /><span className="t"><small>Website</small><b>{d.host}</b></span><Chevron className="go" /></a>
              <a className="vc-row" href={d.portal}><Lock /><span className="t"><small>Clients</small><b>Client Portal Login</b></span><Chevron className="go" /></a>
              <div className="vc-row"><Pin /><span className="t"><small>Based In</small><b>{d.place}</b></span></div>
            </div>
            {d.note && <p className="vc-about">{d.note}</p>}
            <button className="vc-qr-btn" type="button" onClick={() => setQrOpen(true)}><QrIcon />Show My QR Code</button>
          </div>

          <section ref={share} className={`vc-share${nudge ? " nudge" : ""}`} id="share" aria-labelledby="vc-sh">
            {state.ok ? (
              <div className="vc-done" role="status">
                <div className="ck"><Check /></div>
                <h2>Thanks{state.firstName ? `, ${state.firstName}` : ""}!</h2>
                <p>{d.first} has your details and will be in touch soon.</p>
              </div>
            ) : (
              <>
                <h2 id="vc-sh">Share Your Info With {d.first}</h2>
                <p>Swap details in one tap. {d.first} gets your info and will follow up. No spam, ever.</p>
                <form className="vc-f" action={send}>
                  <label className="full">Name<input name="name" defaultValue={v.name} autoComplete="name" required maxLength={200} /></label>
                  <label>Phone<input name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" maxLength={50} /></label>
                  <label>Email<input name="email" defaultValue={v.email} type="email" autoComplete="email" maxLength={320} /></label>
                  <label className="full">Company<input name="company" defaultValue={v.company} autoComplete="organization" maxLength={200} /></label>
                  <label className="full"><span>Where Did We Meet? <span className="opt">(Optional)</span></span><textarea name="met" defaultValue={v.met} maxLength={2000} /></label>
                  <input className="vc-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  {state.error && <p className="err" role="alert">{state.error}</p>}
                  <button className="vc-send" type="submit" disabled={sending}>{sending ? "Sending…" : "Send My Info"}</button>
                </form>
              </>
            )}
          </section>
          <div className="vc-foot">{d.business} · {d.host}</div>
        </article>

        <aside className="vc-side">
          <h3>Scan To Open On Your Phone</h3>
          <p>Point your camera at the code to save {d.first}&apos;s contact.</p>
          <Qr qr={qr} label={qrLabel} />
          <div className="vc-qr-url">{d.cardHost}</div>
        </aside>
      </div>

      {qrOpen && (
        <div className="vc-modal" role="dialog" aria-modal="true" aria-labelledby="vc-mt" onClick={(e) => { if (e.target === e.currentTarget) setQrOpen(false); }}>
          <div className="box">
            <h3 id="vc-mt">Scan To Save {d.first}</h3>
            <p>Hold this up for someone to scan with their camera.</p>
            <Qr qr={qr} label={qrLabel} />
            <div className="vc-qr-url">{d.cardHost}</div>
            <button ref={close} className="x" type="button" onClick={() => setQrOpen(false)}>Close</button>
          </div>
        </div>
      )}
      {toast && <div className="vc-toast" role="status">{toast}</div>}
    </div>
  );
}
