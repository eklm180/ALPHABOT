import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SessionClock } from "@/components/SessionClock";
import { GoldCharts } from "@/components/GoldCharts";
import { GoldHorizons } from "@/components/GoldHorizons";

export const metadata: Metadata = {
  title: "Le marché du GOLD",
  description: "Graphique XAUUSD en direct, tendances, volatilité et horaires du marché de l'or.",
};

const drivers = [
  { t: "Le dollar américain", d: "L'or étant coté en USD, un dollar fort tend à peser sur son prix, et inversement." },
  { t: "Les taux d'intérêt", d: "L'or ne verse pas d'intérêts : quand les taux réels montent, il devient moins attractif." },
  { t: "L'inflation", d: "Les chiffres d'inflation (CPI) font souvent bouger l'or, perçu comme une protection." },
  { t: "Les banques centrales", d: "Les décisions de la Réserve fédérale (FOMC) provoquent fréquemment de forts mouvements." },
  { t: "L'emploi américain", d: "La publication de l'emploi (NFP), le premier vendredi du mois, est un moment très volatil." },
  { t: "La géopolitique", d: "Tensions et crises renforcent le rôle de valeur refuge de l'or." },
];

export default function MarchePage() {
  return (
    <>
      <PageHero visual="globe" visualCaption="Sydney · Tokyo · Londres · New York : les quatre grandes sessions du marché."
        eyebrow="Le marché du GOLD"
        title="XAU/USD, en direct"
        lead="Le cours de l'or face au dollar, fourni en temps réel par TradingView lorsque la source le permet. Aucune donnée n'est simulée sur cette page."
      />

      <section className="pb-24">
        <div className="container-site">
          <GoldCharts />
          <div className="mt-6"><GoldHorizons /></div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            eyebrow="Volatilité"
            title="Un marché nerveux"
            lead="La volatilité mesure l'ampleur des variations de prix. Sur l'or, elle peut être forte : une opportunité pour une stratégie disciplinée, un danger sans gestion du risque. Elle est souvent maximale pendant le chevauchement des sessions de Londres et de New York, et autour des annonces économiques."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {drivers.map((d, i) => (
              <Reveal key={d.t} delay={(i % 2) * 0.08} className="card card-spot card-lift p-6">
                <h3 className="font-display font-bold tracking-tight text-xl text-white">{d.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{d.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site">
          <SectionHeading
            eyebrow="Horaires de marché"
            title="Quand le GOLD bouge"
            lead="Le marché de l'or s'échange presque 24 h sur 24 en semaine. Son activité suit le relais des grandes places financières : Sydney, Tokyo, Londres puis New York."
          />
          <Reveal className="mt-12"><SessionClock /></Reveal>
        </div>
      </section>
    </>
  );
}
