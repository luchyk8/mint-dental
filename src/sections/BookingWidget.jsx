import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, X } from "lucide-react";

export default function BookingWidget() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", date: "" });

  const submit = () => {
    if (!form.name || !form.email) return;
    setSubmitted(true);
  };

  return (
    <div style={{ position: "fixed", bottom: 22, right: 22, zIndex: 70 }}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Book a consultation"
            className="glass"
            style={{ width: 300, borderRadius: 16, padding: 24, marginBottom: 14, boxShadow: "0 30px 60px -20px rgba(20,24,27,0.35)" }}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
              <span className="serif" style={{ fontSize: 20, color: "var(--emerald)" }}>Reserve a visit</span>
              <button aria-label="Close booking form" onClick={() => setOpen(false)} style={{ background: "none", border: "none" }}>
                <X size={18} />
              </button>
            </div>

            {submitted ? (
              <div style={{ padding: "14px 0" }}>
                <p style={{ fontSize: 14.5, lineHeight: 1.6 }}>
                  Thank you, {form.name.split(" ")[0]}. This concept form doesn't send data anywhere — in a live build, our team would confirm your slot within one working day.
                </p>
              </div>
            ) : (
              <div className="flex flex-col" style={{ gap: 10 }}>
                <input aria-label="Full name" placeholder="Full name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{ padding: "11px 14px", borderRadius: 8, border: "1px solid var(--line)", fontSize: 14, background: "#fff" }} />
                <input aria-label="Email address" type="email" placeholder="Email address" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{ padding: "11px 14px", borderRadius: 8, border: "1px solid var(--line)", fontSize: 14, background: "#fff" }} />
                <input aria-label="Preferred date" type="date" value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  style={{ padding: "11px 14px", borderRadius: 8, border: "1px solid var(--line)", fontSize: 14, background: "#fff" }} />
                <button onClick={submit} className="bg-emerald text-porcelain" style={{ padding: "12px 16px", borderRadius: 8, fontSize: 14, marginTop: 6, border: "none" }}>
                  Request appointment
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen((o) => !o)}
        className="bg-emerald text-porcelain"
        style={{
          display: "flex", alignItems: "center", gap: 10, padding: "16px 22px", borderRadius: 999, border: "none",
          boxShadow: "0 20px 40px -18px rgba(11,59,54,0.55)", fontSize: 14, fontWeight: 500,
        }}
      >
        <Calendar size={16} /> {open ? "Close" : "Book Consultation"}
      </motion.button>
    </div>
  );
}
