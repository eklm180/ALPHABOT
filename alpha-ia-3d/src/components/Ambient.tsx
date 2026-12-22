"use client";

import { useEffect } from "react";

/** Signale le démarrage du JavaScript et fait suivre la souris au liseré des cartes (.card-spot). */
export function Ambient() {
  useEffect(() => {
    (window as unknown as { __alphaReady?: boolean }).__alphaReady = true;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(".card-spot") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
