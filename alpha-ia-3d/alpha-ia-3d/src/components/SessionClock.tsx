"use client";

import { useEffect, useState } from "react";
import { SESSIONS, daySegments, goldOpen, minToLabel, sessionOpen } from "@/lib/sessions";

/** Frise des sessions de marché sur la journée, dans le fuseau horaire du visiteur, avec l'heure actuelle. */
export function SessionClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  if (!now) return <div className="card h-[420px] animate-pulse" aria-busy="true" />;

  const dayStart = new Date(now); dayStart.setHours(0, 0, 0, 0);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const gold = goldOpen(now);
  const rows = [
    { id: "gold", name: "GOLD (XAUUSD)", color: "#efe2c6", open: gold, segs: daySegments(dayStart, goldOpen) },
    ...SESSIONS.map((s) => ({ id: s.id, name: s.name, color: s.color, open: sessionOpen(s, now), segs: daySegments(dayStart, (d) => sessionOpen(s, d)) })),
  ];

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-mute">Votre heure locale · {tz}</p>
          <p className="mt-1 font-mono text-3xl text-white">{now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</p>
        </div>
        <span className={gold ? "badge-ok" : "badge-dev"}>
          <span className={`h-1.5 w-1.5 rounded-full ${gold ? "bg-emerald-300" : "bg-gold-300"}`} />
          Marché du GOLD {gold ? "ouvert" : "fermé"}
        </span>
      </div>

      <div className="mt-8 grid gap-4">
        {rows.map((r) => (
          <div key={r.id} className="grid grid-cols-[100px_1fr] items-center gap-4 sm:grid-cols-[150px_1fr]">
            <div className="text-sm">
              <p className={r.id === "gold" ? "font-semibold text-white" : "text-champagne"}>{r.name}</p>
              <p className={`text-[11px] ${r.open ? "text-emerald-300" : "text-mute/70"}`}>{r.open ? "Ouverte" : "Fermée"}</p>
            </div>
            <div className="relative h-8 rounded-lg bg-white/[0.04]">
              {r.segs.map((s, i) => (
                <div
                  key={i}
                  className="absolute inset-y-1 rounded-md"
                  style={{ left: `${(s.from / 1440) * 100}%`, width: `${((s.to - s.from) / 1440) * 100}%`, background: r.color, opacity: r.id === "gold" ? 0.3 : 0.75 }}
                  title={`${minToLabel(s.from)} – ${minToLabel(s.to)}`}
                />
              ))}
              <div className="absolute inset-y-[-6px] w-px bg-emerald-300" style={{ left: `${(nowMin / 1440) * 100}%` }} aria-hidden />
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[100px_1fr] gap-4 sm:grid-cols-[150px_1fr]">
          <span />
          <div className="flex justify-between font-mono text-[10px] text-mute/70">
            {["00", "06", "12", "18", "24"].map((h) => <span key={h}>{h}h</span>)}
          </div>
        </div>
      </div>

      <ul className="mt-8 grid gap-2 text-sm text-mute sm:grid-cols-2">
        {rows.map((r) => (
          <li key={r.id}>
            <span className="text-champagne">{r.name} :</span>{" "}
            {r.segs.length ? r.segs.map((s) => `${minToLabel(s.from)}–${minToLabel(s.to)}`).join(", ") : "fermé aujourd'hui"}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs leading-relaxed text-mute/70">
        Horaires indicatifs, calculés pour aujourd&apos;hui dans votre fuseau horaire (heure d&apos;été incluse). Les sessions
        correspondent aux heures de bureau de chaque place financière. Le GOLD suit la référence CME (dimanche 18 h – vendredi
        17 h, heure de New York, pause quotidienne d&apos;une heure). Les horaires exacts dépendent de votre courtier et des jours fériés.
      </p>
    </div>
  );
}
