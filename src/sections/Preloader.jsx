import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1700);
      setPct(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 260);
        setTimeout(() => {
          document.body.style.overflow = "";
          onDone();
        }, 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "fixed", inset: 0, zIndex: 100, background: "var(--porcelain)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          }}
        >
          <svg width="150" height="46" viewBox="0 0 150 46" aria-hidden="true" style={{ marginBottom: 18 }}>
            <path
              d="M4 40 C 30 6, 50 6, 75 24 S 120 42, 146 8"
              fill="none" stroke="var(--champagne)" strokeWidth="1.5" strokeLinecap="round"
              strokeDasharray="220" strokeDashoffset={220 - (220 * pct) / 100}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
          </svg>
          <div className="serif" style={{ fontSize: 40, letterSpacing: "0.02em", color: "var(--emerald)" }}>MINT</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 14 }}>
            {pct.toString().padStart(3, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
