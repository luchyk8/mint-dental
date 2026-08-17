import { motion, useScroll, useSpring } from "framer-motion";

export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 60 }} aria-hidden="true">
      <motion.div
        style={{
          height: "100%", transformOrigin: "0% 50%", scaleX,
          background: "linear-gradient(90deg, var(--champagne), var(--emerald))",
        }}
      />
    </div>
  );
}
