"use client";

import { useEffect, useState } from "react";
import { SESSIONS, goldOpen, sessionOpen } from "@/lib/sessions";

/** Pastille d'état du marché calculée en direct (horaires de référence, pas de données de prix). */
export function MarketStatus() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className="inline-block h-8 w-64 rounded-full bg-white/[0.04]" />;
  const open = goldOpen(now);
  const active = SESSIONS.filter((s) => sessionOpen(s, now)).map((s) => s.name);
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/80">
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-white/40"}`} />
      </span>
      Marché du GOLD {open ? "ouvert" : "fermé"}
      {open && active.length > 0 && <span className="text-mute">· {active.join(", ")}</span>}
    </span>
  );
}
