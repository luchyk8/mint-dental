import { motion } from "framer-motion";
import { DOCTOR_IMAGE } from "../data.js";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 } }),
};

export default function DoctorSpotlight() {
  return (
    <section className="bg-pearl" style={{ padding: "120px 0" }} aria-labelledby="doctor-heading">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center" style={{ gap: 60 }}>
        <motion.div
          initial={{ clipPath: "inset(0% 0% 42% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", borderRadius: 4 }}
        >
          <motion.img
            src={DOCTOR_IMAGE}
            alt="Dr. Amara Whitfield, lead clinician, at work in the Mint Dental treatment room"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>

        <div>
          <motion.div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 20 }}
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}>
            02 — LEAD CLINICIAN
          </motion.div>
          <motion.h2 id="doctor-heading" className="serif" style={{ fontSize: "clamp(30px, 4vw, 46px)", color: "var(--ink)" }}
            custom={1} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}>
            Dr. Amara Whitfield
          </motion.h2>
          <motion.p className="mono text-soft" style={{ fontSize: 12, marginTop: 10 }}
            custom={2} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}>
            BDS · MSc Aesthetic Dentistry · Founder
          </motion.p>
          <motion.p className="serif" style={{ fontStyle: "italic", fontSize: 24, color: "var(--emerald)", marginTop: 30, lineHeight: 1.5 }}
            custom={3} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}>
            "A smile isn't finished when the treatment ends — it's finished when you forget it was ever treated."
          </motion.p>
          <motion.p className="text-soft" style={{ fontSize: 16, lineHeight: 1.75, marginTop: 26, maxWidth: 460 }}
            custom={4} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} variants={fadeUp}>
            Amara trained in restorative and aesthetic dentistry across London and Milan before founding Mint in 2011.
            Her practice rests on one belief: technical precision and natural beauty are never in conflict.
          </motion.p>
          <motion.svg
            width="120" height="40" viewBox="0 0 120 40" style={{ marginTop: 28 }} aria-hidden="true"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <motion.path
              d="M2 30 C 20 8, 34 8, 46 22 S 70 34, 84 14 S 108 6, 118 20"
              fill="none" stroke="var(--champagne)" strokeWidth="1.6" strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            />
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
