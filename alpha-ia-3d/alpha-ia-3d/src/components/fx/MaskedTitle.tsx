"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { text: string; className?: string; as?: "h1" | "h2"; delay?: number; inView?: boolean };

/** Titre dont chaque mot remonte derrière un masque, au chargement ou à l'entrée dans l'écran. */
export function MaskedTitle({ text, className = "", as = "h1", delay = 0, inView = false }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(inView ? { whileInView: "show", viewport: { once: true, margin: "-60px" } } : { animate: "show" })}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: reduce ? {} : { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
