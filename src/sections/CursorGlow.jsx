import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const sx = useSpring(mx, { stiffness: 120, damping: 26, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 120, damping: 26, mass: 0.4 });
  const active = useRef(true);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    active.current = fine && !reduced;
    if (!active.current) return;
    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  if (!active.current) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed", top: 0, left: 0, zIndex: 5, pointerEvents: "none",
        mixBlendMode: "multiply", width: 600, height: 600, borderRadius: "50%",
        x: sx, y: sy, translateX: "-50%", translateY: "-50%",
        background: "radial-gradient(circle, rgba(201,168,118,0.14), transparent 60%)",
      }}
    />
  );
}
