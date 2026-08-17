import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";
import { SMILE_BEFORE, SMILE_AFTER } from "../data.js";

export default function SmileSlider() {
  const [pos, setPos] = useState(50);
  const boxRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  };

  const onDown = (e) => { dragging.current = true; updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX); };
  const onMove = (e) => { if (dragging.current) updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX); };
  const stop = () => { dragging.current = false; };

  const onKey = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
  };

  return (
    <section id="smiles" className="bg-pearl" style={{ padding: "120px 0" }} aria-labelledby="smiles-heading">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>04 — TRANSFORMATION</div>
        <h2 id="smiles-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>Drag to see the shift</h2>
        <p className="text-soft" style={{ fontSize: 15, marginTop: 14, maxWidth: 460, marginLeft: "auto", marginRight: "auto" }}>
          An illustrative Digital Smile Design preview — the kind of before-and-after we build with every patient. Individual results vary.
        </p>
      </div>

      <motion.div
        ref={boxRef}
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          maxWidth: 880, margin: "48px auto 0", position: "relative", aspectRatio: "16 / 10",
          borderRadius: 12, overflow: "hidden", userSelect: "none", touchAction: "none",
        }}
        onMouseDown={onDown} onMouseMove={onMove} onMouseUp={stop} onMouseLeave={stop}
        onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={stop}
      >
        <img src={SMILE_BEFORE} alt="Before: initial smile scan" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={SMILE_AFTER} alt="After: completed smile design" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        <div className="mono" style={{ position: "absolute", top: 18, left: 18, fontSize: 10, color: "#fff", background: "rgba(0,0,0,0.35)", padding: "5px 10px", borderRadius: 999 }}>BEFORE</div>
        <div className="mono" style={{ position: "absolute", top: 18, right: 18, fontSize: 10, color: "#fff", background: "rgba(0,0,0,0.35)", padding: "5px 10px", borderRadius: 999 }}>AFTER</div>

        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 2, background: "#fff", transform: "translateX(-1px)" }} />
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison position"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={onKey}
          whileTap={{ scale: 1.1 }}
          className="glass"
          style={{
            position: "absolute", top: "50%", left: `${pos}%`, width: 46, height: 46, borderRadius: "50%",
            transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "ew-resize",
          }}
        >
          <GripVertical size={18} color="#fff" />
        </motion.div>
      </motion.div>
    </section>
  );
}
