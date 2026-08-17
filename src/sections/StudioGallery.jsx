import { motion } from "framer-motion";
import { GALLERY } from "../data.js";

export default function StudioGallery() {
  return (
    <section className="bg-porcelain" style={{ padding: "0 0 120px" }} aria-label="A look inside the studio">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4" style={{ gap: 20 }}>
        {GALLERY.map((item, i) => (
          <motion.div
            key={item.caption}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.09 }}
            style={{ marginTop: item.offset }}
          >
            <div style={{ borderRadius: 8, overflow: "hidden", aspectRatio: "3 / 4" }}>
              <motion.img
                src={item.img}
                alt={item.caption}
                loading="lazy"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <p className="mono text-soft" style={{ fontSize: 10.5, marginTop: 12 }}>{item.caption.toUpperCase()}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
