import type { Metadata } from "next";
import Link from "next/link";
import { salesFaq } from "@/config/site";
import { OfferSelector } from "@/components/OfferSelector";
import { TrialSection } from "@/components/TrialSection";
import { Reveal } from "@/components/Reveal";
import { Plus } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Offres",
  description: "Abonnements ALPHA IA : offre mensuelle, trimestrielle et VIP. Commande via Discord.",
};

export default function OffresPage() {
  return (
    <>
      <h1 className="sr-only">Offres ALPHA IA</h1>
      <OfferSelector />

      <section className="pb-24">
        <div className="container-site">
          <div className="mt-10"><TrialSection /></div>
          <p className="mt-6 hidden font-mono text-xs uppercase tracking-[0.14em] text-white/45 min-[900px]:block">Survolez un panneau pour l&apos;ouvrir</p>
          <Reveal className="mt-10 rounded-2xl border border-gold-300/20 bg-gold-300/[0.04] p-6 text-sm leading-relaxed text-mute">
            <strong className="text-white">Avant de vous abonner :</strong> le trading du GOLD comporte un risque élevé de
            perte en capital, pouvant aller jusqu&apos;à la totalité des sommes investies. ALPHA IA ne garantit aucun gain et ne
            constitue pas un conseil en investissement. Consultez nos{" "}
            <Link href="/conditions" className="text-white underline underline-offset-4">conditions d&apos;utilisation</Link>.
          </Reveal>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="FAQ" title="Questions fréquentes" lead="Une autre question ? Écrivez-nous, nous répondons sur Discord." />
          <div className="grid gap-3">
            {salesFaq.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="card group p-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display font-semibold tracking-tight text-xl text-white">
                    {f.q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-white/70 transition-all duration-300 group-open:rotate-45 group-open:border-gold-400/50 group-open:text-gold-300" aria-hidden><Plus className="h-4 w-4" /></span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-mute">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
