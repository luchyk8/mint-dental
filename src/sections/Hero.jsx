import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HERO_IMAGE } from "../data.js";

const HEADLINE = "Where light meets enamel.";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};
const word = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const PARTICLES = [
  { top: "18%", left: "12%", size: 5, delay: "0s" },
  { top: "30%", left: "82%", size: 3, delay: "1.5s" },
  { top: "62%", left: "20%", size: 4, delay: "3s" },
  { top: "72%", left: "70%", size: 6, delay: "0.8s" },
  { top: "44%", left: "50%", size: 3, delay: "2.2s" },
];

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const x = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const y = useTransform(sy, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section id="top" className="relative" style={{ height: "100vh", minHeight: 640, overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: -20, x, y, scale: 1.06 }}>
        <img
          src={HERO_IMAGE}
          alt="Bright, minimal treatment room at Mint Dental Studio in London"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </motion.div>
      <div
        style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(11,20,18,0.55) 0%, rgba(11,20,18,0.30) 45%, rgba(11,20,18,0.78) 100%)",
        }}
      />

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle"
          aria-hidden="true"
          style={{
            position: "absolute", top: p.top, left: p.left, width: p.size, height: p.size,
            borderRadius: "50%", background: "var(--champagne)", animationDelay: p.delay, filter: "blur(0.5px)",
          }}
        />
      ))}

      <div className="relative max-w-6xl mx-auto px-6 h-full flex flex-col justify-end" style={{ paddingBottom: "9vh" }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mono"
          style={{ color: "var(--champagne-2)", fontSize: 12, marginBottom: 22 }}
        >
          MINT DENTAL — 14 HARLEY STREET, LONDON
        </motion.div>

        <h1 className="serif" style={{ fontSize: "clamp(40px, 8vw, 96px)", lineHeight: 1.03, color: "#fff", maxWidth: 900 }}>
          <motion.span variants={container} initial="hidden" animate="show" style={{ display: "inline" }}>
            {HEADLINE.split(" ").map((w, i) => (
              <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.28em", verticalAlign: "top" }}>
                <motion.span variants={word} style={{ display: "inline-block" }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: "rgba(255,255,255,0.82)", fontSize: 18, maxWidth: 480, marginTop: 26, lineHeight: 1.6 }}
        >
          A Harley Street dental studio built around precision, material and the quiet confidence of a considered smile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center"
          style={{ gap: 16, marginTop: 40 }}
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="glass"
            style={{ padding: "16px 28px", borderRadius: 999, color: "#fff", fontSize: 14, fontWeight: 500 }}
          >
            Reserve a Consultation
          </motion.a>
          <a href="#philosophy" style={{ padding: "16px 8px", color: "#fff", fontSize: 14, borderBottom: "1px solid rgba(255,255,255,0.4)" }}>
            Explore the Studio
          </a>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.6, duration: 1 }}
        style={{
          position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}
      >
        <span className="mono" style={{ color: "#fff", fontSize: 10 }}>SCROLL</span>
        <span style={{ width: 1, height: 34, background: "linear-gradient(180deg, rgba(255,255,255,0.9), transparent)" }} />
      </motion.div>
    </section>
  );
}
