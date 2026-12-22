"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MarketStatus } from "@/components/fx/MarketStatus";
import { Arrow } from "@/components/Icons";
import { MaskedTitle } from "@/components/fx/MaskedTitle";

const Laptop3D = dynamic(() => import("./Laptop3D").then((m) => m.Laptop3D), { ssr: false });

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Hero épinglé : l'ordinateur s'ouvre puis vient au centre pendant le défilement. */
export function Hero3D() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const textOpacity = useTransform(scrollYProgress, (v) => 1 - clamp01((v - 0.32) / 0.18));
  const textY = useTransform(scrollYProgress, (v) => -60 * clamp01((v - 0.32) / 0.18));
  const textEvents = useTransform(textOpacity, (o) => (o > 0.4 ? "auto" : "none"));
  const capOpacity = useTransform(scrollYProgress, (v) => clamp01((v - 0.78) / 0.15));
  const hint = useTransform(scrollYProgress, (v) => 1 - clamp01(v / 0.08));

  return (
    <section ref={ref} className="relative h-[240vh]" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[20%] h-[60vmin] w-[80vmin] rounded-full bg-gold-400/[0.12] blur-[120px]" />
        <div className="absolute inset-0"><Laptop3D progress={scrollYProgress} /></div>

        <motion.div
          style={{ opacity: textOpacity, y: textY, pointerEvents: textEvents }}
          className="container-site absolute inset-x-0 bottom-[8vh] md:bottom-auto md:top-[42%] md:-translate-y-1/2"
        >
          <div className="max-w-2xl text-center md:text-left">
            <div className="mb-6 flex justify-center md:justify-start"><MarketStatus /></div>
            <p className="text-sm font-semibold text-gold-400">Beyond the market</p>
            <MaskedTitle
              text="Le trading du GOLD, automatisé."
              className="h-display mt-3 text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.98]"
            />
            <p className="lead mt-5 max-w-lg">
              ALPHA IA est un bot de trading algorithmique dédié au XAUUSD. Il exécute automatiquement ses positions sur
              MetaTrader 5, selon des règles fixes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href="/bot" className="btn-gold">Découvrir le bot <Arrow /></Link>
              <Link href="/contact" className="btn-line bg-black/40 backdrop-blur">Contacter l&apos;équipe</Link>
            </div>
          </div>
        </motion.div>

        <motion.p style={{ opacity: capOpacity }} className="absolute inset-x-0 bottom-[2.5vh] px-5 text-center text-xs text-mute/80">
          Interface d&apos;illustration : aucun cours réel n&apos;est affiché sur cet écran.
        </motion.p>

        <motion.div style={{ opacity: hint }} aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-mute md:flex">
          Faites défiler
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-gold-400 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
