import Link from "next/link";
import Image from "next/image";
import { features, founder, offers, salesFaq } from "@/config/site";
import { computeStats } from "@/lib/stats";
import { pct, signedMoney } from "@/lib/format";
import { Reveal } from "@/components/Reveal";
import { HeroMarket } from "@/components/HeroMarket";
import { ScrollTilt } from "@/components/fx/ScrollTilt";
import { SectionHead } from "@/components/SectionHead";
import { OrderButton } from "@/components/OrderButton";
import { Hero3D } from "@/components/three/Hero3D";
import { Arrow, Check, Plus, IconGold, IconTerminal, IconClock, IconShield, IconUser, IconKey, IconBolt, featureIcon } from "@/components/Icons";
import { PageVisual } from "@/components/three/PageVisual";
import { SetupConsole } from "@/components/fx/SetupConsole";
import { DataPipeline } from "@/components/fx/DataPipeline";
import { ChartDivider } from "@/components/fx/ChartDivider";
import { GoldHorizons } from "@/components/GoldHorizons";
import { TrialSection } from "@/components/TrialSection";

const highlights = [
  { I: IconGold, k: "XAUUSD", t: "Marché", v: "Une seule paire, l'or contre le dollar, pour une stratégie spécialisée." },
  { I: IconTerminal, k: "MetaTrader 5", t: "Plateforme", v: "Exécution sur votre propre compte, chez le courtier de votre choix." },
  { I: IconClock, k: "24 h / 5 j", t: "Disponibilité", v: "Le bot suit le marché pendant toutes ses heures d'ouverture." },
  { I: IconShield, k: "Historique réel", t: "Transparence", v: "Résultats publiés uniquement à partir de l'export MT5 du compte." },
];

const steps = [
  { I: IconUser, t: "Compte MetaTrader 5", d: "Ouvrez un compte chez un courtier proposant XAUUSD. Vos fonds restent sur votre compte, à votre nom." },
  { I: IconKey, t: "Activation", d: "Après votre commande sur Discord, vous recevez le bot et un guide d'installation pas à pas." },
  { I: IconBolt, t: "Exécution automatique", d: "ALPHA IA ouvre, gère et clôture ses positions. Vous gardez la main et pouvez l'arrêter à tout moment." },
];

export default function Home() {
  const s = computeStats();

  return (
    <>
      <Hero3D />

      {/* ===================== POINTS CLÉS ===================== */}
      <section className="relative z-10 -mt-px py-10">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/80 backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal key={h.k} delay={i * 0.06} className="border-white/[0.08] p-7 sm:[&:nth-child(n+3)]:border-t sm:[&:nth-child(even)]:border-l lg:border-l lg:!border-t-0 lg:first:border-l-0">
                <div className="flex items-center justify-between">
                  <span className="icon-tile"><h.I className="h-5 w-5" /></span>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">{h.t}</p>
                </div>
                <p className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">{h.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-mute">{h.v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FONCTIONNEMENT ===================== */}
      <section id="fonctionnement" className="py-28">
        <div className="container-site">
          <SectionHead art={<SetupConsole />} label="Fonctionnement" title="Opérationnel en trois étapes." lead="Un compte MetaTrader 5, une activation, puis le bot prend en charge l'exécution. Aucune configuration technique complexe." />
          <ol className="relative mt-16 grid gap-5 md:grid-cols-3">
            <span aria-hidden className="absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent md:block" />
            {steps.map((st, i) => (
              <Reveal as="li" key={st.t} delay={i * 0.1} className="card card-spot p-8">
                <div className="flex items-center justify-between">
                  <span className="icon-tile relative bg-ink-900"><st.I className="h-5 w-5" /></span>
                  <span className="font-mono text-sm text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">{st.t}</h3>
                <p className="mt-3 leading-relaxed text-mute">{st.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ===================== FONCTIONNALITÉS ===================== */}
      <ChartDivider variant={0} />
      <section id="fonctionnalites" className="py-24">
        <div className="container-site">
          <SectionHead
            label="Fonctionnalités"
            title="Ce qui est prêt, et ce qui arrive."
            lead="Chaque fonctionnalité affiche son statut réel. Rien n'est présenté comme disponible avant d'être développé et testé."
            action={<Link href="/bot" className="btn-white">Détail des fonctionnalités <Arrow /></Link>}
          />
          <div className="mt-16 grid gap-4 lg:grid-cols-4">
            {features.filter((f) => f.status === "disponible").map((f, i) => {
              const FI = featureIcon[f.title] ?? IconBolt;
              return (
                <Reveal key={f.title} delay={i * 0.08} className="card card-spot relative flex min-h-[260px] flex-col justify-between overflow-hidden p-8 lg:col-span-2">
                  <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/[0.12] blur-3xl" />
                  <FI className="pointer-events-none absolute -bottom-6 -right-4 h-44 w-44 text-white/[0.035]" />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="icon-tile !h-14 !w-14 !rounded-2xl"><FI className="h-6 w-6" /></span>
                    <span className="badge-ok"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.9)]" aria-hidden />Disponible</span>
                  </div>
                  <div className="relative mt-10">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{f.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-mute">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 flex items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/45">Feuille de route</p>
            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.filter((f) => f.status !== "disponible").map((f, i) => {
              const FI = featureIcon[f.title] ?? IconBolt;
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="flex gap-4 rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] p-5">
                  <span className="icon-tile icon-tile-muted"><FI className="h-5 w-5" /></span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white/85">{f.title}</h3>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/45">En dév.</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== MARCHÉ EN DIRECT ===================== */}
      <ChartDivider variant={1} />
      <section id="marche" className="py-24">
        <div className="container-site">
          <SectionHead
            label="Marché en direct"
            title="Le GOLD, en temps réel."
            lead="Graphique XAUUSD fourni par TradingView, avec moyenne mobile, volume, RSI, MACD et ATR. Tendances, volatilité et horaires des sessions sur la page dédiée."
            action={<Link href="/marche" className="btn-white">Analyse du marché <Arrow /></Link>}
          />
          <div className="mt-14"><ScrollTilt><HeroMarket /></ScrollTilt></div>
          <div className="mt-6"><GoldHorizons /></div>
        </div>
      </section>

      {/* ===================== PERFORMANCES ===================== */}
      <ChartDivider variant={2} />
      <section id="performances" className="py-24">
        <div className="container-site">
          <SectionHead
            art={<DataPipeline />}
            flip
            label="Performances"
            title="Des chiffres vérifiables, pas des promesses."
            lead="Les statistiques sont calculées automatiquement à partir de l'historique réel du compte MetaTrader 5."
            action={<Link href="/performances" className="btn-white">Page performances <Arrow /></Link>}
          />
          {s.hasData ? (
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Résultat net", signedMoney(s.net, s.currency)],
                ["Trades clôturés", s.totalTrades.toLocaleString("fr-FR")],
                ["Taux de réussite", pct(s.winRate)],
                ["Drawdown maximal", s.maxDrawdownPct !== null ? pct(s.maxDrawdownPct) : signedMoney(-s.maxDrawdownAbs, s.currency)],
              ].map(([k, v], i) => (
                <Reveal key={k} delay={i * 0.06} className="card p-6">
                  <p className="text-sm text-mute">{k}</p>
                  <p className="mt-3 font-display tabular text-4xl font-semibold tracking-tight text-white">{v}</p>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="card mt-14 flex flex-col items-start justify-between gap-6 p-8 sm:p-10 md:flex-row md:items-center">
              <div>
                <span className="badge-dev">En préparation</span>
                <p className="mt-4 max-w-2xl text-xl font-semibold text-white">
                  L&apos;historique vérifié sera publié ici : trades, courbe de capital, drawdown et résultats mensuels.
                </p>
                <p className="mt-2 text-mute">Nous préférons attendre des données réelles plutôt qu&apos;afficher des chiffres invérifiables.</p>
              </div>
              <Link href="/contact?sujet=informations" className="btn-gold shrink-0">Être informé</Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* ===================== OFFRES ===================== */}
      <ChartDivider variant={3} />
      <section id="essai" className="py-16">
        <div className="container-site"><TrialSection /></div>
      </section>

      <section id="offres" className="py-24">
        <div className="container-site">
          <SectionHead visual="stack" label="Offres" title="Choisissez votre accès." lead="Trois formules adaptées à votre usage. La commande et l'activation se font directement sur Discord, avec un interlocuteur réel." action={<Link href="/offres" className="btn-line">Voir les offres en plein écran <Arrow /></Link>} />
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {offers.map((o, i) => (
              <Reveal key={o.id} delay={i * 0.08} className={`card card-spot flex flex-col p-8 ${o.highlight ? "!border-gold-400/60" : ""}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-white">{o.name}</h3>
                  {o.highlight && <span className="badge bg-gold-400 text-black">Recommandée</span>}
                </div>
                <p className="mt-5">
                  {o.price !== null ? (
                    <><span className="font-display text-5xl font-bold tracking-tight text-white">{o.price.toLocaleString("fr-FR")}</span><span className="ml-2 text-mute">{o.currency}{o.period ? ` / ${o.period}` : ""}</span></>
                  ) : (
                    <span className="text-lg font-semibold text-gold-400">Tarif communiqué sur Discord</span>
                  )}
                </p>
                <ul className="mt-6 grid gap-3 border-t border-white/[0.08] pt-6 text-sm">
                  {o.items.map((it) => <li key={it} className="flex gap-3 text-white/85"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300"><Check className="h-3 w-3" /></span>{it}</li>)}
                </ul>
                <div className="mt-auto pt-8"><OrderButton id={o.id} offer={o.name} highlight={o.highlight} /></div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-mute">
            Le trading comporte un risque élevé de perte en capital. ALPHA IA ne garantit aucun gain.{" "}
            <Link href="/conditions" className="text-white underline underline-offset-4">Conditions d&apos;utilisation</Link>
          </p>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <ChartDivider variant={4} />
      <section id="faq" className="py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeadCompact />
          <div className="grid gap-3">
            {salesFaq.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="card group p-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-white">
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

      {/* ===================== FONDATEUR ===================== */}
      <section className="border-t border-white/[0.08] py-28">
        <div className="container-site">
          <Reveal className="card grid items-center gap-10 p-8 sm:p-12 md:grid-cols-[200px_1fr]">
            <Image src={founder.photo} alt={`Photo de ${founder.name}`} width={200} height={200} className="aspect-square w-40 rounded-2xl object-cover md:w-full" />
            <div>
              <p className="eyebrow">Le fondateur</p>
              <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-white">{founder.vision}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <p className="text-mute">{founder.name} · {founder.role}</p>
                <Link href="/fondateur" className="btn-line">Son parcours</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== CONTACT ===================== */}
      <section className="border-t border-white/[0.08] py-28">
        <div className="container-site">
          <Reveal className="relative grid items-center gap-6 overflow-hidden rounded-[28px] border border-gold-400/30 p-10 sm:p-14 lg:grid-cols-[1.2fr_1fr]" >
            <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 90% at 85% 50%, rgba(212,168,83,.18), transparent 60%), linear-gradient(180deg,#121214,#08080a)" }} />
            <div className="relative">
              <p className="eyebrow">Contact</p>
              <h2 className="h-display mt-4 text-[clamp(2.4rem,5.5vw,4.4rem)]">Une question ? Parlons-en.</h2>
              <p className="mt-5 max-w-xl text-lg text-mute">Nous répondons sur Discord à toutes vos questions sur le bot, les offres et les résultats.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact?sujet=informations" className="btn-gold">Demander des informations <Arrow /></Link>
                <Link href="/offres" className="btn-line">Voir les offres</Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[420px]"><PageVisual variant="ingot" compact /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function SectionHeadCompact() {
  return (
    <div>
      <Reveal><p className="eyebrow">FAQ</p></Reveal>
      <h2 className="h-display mt-4 text-[clamp(2.2rem,5vw,4rem)]">Questions fréquentes.</h2>
      <p className="mt-5 text-lg leading-relaxed text-mute">Une autre question ? Écrivez-nous, nous répondons sur Discord.</p>
      <Link href="/contact" className="btn-white mt-6">Nous contacter</Link>
    </div>
  );
}
