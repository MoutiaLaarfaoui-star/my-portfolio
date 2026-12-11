"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: reduceMotion ? 2000 : 500, damping: reduceMotion ? 100 : 38, mass: 0.18 });
  const y = useSpring(pointerY, { stiffness: reduceMotion ? 2000 : 500, damping: reduceMotion ? 100 : 38, mass: 0.18 });

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateSupport = () => {
      const canUse = media.matches;
      setEnabled(canUse);
      document.body.classList.toggle("blue-cursor-active", canUse);
    };
    const move = (event: PointerEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
      setHovered(Boolean((event.target as Element | null)?.closest("a, button, [role='button']")));
    };
    const leave = () => setVisible(false);
    updateSupport();
    media.addEventListener("change", updateSupport);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      media.removeEventListener("change", updateSupport);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.body.classList.remove("blue-cursor-active");
    };
  }, [pointerX, pointerY, reduceMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="blue-cursor-glow pointer-events-none fixed left-0 top-0 z-[100] size-10 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0, scale: hovered ? 1.35 : 1 }}
      transition={reduceMotion ? { duration: 0 } : { opacity: { duration: 0.18 }, scale: { duration: 0.2 } }}
    >
      <span className="size-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgba(132,196,255,0.95)]" />
    </motion.div>
  );
}
