import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "../data.js";

function FAQItem({ item, open, onClick }) {
  return (
    <div style={{ borderBottom: "1px solid var(--line)" }}>
      <button
        onClick={onClick}
        aria-expanded={open}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 0", background: "none", border: "none", textAlign: "left" }}
      >
        <span style={{ fontSize: 17, fontWeight: 500, color: "var(--ink)" }}>{item.q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35 }} style={{ flexShrink: 0, marginLeft: 20 }}>
          <Plus size={18} color="var(--emerald)" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="text-soft" style={{ fontSize: 15, lineHeight: 1.7, paddingBottom: 26, maxWidth: 620 }}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-pearl" style={{ padding: "120px 0" }} aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>09 — QUESTIONS</div>
        <h2 id="faq-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 34 }}>Before you visit</h2>
        <div>
          {FAQS.map((item, i) => (
            <FAQItem key={item.q} item={item} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
