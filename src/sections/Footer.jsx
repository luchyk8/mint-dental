import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_IMAGE } from "../data.js";

export default function Footer() {
  return (
    <footer id="contact" className="bg-emerald" style={{ paddingTop: 110, position: "relative", overflow: "hidden" }} aria-labelledby="footer-heading">
      <img
        src={FOOTER_IMAGE}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.16, zIndex: 0 }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,59,54,0.7) 0%, var(--emerald) 55%)", zIndex: 0 }} />

      <div className="max-w-6xl mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>
        <h2 id="footer-heading" className="serif" style={{ fontSize: "clamp(50px, 10vw, 150px)", color: "var(--champagne-2)", lineHeight: 1 }}>MINT</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, maxWidth: 420, marginTop: 20 }}>
          A dental studio on Harley Street, London — designed around light, material and the details of a considered smile.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4" style={{ gap: 36, marginTop: 70, paddingBottom: 60, borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 50 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--champagne-2)", marginBottom: 16 }}>STUDIO</div>
            <div className="flex flex-col" style={{ gap: 10 }}>
              {["About", "Careers", "Press"].map((l) => <a key={l} href="#" style={{ color: "rgba(255,255,255,0.75)", fontSize: 14 }}>{l}</a>)}
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--champagne-2)", marginBottom: 16 }}>TREATMENTS</div>
            <div className="flex flex-col" style={{ gap: 10 }}>
              {["Veneers", "Implants", "Invisalign", "Whitening"].map((l) => <a key={l} href="#treatments" style={{ color: "rgba(255,255,255,0.75)", fontSize: 14 }}>{l}</a>)}
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--champagne-2)", marginBottom: 16 }}>VISIT</div>
            <div className="flex flex-col" style={{ gap: 12 }}>
              <span className="flex items-center" style={{ gap: 8, color: "rgba(255,255,255,0.75)", fontSize: 14 }}><MapPin size={14} /> 14 Harley Street, London W1G</span>
              <span className="flex items-center" style={{ gap: 8, color: "rgba(255,255,255,0.75)", fontSize: 14 }}><Phone size={14} /> +44 20 7946 0000</span>
              <span className="flex items-center" style={{ gap: 8, color: "rgba(255,255,255,0.75)", fontSize: 14 }}><Mail size={14} /> hello@mintdental.studio</span>
            </div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--champagne-2)", marginBottom: 16 }}>STAY IN TOUCH</div>
            <div className="flex" style={{ gap: 8 }}>
              <input aria-label="Email for newsletter" placeholder="Email address" style={{ flex: 1, minWidth: 0, padding: "11px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 13 }} />
              <button aria-label="Subscribe" className="bg-champagne" style={{ width: 40, borderRadius: 8, border: "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <ArrowUpRight size={16} color="var(--emerald)" />
              </button>
            </div>
            <div className="flex" style={{ gap: 14, marginTop: 22 }}>
              <Instagram size={17} color="rgba(255,255,255,0.75)" />
              <Facebook size={17} color="rgba(255,255,255,0.75)" />
              <Linkedin size={17} color="rgba(255,255,255,0.75)" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between" style={{ borderTop: "1px solid rgba(255,255,255,0.14)", padding: "22px 0", gap: 10 }}>
          <span className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>© 2026 MINT DENTAL STUDIO — CONCEPT DESIGN, PORTFOLIO PROJECT</span>
          <span className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>PHOTOGRAPHY VIA UNSPLASH</span>
        </div>
      </div>
    </footer>
  );
}
