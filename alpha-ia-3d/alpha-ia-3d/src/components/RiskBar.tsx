import Link from "next/link";

/** Bandeau permanent d'avertissement sur les risques. */
export function RiskBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-[55] flex h-9 items-center justify-center border-b border-white/[0.08] bg-black px-4 text-center text-xs text-mute">
      <p className="truncate">
        Le trading comporte un risque élevé de perte en capital.{" "}
        <Link href="/conditions#risques" className="text-white underline underline-offset-2 hover:text-gold-300">En savoir plus</Link>
      </p>
    </div>
  );
}
