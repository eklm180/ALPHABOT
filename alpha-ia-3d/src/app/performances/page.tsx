import type { Metadata } from "next";
import Link from "next/link";
import { computeStats } from "@/lib/stats";
import { site } from "@/config/site";
import { dateTime, money, monthLabel, pct, signedMoney } from "@/lib/format";
import { PageHero } from "@/components/PageHero";
import { DataPipeline } from "@/components/fx/DataPipeline";
import { Reveal } from "@/components/Reveal";
import { EquityChart } from "@/components/perf/EquityChart";
import { TradesTable } from "@/components/perf/TradesTable";

export const metadata: Metadata = {
  title: "Performances",
  description: "Performances d'ALPHA IA calculées à partir de l'historique réel du compte MetaTrader 5.",
};

export default function PerformancesPage() {
  const s = computeStats();
  const cur = s.currency;

  return (
    <>
      <PageHero art={<DataPipeline />}
        eyebrow="Performances & transparence"
        title="Les chiffres, rien que les chiffres"
        lead="Toutes les statistiques de cette page sont calculées automatiquement à partir de l'historique réel exporté de MetaTrader 5. Aucune performance n'est saisie à la main ni simulée."
      />

      {!s.hasData ? <EmptyState /> : (
        <>
          <section className="pb-16">
            <div className="container-site">
              <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
                <span><span className="text-champagne">Source :</span> {s.source}</span>
                <span><span className="text-champagne">Période :</span> {dateTime(s.firstDate).slice(0, 10)} → {dateTime(s.lastDate).slice(0, 10)}</span>
                {s.generatedAt && <span><span className="text-champagne">Mise à jour :</span> {new Date(s.generatedAt).toLocaleDateString("fr-FR")}</span>}
                {site.verifiedStatementUrl && (
                  <a href={site.verifiedStatementUrl} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">
                    Relevé vérifié par un tiers ↗
                  </a>
                )}
              </Reveal>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Résultat net", signedMoney(s.net, cur), s.net >= 0 ? "text-emerald-300" : "text-rose-300"],
                  ["Trades clôturés", s.totalTrades.toLocaleString("fr-FR"), "text-white"],
                  ["Taux de réussite", pct(s.winRate), "text-white"],
                  ["Drawdown maximal", s.maxDrawdownPct !== null ? `${pct(s.maxDrawdownPct)} · ${money(s.maxDrawdownAbs, cur)}` : money(s.maxDrawdownAbs, cur), "text-rose-200"],
                ].map(([k, v, c], i) => (
                  <Reveal key={k} delay={i * 0.06} className="card p-6">
                    <p className="text-sm text-mute">{k}</p>
                    <p className={`mt-3 font-display font-bold tracking-tight text-3xl ${c}`}>{v}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal className="card mt-6 p-5 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display font-bold tracking-tight text-3xl text-white">Courbe de capital</h2>
                  <p className="text-xs text-mute">Balance après chaque trade, dépôts et retraits inclus</p>
                </div>
                <div className="mt-6"><EquityChart points={s.curve} currency={cur} /></div>
              </Reveal>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
                <Reveal className="card p-6 sm:p-8">
                  <h2 className="font-display font-bold tracking-tight text-3xl text-white">Gagnants & perdants</h2>
                  <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white/[0.05]" aria-hidden>
                    <div className="bg-emerald-400/80" style={{ width: `${(s.wins / s.totalTrades) * 100}%` }} />
                    <div className="bg-rose-400/80" style={{ width: `${(s.losses / s.totalTrades) * 100}%` }} />
                  </div>
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                    {[
                      ["Gagnants", `${s.wins}`],
                      ["Perdants", `${s.losses}`],
                      ["Gain moyen", signedMoney(s.avgWin, cur)],
                      ["Perte moyenne", signedMoney(s.avgLoss, cur)],
                      ["Meilleur trade", signedMoney(s.best, cur)],
                      ["Pire trade", signedMoney(s.worst, cur)],
                      ["Profit factor", s.profitFactor !== null ? s.profitFactor.toFixed(2).replace(".", ",") : "—"],
                      ["À l'équilibre", `${s.breakeven}`],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-mute">{k}</dt>
                        <dd className="mt-1 font-mono text-champagne">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>

                <Reveal className="card p-6 sm:p-8">
                  <h2 className="font-display font-bold tracking-tight text-3xl text-white">Résultats mensuels</h2>
                  <MonthlyBars monthly={s.monthly} currency={cur} />
                </Reveal>
              </div>
            </div>
          </section>

          <section className="pb-16">
            <div className="container-site">
              <Reveal><h2 className="font-display font-bold tracking-tight text-4xl text-white">Historique des trades</h2></Reveal>
              <Reveal className="mt-6"><TradesTable trades={s.trades} currency={cur} /></Reveal>
              <p className="mt-6 text-xs leading-relaxed text-mute/80">
                Heures affichées dans le fuseau du serveur du courtier. Résultat net = profit + commissions + swaps.
                Le drawdown est calculé sur la balance (positions clôturées). Les performances passées ne préjugent pas des
                performances futures.
              </p>
            </div>
          </section>
        </>
      )}
    </>
  );
}

function MonthlyBars({ monthly, currency }: { monthly: ReturnType<typeof computeStats>["monthly"]; currency: string }) {
  const maxAbs = Math.max(1, ...monthly.map((m) => Math.abs(m.profit)));
  return (
    <ul className="mt-6 grid gap-3">
      {monthly.slice(-12).map((m) => (
        <li key={m.month} className="grid grid-cols-[84px_1fr_auto] items-center gap-3 text-sm">
          <span className="text-mute">{monthLabel(m.month)}</span>
          <div className="relative h-6 rounded bg-white/[0.04]">
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
            <div
              className={`absolute inset-y-1 rounded ${m.profit >= 0 ? "bg-emerald-400/70" : "bg-rose-400/70"}`}
              style={m.profit >= 0
                ? { left: "50%", width: `${(m.profit / maxAbs) * 50}%` }
                : { right: "50%", width: `${(Math.abs(m.profit) / maxAbs) * 50}%` }}
            />
          </div>
          <span className={`text-right font-mono text-xs ${m.profit >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
            {signedMoney(m.profit, currency)}{m.returnPct !== null ? ` · ${m.returnPct >= 0 ? "+" : ""}${pct(m.returnPct)}` : ""}
          </span>
        </li>
      ))}
      {monthly.length > 12 && <li className="text-xs text-mute">12 derniers mois affichés.</li>}
    </ul>
  );
}

function EmptyState() {
  return (
    <section className="pb-24">
      <div className="container-site">
        <Reveal className="card mx-auto max-w-3xl p-8 text-center sm:p-14">
          <div aria-hidden className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold-300/40 font-display font-bold tracking-tight text-3xl text-white">α</div>
          <h2 className="mt-8 font-display font-bold tracking-tight text-4xl text-white">Résultats vérifiés en préparation</h2>
          <p className="lead mx-auto mt-4 max-w-xl">
            Nous publierons ici l&apos;historique complet des trades, la courbe de capital, le drawdown et les résultats
            mensuels, calculés directement à partir du compte MetaTrader 5. Plutôt que d&apos;afficher des chiffres
            invérifiables, nous préférons attendre des données réelles.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact?sujet=informations" className="btn-gold">Être informé de la publication</Link>
            <Link href="/bot" className="btn-line">Découvrir le bot</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
