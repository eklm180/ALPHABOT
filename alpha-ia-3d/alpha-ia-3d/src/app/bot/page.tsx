import type { Metadata } from "next";
import Link from "next/link";
import { features } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { SetupConsole } from "@/components/fx/SetupConsole";
import { Reveal } from "@/components/Reveal";
import { InstallHelp } from "@/components/InstallHelp";
import { IconBolt, featureIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Le bot",
  description: "Fonctionnalités du bot ALPHA IA : ce qui est disponible aujourd'hui et ce qui est en développement.",
};

const steps = [
  { t: "Un compte MetaTrader 5", d: "Ouvrez un compte chez un courtier qui propose MetaTrader 5 et le symbole XAUUSD." },
  { t: "Activation via Discord", d: "Après votre commande, nous vous fournissons ALPHA IA et la procédure d'installation." },
  { t: "Vos paramètres", d: "Vous définissez le capital alloué et le niveau de risque que vous acceptez." },
  { t: "Exécution automatique", d: "Le bot ouvre, gère et clôture ses positions. Vous pouvez l'arrêter à tout moment." },
];

export default function BotPage() {
  const available = features.filter((f) => f.status === "disponible");
  const inDev = features.filter((f) => f.status === "en-developpement");

  return (
    <>
      <PageHero art={<SetupConsole />}
        eyebrow="Le bot"
        title="L'exécution, automatisée"
        lead="ALPHA IA exécute automatiquement ses positions sur le GOLD dans MetaTrader 5. Voici, sans exagération, ce qui fonctionne aujourd'hui et ce qui est en cours de construction."
      />

      <section className="pb-24">
        <div className="container-site">
          <Reveal><p className="eyebrow">Disponible aujourd&apos;hui</p></Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {available.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1} className="card card-spot card-lift p-8">
                <div className="flex items-start justify-between">
                  {(() => { const FI = featureIcon[f.title] ?? IconBolt; return <span className="icon-tile !h-14 !w-14 !rounded-2xl"><FI className="h-6 w-6" /></span>; })()}
                  <span className="badge-ok"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.9)]" aria-hidden />Disponible</span>
                </div>
                <h2 className="mt-8 font-display font-semibold tracking-tight text-4xl text-white">{f.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mute">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site">
          <SectionHeading
            eyebrow="Feuille de route"
            title="En développement"
            lead="Ces fonctionnalités sont en cours de conception. Elles passeront au statut « Disponible » uniquement lorsqu'elles fonctionneront réellement."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inDev.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08} className="card p-7">
                <div className="flex items-start justify-between">
                  {(() => { const FI = featureIcon[f.title] ?? IconBolt; return <span className="icon-tile icon-tile-muted"><FI className="h-5 w-5" /></span>; })()}
                  <span className="badge-dev">En développement</span>
                </div>
                <h3 className="mt-6 font-display font-semibold tracking-tight text-2xl text-white">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-mute">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site">
          <SectionHeading eyebrow="Mise en route" title="Comment démarrer" />
          <ol className="mt-14 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.1} className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-300/40 font-display font-bold tracking-tight text-xl text-white">{i + 1}</span>
                  {i < steps.length - 1 && <span className="hairline hidden flex-1 md:block" aria-hidden />}
                </div>
                <h3 className="mt-6 font-display font-bold tracking-tight text-2xl text-white">{s.t}</h3>
                <p className="mt-2 text-mute">{s.d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-16 flex flex-wrap gap-4">
            <Link href="/commande" className="btn-gold">Commander</Link>
            <Link href="/contact?sujet=informations" className="btn-line">Poser une question</Link>
          </Reveal>
          <Reveal className="mt-20"><InstallHelp /></Reveal>
        </div>
      </section>
    </>
  );
}
