import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING } from "../data.js";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-porcelain" style={{ padding: "120px 0" }} aria-labelledby="pricing-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="mono text-emerald" style={{ fontSize: 12, marginBottom: 18 }}>08 — INVESTMENT</div>
          <h2 id="pricing-heading" className="serif" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>Transparent, considered pricing</h2>
        </div>

        <div className="grid md:grid-cols-3" style={{ gap: 24 }}>
          {PRICING.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.11 }}
              style={{
                borderRadius: 16, padding: 34, height: "100%",
                background: tier.featured ? "var(--emerald)" : "#fff",
                border: tier.featured ? "1px solid var(--emerald)" : "1px solid var(--line)",
                boxShadow: tier.featured ? "0 30px 60px -20px rgba(11,59,54,0.45)" : "0 20px 40px -30px rgba(20,24,27,0.2)",
                transform: tier.featured ? "translateY(-14px)" : "none",
                position: "relative",
              }}
            >
              {tier.featured && (
                <div className="mono" style={{ position: "absolute", top: -12, left: 34, background: "var(--champagne)", color: "var(--emerald)", fontSize: 10, padding: "5px 12px", borderRadius: 999 }}>
                  MOST CHOSEN
                </div>
              )}
              <h3 className="serif" style={{ fontSize: 24, color: tier.featured ? "#fff" : "var(--ink)" }}>{tier.name}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 16 }}>
                <span className="serif" style={{ fontSize: 40, color: tier.featured ? "var(--champagne-2)" : "var(--emerald)" }}>{tier.price}</span>
                <span className="mono" style={{ fontSize: 11, color: tier.featured ? "rgba(255,255,255,0.6)" : "var(--ink-soft)" }}>{tier.note}</span>
              </div>
              <ul style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14 }}>
                {tier.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, fontSize: 14, color: tier.featured ? "rgba(255,255,255,0.88)" : "var(--ink)" }}>
                    <Check size={16} color={tier.featured ? "var(--champagne-2)" : "var(--emerald)"} style={{ flexShrink: 0, marginTop: 2 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                style={{
                  marginTop: 32, display: "block", textAlign: "center", padding: "14px 20px", borderRadius: 999, fontSize: 13.5,
                  background: tier.featured ? "var(--champagne)" : "var(--pearl)",
                  color: tier.featured ? "var(--emerald)" : "var(--ink)",
                }}
              >
                Enquire about this plan
              </a>
            </motion.div>
          ))}
        </div>
        <p className="text-soft mono" style={{ fontSize: 11, marginTop: 30, textAlign: "center" }}>FINAL PRICING CONFIRMED AT CONSULTATION</p>
      </div>
    </section>
  );
}
