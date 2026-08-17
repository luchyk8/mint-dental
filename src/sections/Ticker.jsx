const ITEMS = ["HARLEY STREET, LONDON", "GDC REGISTERED CLINICIANS", "EST. 2011", "DIGITAL SMILE DESIGN", "5-STAR PATIENT CARE"];

export default function Ticker() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-emerald overflow-hidden" style={{ padding: "16px 0" }} aria-hidden="true">
      <div className="marquee-track flex" style={{ width: "max-content" }}>
        {loop.map((t, i) => (
          <span key={i} className="mono" style={{ color: "var(--champagne-2)", fontSize: 12, padding: "0 28px", whiteSpace: "nowrap" }}>
            {t} <span style={{ opacity: 0.5, marginLeft: 28 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
