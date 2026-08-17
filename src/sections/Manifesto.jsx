import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCounter } from "../hooks.js";

const LINES = ["We treat teeth the way an atelier", "treats fabric — precisely, patiently,", "with an eye for how light falls."];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.13 } }),
};

function StatBlock({ target, unit, label }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const value = useCounter(target, visible);
  return (
    <div ref={ref}>
      <div className="serif" style={{ fontSize: 44, color: "var(--emerald)" }}>
        {value}
        {unit}
      </div>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 6 }}>{label}</div>
    </div>
  );
}

export default function Manifesto() {
  return (
    <section id="philosophy" className="bg-porcelain" style={{ padding: "140px 0 110px" }} aria-labelledby="philosophy-heading">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="mono text-emerald"
          style={{ fontSize: 12, marginBottom: 22 }}
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}
        >
          01 — PHILOSOPHY
        </motion.div>

        <h2 id="philosophy-heading" className="serif" style={{ fontSize: "clamp(30px, 5vw, 56px)", lineHeight: 1.18, color: "var(--ink)" }}>
          {LINES.map((line, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}
              style={{ display: "block" }}
            >
              {line}
            </motion.span>
          ))}
        </h2>

        <motion.p
          custom={3.2}
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}
          className="text-soft"
          style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 560, marginTop: 34 }}
        >
          Every restoration at Mint is planned digitally before a single instrument touches enamel. The result is
          dentistry that disappears into the smile it was designed for.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 40, marginTop: 76, borderTop: "1px solid var(--line)", paddingTop: 40 }}>
          <StatBlock target="12400" unit="+" label="SMILES DESIGNED" />
          <StatBlock target="4.9" unit="" label="AVERAGE PATIENT RATING" />
          <StatBlock target="14" unit="" label="YEARS ON HARLEY STREET" />
        </div>
      </div>
    </section>
  );
}
