// A faint, blurred outline of a page, shown by loading.tsx while the next page is on its way.
// The lion itself is drawn on top by NavFeedback (only if the wait passes 0.7 seconds).
export default function LoadingGhost() {
  return (
    <div className="ld-ghost" aria-hidden="true">
      <div className="gh-hero"><div className="wrap">
        <div className="sk" style={{ height: 12, width: 160, marginBottom: 18 }} />
        <div className="sk" style={{ height: 40, width: "min(560px, 80%)", marginBottom: 12 }} />
        <div className="sk" style={{ height: 40, width: "min(420px, 60%)", marginBottom: 24 }} />
        <div className="sk" style={{ height: 16, width: "min(640px, 90%)" }} />
      </div></div>
      <div className="gh-body"><div className="wrap">
        <div className="sk" style={{ height: 28, width: "min(380px, 70%)" }} />
        <div className="gh-cards">{[0, 1, 2].map((k) => (<div key={k} className="sk" style={{ height: 180 }} />))}</div>
      </div></div>
    </div>
  );
}
