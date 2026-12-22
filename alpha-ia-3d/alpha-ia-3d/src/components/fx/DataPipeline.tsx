import { IconShield, IconTerminal, IconTrend } from "../Icons";

/* Schéma : d'où viennent les chiffres publiés (aucune valeur affichée). */
const nodes = [
  { I: IconTerminal, t: "Historique MetaTrader 5", d: "Export CSV du compte réel" },
  { I: IconShield, t: "Import et vérification", d: "Chaque trade clôturé, sans tri" },
  { I: IconTrend, t: "Statistiques publiées", d: "Calculées automatiquement" },
];

export function DataPipeline() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div aria-hidden className="pointer-events-none absolute -inset-8 rounded-full bg-gold-400/[0.08] blur-[70px]" />
      <div className="relative grid gap-0">
        {nodes.map((n, i) => (
          <div key={n.t}>
            <div className="card flex items-center gap-4 p-5">
              <span className="icon-tile"><n.I className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold text-white">{n.t}</p>
                <p className="text-sm text-mute">{n.d}</p>
              </div>
              <span className="ml-auto font-mono text-xs text-white/25">0{i + 1}</span>
            </div>
            {i < nodes.length - 1 && (
              <div aria-hidden className="relative mx-auto h-10 w-px overflow-hidden bg-white/10">
                <span className="pipe-dot absolute left-1/2 h-3 w-[3px] -translate-x-1/2 rounded-full bg-gold-300 shadow-[0_0_10px_rgba(212,168,83,.9)]" style={{ animationDelay: `${i * 0.6}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
