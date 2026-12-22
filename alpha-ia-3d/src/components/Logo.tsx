type Props = { className?: string; withText?: boolean };

/** Monogramme ALPHA IA : un « A » formé d'une ligne de cours ascendante, sur une plaque dorée biseautée. */
export function Logo({ className = "", withText = true }: Props) {
  const id = "alpha-logo-";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0 drop-shadow-[0_4px_12px_rgba(212,168,83,.35)]" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3dca0" />
            <stop offset=".45" stopColor="#d4a853" />
            <stop offset="1" stopColor="#8f6a2a" />
          </linearGradient>
          <linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="11" fill={`url(#${id}g)`} />
        <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" fill="none" stroke={`url(#${id}e)`} />
        <rect x="4.5" y="4.5" width="31" height="31" rx="8" fill="#0b0b0c" />
        {/* Jambes du A */}
        <path d="M11 29L20 10l9 19" fill="none" stroke={`url(#${id}g)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {/* Barre du A en forme de courbe de cours */}
        <path d="M13.6 23.2l3.6-2.4 2.6 1.8 5.2-4.2" fill="none" stroke="#f3dca0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="18.4" r="1.6" fill="#f3dca0" />
      </svg>
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-semibold tracking-[0.06em] text-white">
            ALPHA <span className="bg-gradient-to-b from-[#f3dca0] to-[#c99a42] bg-clip-text text-transparent">IA</span>
          </span>
          <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.28em] text-white/40">Beyond the market</span>
        </span>
      )}
    </span>
  );
}
