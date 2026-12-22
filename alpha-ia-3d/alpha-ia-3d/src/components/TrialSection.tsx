import { site } from "@/config/site";
import { Arrow, Check, IconTerminal } from "./Icons";

/** Encart « Essai gratuit » : renvoie vers l'application AlphaBOT (démo). */
export function TrialSection() {
  const t = site.trial;
  if (!t.url) return null;
  const steps = [
    "Créez votre compte avec une adresse e-mail",
    `Accédez au terminal complet pendant ${t.days} jours`,
    "Choisissez ensuite la formule qui vous convient",
  ];
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 p-7 sm:p-12">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(212,168,83,.18), transparent 60%), linear-gradient(180deg,#121214,#09090b)" }} />
      <div className="relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-medium text-gold-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.9)]" aria-hidden />Essai gratuit · {t.days} jours
          </span>
          <h2 className="h-display mt-5 text-[clamp(2rem,4.2vw,3.4rem)]">Testez l&apos;application avant de vous engager.</h2>
          <p className="mt-4 max-w-xl text-lg text-mute">
            Ouvrez votre compte sur AlphaBOT, notre terminal de pilotage de bots, et explorez-le librement pendant {t.days} jours : graphiques, cerveau du bot, backtest et journal en direct.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={t.url} className="btn-gold"><IconTerminal className="h-4 w-4" />Commencer l&apos;essai gratuit<Arrow /></a>
            {t.loginUrl && <a href={t.loginUrl} className="btn-line">J&apos;ai déjà un compte</a>}
          </div>
          <p className="mt-4 text-xs text-mute/80">L&apos;essai se déroule en mode démo, sur des marchés simulés : aucun ordre réel n&apos;est passé et aucun moyen de paiement n&apos;est demandé.</p>
        </div>
        <ol className="grid gap-3">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-black/30 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-400/60 font-mono text-sm text-gold-300">0{i + 1}</span>
              <span className="text-white/85">{s}</span>
              {i === 2 && <Check className="ml-auto h-4 w-4 text-gold-300" />}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
