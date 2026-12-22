/* Jeu d'icônes au trait, cohérent sur tout le site (24 × 24, trait 1.6). */

type P = { className?: string };
const base = (className = "h-5 w-5") => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const Arrow = ({ className = "arrow h-4 w-4" }: P) => (
  <svg {...base(className)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Check = ({ className }: P) => (
  <svg {...base(className)}><path d="M5 12.5l4.2 4.2L19 7" /></svg>
);
export const Plus = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 5v14M5 12h14" /></svg>
);
export const Chevron = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 9l6 6 6-6" /></svg>
);

/* Thématiques */
export const IconGold = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 18h18M5.5 18l2-6h9l2 6M9 12l1.2-4h3.6L15 12" /></svg>
);
export const IconTerminal = ({ className }: P) => (
  <svg {...base(className)}><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M7 10l2.5 2L7 14M12 14h5" /></svg>
);
export const IconClock = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IconShield = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6L12 3z" /><path d="M8.8 12l2.2 2.2 4.2-4.4" /></svg>
);
export const IconUser = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>
);
export const IconKey = ({ className }: P) => (
  <svg {...base(className)}><circle cx="8" cy="14" r="4" /><path d="M11 11l8-8M16 6l2.5 2.5M14 8l2 2" /></svg>
);
export const IconBolt = ({ className }: P) => (
  <svg {...base(className)}><path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" /></svg>
);
export const IconAuto = ({ className }: P) => (
  <svg {...base(className)}><path d="M20 12a8 8 0 01-13.7 5.6M4 12a8 8 0 0113.7-5.6" /><path d="M18 3v3.6h-3.6M6 21v-3.6h3.6" /></svg>
);
export const IconPlug = ({ className }: P) => (
  <svg {...base(className)}><path d="M9 3v4M15 3v4M6.5 7h11v3.5a5.5 5.5 0 01-11 0V7zM12 16v5" /></svg>
);
export const IconScan = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16" /><path d="M7 14l3-3 2.5 2.5L17 9" /></svg>
);
export const IconTarget = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></svg>
);
export const IconCandles = ({ className }: P) => (
  <svg {...base(className)}><path d="M7 3v3M7 15v6M17 3v5M17 16v5" /><rect x="5" y="6" width="4" height="9" rx="1" /><rect x="15" y="8" width="4" height="8" rx="1" /></svg>
);
export const IconTrend = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>
);
export const IconLayers = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>
);
export const IconMessage = ({ className }: P) => (
  <svg {...base(className)}><path d="M20 15.5a2 2 0 01-2 2H9l-5 3.5V6a2 2 0 012-2h12a2 2 0 012 2v9.5z" /><path d="M8 9h8M8 12.5h5" /></svg>
);

/** Icône associée à chaque fonctionnalité (par titre). */
export const featureIcon: Record<string, (p: P) => React.ReactElement> = {
  "Automatisation des positions": IconAuto,
  "Compatibilité MetaTrader 5": IconPlug,
  "Analyse automatique du marché": IconScan,
  "Détection des opportunités": IconTarget,
  "Analyse technique": IconCandles,
  "Analyse de tendance": IconTrend,
  "Gestion du risque": IconShield,
  "Stratégies adaptées au GOLD": IconLayers,
};

/** Pictogramme Discord (marque de Discord Inc., utilisé uniquement pour signaler un lien vers Discord). */
export const DiscordLogo = ({ className = "h-[18px] w-[18px]" }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.6 5.3A17 17 0 0015.4 4l-.5 1a15.7 15.7 0 00-5.8 0L8.6 4a17 17 0 00-4.2 1.3C1.7 9.3 1 13.2 1.3 17.1a17 17 0 005.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0011.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 005.2-2.6c.4-4.5-.7-8.4-3.1-11.8zM8.5 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z" />
  </svg>
);
export const IconCard = ({ className }: P) => (
  <svg {...base(className)}><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></svg>
);
export const IconLock = ({ className }: P) => (
  <svg {...base(className)}><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 018 0v2.5" /></svg>
);
