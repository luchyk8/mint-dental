import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        animate={{ paddingTop: scrolled ? 14 : 26, paddingBottom: scrolled ? 14 : 26 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={scrolled ? "glass" : ""}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <a href="#top" className="serif" style={{ fontSize: 24, color: "var(--emerald)", letterSpacing: "0.02em" }}>
            MINT
          </a>
          <nav className="hidden md:flex items-center" style={{ gap: 34 }} aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="mono" style={{ fontSize: 12, color: "var(--ink)", opacity: 0.75 }}>
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center bg-emerald text-porcelain"
            style={{ padding: "11px 22px", borderRadius: 999, fontSize: 13, fontWeight: 500, gap: 8 }}
          >
            Book Consultation <ArrowUpRight size={14} />
          </a>
          <button
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            style={{ background: "none", border: "none", color: "var(--emerald)" }}
          >
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 90, background: "var(--porcelain)",
              display: "flex", flexDirection: "column", padding: "26px 28px",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="serif" style={{ fontSize: 24, color: "var(--emerald)" }}>MINT</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "var(--emerald)" }}>
                <X size={26} />
              </button>
            </div>
            <nav className="flex flex-col" style={{ marginTop: 56, gap: 26 }} aria-label="Mobile">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="serif"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  style={{ fontSize: 34, color: "var(--ink)" }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="bg-emerald text-porcelain text-center"
              style={{ marginTop: "auto", padding: "16px 22px", borderRadius: 999, fontSize: 14 }}
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
