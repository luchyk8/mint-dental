import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TREATMENTS } from "../data.js";

function TreatmentCard({ t, index }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.1 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ minWidth: 320, maxWidth: 320, scrollSnapAlign: "start" }}
    >
      <div style={{ position: "relative", height: 420, borderRadius: 10, overflow: "hidden" }}>
        <motion.img
          src={t.img}
          alt={t.title}
          loading="lazy"
          animate={{ scale: hover ? 1.08 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(11,20,18,0.85) 100%)" }} />
        <div className="mono" style={{ position: "absolute", top: 18, left: 18, fontSize: 10, color: "var(--champagne-2)", padding: "6px 10px", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 999 }}>
          {t.tag}
        </div>
        <motion.div
          animate={{ y: hover ? 0 : 8 }}
          transition={{ duration: 0.4 }}
          style={{ position: "absolute", left: 20, right: 20, bottom: 22 }}
        >
          <h3 className="serif" style={{ color: "#fff", fontSize: 24 }}>{t.title}</h3>
          <motion.p
            animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
            style={{ color: "rgba(255,255,255,0.85)", fontSize: 13.5, lineHeight: 1.55, marginTop: 8, overflow: "hidden" }}
          >
            {t.blurb}
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Treatments() {
  const trackRef = useRef(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const onDown = (e) => {
    dragging.current = true;
    startX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    startScroll.current = trackRef.current.scrollLeft;
  };
  const onMoveDrag = (e) => {
    if (!dragging.current) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    trackRef.current.scrollLeft = startScroll.current - (x - startX.current);
  };
  const stopDrag = () => { dragging.current = false; };
  const scrollBy = (dir) => trackRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });

  return (
    <section id="treatments" className="bg-porcelain" style={{ padding: "120px 0" }} aria-labelledby="treatments-heading">
      <div className="max-w-6xl mx-auto px-6 flex items-end justify-between flex-wrap" style={{ gap: 20, marginBottom: 48 }}>
        <div>
          <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>03 — TREATMENTS</div>
          <h2 id="treatments-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>A studio built around each detail</h2>
        </div>
        <div className="flex" style={{ gap: 10 }}>
          <button aria-label="Scroll treatments left" onClick={() => scrollBy(-1)} className="border-line" style={{ border: "1px solid", borderRadius: 999, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <ChevronLeft size={18} />
          </button>
          <button aria-label="Scroll treatments right" onClick={() => scrollBy(1)} className="border-line" style={{ border: "1px solid", borderRadius: 999, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="drag-scroll no-scrollbar"
        onMouseDown={onDown} onMouseMove={onMoveDrag} onMouseUp={stopDrag} onMouseLeave={stopDrag}
        onTouchStart={onDown} onTouchMove={onMoveDrag} onTouchEnd={stopDrag}
        style={{ display: "flex", gap: 22, overflowX: "auto", paddingLeft: "max(24px, calc((100vw - 1152px)/2))", paddingRight: 24, scrollSnapType: "x mandatory" }}
      >
        {TREATMENTS.map((t, i) => <TreatmentCard key={t.title} t={t} index={i} />)}
        <div style={{ minWidth: 1 }} />
      </div>
    </section>
  );
}
