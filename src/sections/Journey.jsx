import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { JOURNEY } from "../data.js";

export default function Journey() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="bg-emerald" style={{ padding: "130px 0" }} aria-labelledby="journey-heading">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mono" style={{ fontSize: 12, marginBottom: 18, color: "var(--champagne-2)" }}>06 — THE JOURNEY</div>
        <h2 id="journey-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", color: "#fff", marginBottom: 70 }}>
          Five steps, never rushed
        </h2>

        <div ref={ref} style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 15, top: 8, bottom: 8, width: 2, background: "rgba(255,255,255,0.18)" }}>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={visible ? { scaleY: 1 } : {}}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: "100%", height: "100%", background: "var(--champagne)", transformOrigin: "top" }}
            />
          </div>

          {JOURNEY.map((step, i) => (
            <div key={step.n} style={{ display: "flex", gap: 28, marginBottom: i === JOURNEY.length - 1 ? 0 : 46, position: "relative" }}>
              <motion.div
                initial={{ background: "rgba(255,255,255,0.18)" }}
                animate={visible ? { background: "var(--champagne)" } : {}}
                transition={{ duration: 0.5, delay: i * 0.16 + 0.3 }}
                style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <span className="mono" style={{ fontSize: 10, color: "var(--emerald)" }}>{step.n}</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.13 }}
              >
                <h3 className="serif" style={{ color: "#fff", fontSize: 24 }}>{step.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 14.5, marginTop: 6, maxWidth: 440 }}>{step.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
