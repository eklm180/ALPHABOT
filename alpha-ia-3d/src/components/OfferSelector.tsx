"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { offers } from "@/config/site";
import { OrderButton } from "./OrderButton";
import type { Variant } from "./three/Scene3D";

const Scene3D = dynamic(() => import("./three/Scene3D").then((m) => m.Scene3D), { ssr: false });

/* Panneaux plein écran qui s'ouvrent au survol (inspiré d'un sélecteur de formations).
   Chaque panneau porte un objet 3D au lieu d'une photo. */

const extra: Record<string, { kicker: string; desc: string; visual: Variant; tint: string }> = {
  mensuelle: {
    kicker: "Accès 1 mois",
    desc: "Pour découvrir ALPHA IA sur votre propre compte MetaTrader 5, sur une période courte.",
    visual: "coin",
    tint: "radial-gradient(80% 60% at 50% 30%, rgba(212,168,83,.16), transparent 70%)",
  },
  trimestrielle: {
    kicker: "Accès 3 mois",
    desc: "Trois mois pour suivre le bot sur plusieurs phases de marché du GOLD.",
    visual: "stack",
    tint: "radial-gradient(80% 60% at 50% 30%, rgba(233,199,124,.24), transparent 70%)",
  },
  vip: {
    kicker: "Formule VIP",
    desc: "Durée et avantages précisés directement sur Discord, avec un interlocuteur réel.",
    visual: "ingot",
    tint: "radial-gradient(80% 60% at 50% 30%, rgba(200,205,214,.12), transparent 70%)",
  },
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function OfferSelector() {
  const [active, setActive] = useState<number | null>(null);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <div
      className="flex flex-col border-y border-white/[0.08] min-[900px]:h-[calc(100svh-150px)] min-[900px]:min-h-[640px] min-[900px]:flex-row"
      onMouseLeave={() => setActive(null)}
    >
      {offers.map((o, i) => {
        const x = extra[o.id];
        const isOpen = !desktop || active === i;
        const grow = !desktop ? 1 : active === null ? 1 : active === i ? 3.1 : 0.62;
        const price = o.price !== null ? `${o.price.toLocaleString("fr-FR")} ${o.currency}` : "Tarif sur Discord";
        return (
          <section
            key={o.id}
            onMouseEnter={() => desktop && setActive(i)}
            onFocus={() => desktop && setActive(i)}
            style={{ flexGrow: grow, transition: "flex-grow .8s cubic-bezier(.16,1,.3,1)" }}
            className="relative min-h-[88svh] min-w-0 basis-0 overflow-hidden border-white/[0.07] max-[899px]:border-b min-[900px]:min-h-0 min-[900px]:border-r min-[900px]:last:border-r-0"
            aria-label={`Offre ${o.name}`}
          >
            {/* Fond : halo, objet 3D, voile */}
            <div aria-hidden className="absolute inset-0 bg-[#08080a]" style={{ backgroundImage: x.tint }} />
            <motion.div
              aria-hidden
              className="absolute inset-x-0 top-[3%] h-[44%] min-[900px]:top-[5%] min-[900px]:h-[56%]"
              animate={{ scale: isOpen ? 1 : 0.82, opacity: isOpen ? 1 : 0.6, x: desktop && active === i ? "22%" : "0%" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <Scene3D variant={x.visual} />
            </motion.div>
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_45%,rgba(0,0,0,.55)_70%,rgba(0,0,0,.9)_100%)]" />

            {/* Filigrane */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-display font-semibold leading-none tracking-[-0.05em] text-[min(18vw,230px)]"
              style={{ color: o.highlight ? "rgba(212,168,83,.09)" : "rgba(255,255,255,.05)" }}
              animate={{ opacity: desktop && active === i ? 1 : 0 }}
              transition={{ duration: 0.6 }}
            >
              ALPHA
            </motion.div>

            {o.highlight && (
              <span className="absolute right-5 top-6 z-10 rounded-md bg-gold-400 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-black">
                Recommandée
              </span>
            )}

            {/* Libellé vertical (panneau fermé) */}
            {desktop && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-end p-7"
                animate={{ opacity: active === i ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex rotate-180 items-center gap-3.5 [writing-mode:vertical-rl]">
                  <span className="font-mono text-xs tracking-[0.1em] text-gold-300/80">0{i + 1}</span>
                  <span className="font-display text-2xl font-semibold tracking-tight text-white">{o.name}</span>
                </div>
              </motion.div>
            )}

            {/* Contenu (panneau ouvert) */}
            <motion.div
              className="absolute inset-0 z-10 flex flex-col justify-end p-7 sm:p-10 min-[900px]:p-14"
              style={{ pointerEvents: isOpen ? "auto" : "none" }}
              initial={false}
              animate={isOpen ? "open" : "closed"}
              variants={{ open: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } }, closed: {} }}
            >
              {[
                <p key="k" className="font-mono text-xs uppercase tracking-[0.14em] text-gold-300">0{i + 1} · {x.kicker}</p>,
                <h2 key="n" className="mt-3 font-display text-[clamp(2.4rem,4vw,4rem)] font-semibold leading-[0.95] tracking-[-0.032em] text-white">{o.name}</h2>,
                <p key="p" className="mt-4 font-mono text-xl text-white tabular">{price}{o.price !== null && o.period ? <span className="ml-1 text-sm text-mute">/ {o.period}</span> : null}</p>,
                <p key="d" className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">{x.desc}</p>,
                <ul key="f" className="mt-5 grid max-w-sm gap-2 text-sm text-white/80">
                  {o.items.map((it) => <li key={it} className="flex gap-2.5"><span className="text-gold-400" aria-hidden>—</span>{it}</li>)}
                </ul>,
                <div key="b" className="mt-7 w-full max-w-[280px]"><OrderButton id={o.id} offer={o.name} highlight={o.highlight || active === i} /></div>,
              ].map((el) => (
                <motion.div
                  key={el.key}
                  variants={{ open: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }, closed: { opacity: 0, y: 16, transition: { duration: 0.3 } } }}
                >
                  {el}
                </motion.div>
              ))}
            </motion.div>
          </section>
        );
      })}
    </div>
  );
}
