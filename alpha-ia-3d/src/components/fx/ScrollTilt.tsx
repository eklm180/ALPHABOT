"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Le contenu part incliné en perspective et se redresse en arrivant au centre de l'écran. */
export function ScrollTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const glow = useTransform(scrollYProgress, [0, 1], [0, 0.55]);

  return (
    <div ref={ref} className="relative" style={{ perspective: 1400 }}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-[10%] -bottom-10 top-1/3 -z-10 rounded-[50%] bg-gold-400/40 blur-[90px]"
        style={reduce ? { opacity: 0.3 } : { opacity: glow }}
      />
      <motion.div style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}
