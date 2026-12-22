"use client";

import { useEffect, useRef, useState } from "react";
import { Check, IconTerminal } from "../Icons";

/* Illustration animée de la mise en route (aucune donnée de marché, aucun résultat). */
const lines = [
  { t: "Connexion au compte MetaTrader 5", s: "Compte du client, chez son courtier" },
  { t: "Symbole XAUUSD détecté", s: "Or / Dollar US" },
  { t: "ALPHA IA activé sur le graphique", s: "Bot attaché au graphique XAUUSD" },
  { t: "Exécution automatique", s: "Ouverture, gestion et clôture des positions" },
];

export function SetupConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) {
        timer = setInterval(() => setStep((s) => (s >= lines.length + 2 ? 0 : s + 1)), 900);
      } else if (!e.isIntersecting && timer) {
        clearInterval(timer); timer = undefined;
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, []);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[460px]">
      <div aria-hidden className="pointer-events-none absolute -inset-8 rounded-full bg-gold-400/[0.10] blur-[70px]" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0e]/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-white/45"><IconTerminal className="h-3.5 w-3.5" />alpha-ia · mise en route</span>
        </div>
        <ul className="grid gap-1 p-3">
          {lines.map((l, i) => {
            const done = step > i;
            const active = step === i;
            const last = i === lines.length - 1;
            return (
              <li key={l.t} className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-500 ${active ? "bg-white/[0.04]" : ""}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                  done ? (last ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-300" : "border-gold-400/70 bg-gold-400/15 text-gold-200") : active ? "border-gold-400/60" : "border-white/12"
                }`}>
                  {done ? (last ? <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.9)]" /> : <Check className="h-3.5 w-3.5" />)
                    : active ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-gold-300 border-t-transparent" /> : null}
                </span>
                <div className="min-w-0">
                  <p className={`text-sm font-medium transition-colors duration-500 ${done || active ? "text-white" : "text-white/40"}`}>{l.t}</p>
                  <p className="truncate font-mono text-[11px] text-white/35">{l.s}</p>
                </div>
                {done && last && <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300/90">actif</span>}
              </li>
            );
          })}
        </ul>
        <div className="border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/30">Illustration · étapes de mise en route</div>
      </div>
    </div>
  );
}
