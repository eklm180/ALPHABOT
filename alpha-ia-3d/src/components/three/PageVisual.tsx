"use client";

import dynamic from "next/dynamic";
import type { Variant } from "./Scene3D";

const Scene3D = dynamic(() => import("./Scene3D").then((m) => m.Scene3D), { ssr: false });

/** Visuel 3D d'en-tête de page, avec un halo doré discret. */
export function PageVisual({ variant, caption, compact }: { variant: Variant; caption?: string; compact?: boolean }) {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-[15%] rounded-full bg-gold-400/[0.14] blur-[80px]" />
      <div className={`relative w-full ${compact ? "aspect-[4/3]" : "aspect-[5/4]"}`}>
        <Scene3D variant={variant} />
      </div>
      {caption && <p className="mt-2 text-center text-xs text-mute">{caption}</p>}
    </div>
  );
}
