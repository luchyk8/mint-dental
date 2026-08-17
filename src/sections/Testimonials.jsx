import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../data.js";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section className="bg-pearl" style={{ padding: "120px 0" }} aria-labelledby="testimonials-heading">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>07 — PATIENT VOICES</div>
        <h2 id="testimonials-heading" className="sr-only">Patient testimonials</h2>

        <div onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} style={{ minHeight: 260 }}>
          <Quote size={30} color="var(--champagne)" style={{ margin: "0 auto 22px" }} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="serif" style={{ fontSize: "clamp(22px, 3.4vw, 32px)", lineHeight: 1.5, color: "var(--ink)" }}>
                "{t.quote}"
              </p>
              <div className="flex items-center justify-center" style={{ gap: 12, marginTop: 30 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid var(--champagne)" }}>
                  <img src={t.img} alt={t.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                  <div className="text-soft" style={{ fontSize: 12.5 }}>{t.role}</div>
                </div>
              </div>
              <div className="flex justify-center" style={{ gap: 4, marginTop: 10 }} aria-hidden="true">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="var(--champagne)" color="var(--champagne)" />)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center" style={{ gap: 10, marginTop: 36 }}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              style={{
                width: i === index ? 22 : 8, height: 8, borderRadius: 999, border: "none",
                background: i === index ? "var(--emerald)" : "var(--line)", transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
