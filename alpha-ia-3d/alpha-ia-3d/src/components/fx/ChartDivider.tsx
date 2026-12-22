"use client";

import { motion } from "framer-motion";

/** Séparateur de section : une courbe abstraite qui se dessine à l'arrivée à l'écran (décoratif). */
export function ChartDivider({ variant = 0 }: { variant?: number }) {
  const paths = [
    "M0 40 C 80 38, 120 20, 200 26 S 320 50, 400 34 S 520 8, 600 18 S 720 44, 800 30 S 920 6, 1000 14 S 1120 30, 1200 10",
    "M0 20 C 90 30, 140 46, 220 36 S 340 10, 430 22 S 560 48, 640 34 S 760 12, 860 20 S 980 40, 1060 24 S 1160 8, 1200 16",
  ];
  const d = paths[variant % paths.length];
  return (
    <div aria-hidden className="container-site relative h-16">
      <svg viewBox="0 0 1200 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`cd-${variant}`} x1="0" x2="1">
            <stop offset="0" stopColor="#d4a853" stopOpacity="0" />
            <stop offset=".5" stopColor="#d4a853" stopOpacity=".55" />
            <stop offset="1" stopColor="#d4a853" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" x2="1200" y1="28" y2="28" stroke="rgba(255,255,255,.06)" strokeDasharray="2 6" />
        <motion.path
          d={d}
          fill="none"
          stroke={`url(#cd-${variant})`}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}
