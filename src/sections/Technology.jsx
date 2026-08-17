import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ScanLine, Sparkles, Target, ShieldCheck } from "lucide-react";
import { TECH } from "../data.js";
import { useCounter } from "../hooks.js";

const ICONS = { scan: ScanLine, design: Sparkles, implant: Target, sedation: ShieldCheck };

function TechCard({ item, index }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const value = useCounter(item.stat, visible, 1200);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = ICONS[item.statKey];

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 8 });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.09 }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
        position: "relative", overflow: "hidden", borderRadius: 14, padding: 30,
        border: "1px solid var(--line)", minHeight: 300, display: "flex",
        flexDirection: "column", justifyContent: "flex-end",
      }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <img src={item.img} alt="" aria-hidden="true" loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(200deg, rgba(11,20,18,0.35) 0%, rgba(11,20,18,0.86) 78%)", zIndex: 1 }} />
      <div className="bg-champagne" style={{ position: "relative", zIndex: 2, width: 46, height: 46, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
        <Icon size={20} color="var(--emerald)" />
      </div>
      <div style={{ position: "relative", zIndex: 2 }}>
        <div className="serif" style={{ fontSize: 34, color: "var(--champagne-2)" }}>
          {value}<span style={{ fontSize: 18 }}>{item.unit}</span>
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 10, color: "#fff" }}>{item.label}</h3>
        <p style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 8, color: "rgba(255,255,255,0.78)" }}>{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Technology() {
  return (
    <section id="technology" className="bg-porcelain" style={{ padding: "120px 0" }} aria-labelledby="tech-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>05 — TECHNOLOGY</div>
        <h2 id="tech-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", maxWidth: 620 }}>
          Instruments precise enough to disappear
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 20, marginTop: 52 }}>
          {TECH.map((item, i) => <TechCard key={item.label} item={item} index={i} />)}
        </div>
      </div>
    </section>
  );
}
