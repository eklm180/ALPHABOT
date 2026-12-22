"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { offers, site } from "@/config/site";
import { Arrow, Check, DiscordLogo, IconCard, IconLock } from "./Icons";

const steps = [
  { t: "Choisissez votre offre", d: "Sélectionnez la formule qui vous convient ci-contre." },
  { t: "Payez en ligne ou sur Discord", d: "Paiement par carte sur une page sécurisée, ou finalisation avec l'équipe sur Discord." },
  { t: "Installation accompagnée", d: "Rejoignez le serveur Discord : vous recevez le bot, et on vous aide à l'installer si besoin." },
];

export function Checkout() {
  const [sel, setSel] = useState(offers.find((o) => o.highlight)?.id ?? offers[0].id);
  const [accepted, setAccepted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Offre présélectionnée depuis l'URL (?offre=…)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("offre");
    if (q && offers.some((o) => o.id === q)) setSel(q);
  }, []);

  const offer = offers.find((o) => o.id === sel)!;
  const price = offer.price !== null ? `${offer.price.toLocaleString("fr-FR")} ${offer.currency}${offer.period ? ` / ${offer.period}` : ""}` : "Communiqué sur Discord";
  const recap = `Bonjour, je souhaite commander ALPHA IA — offre ${offer.name}${offer.price !== null ? ` (${price})` : ""}. J'ai lu l'avertissement sur les risques et les conditions d'utilisation.`;
  const invite = site.contact.discordInvite;

  const copyRecap = async () => {
    try { await navigator.clipboard.writeText(recap); } catch { /* presse-papiers indisponible */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
      {/* ---------- Choix de l'offre ---------- */}
      <div>
        <p className="eyebrow">Étape 1</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">Votre offre</h2>
        <div role="radiogroup" aria-label="Offre" className="mt-6 grid gap-3">
          {offers.map((o) => {
            const on = o.id === sel;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setSel(o.id)}
                className={`card group flex items-center gap-5 p-5 text-left transition-all sm:p-6 ${on ? "!border-gold-400/70 shadow-[0_0_0_1px_rgba(212,168,83,.35),0_20px_50px_-30px_rgba(212,168,83,.8)]" : "hover:!border-white/20"}`}
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-gold-400 bg-gold-400 text-black" : "border-white/25"}`}>
                  {on && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xl font-semibold tracking-tight text-white">{o.name}</span>
                    {o.highlight && <span className="badge bg-gold-400 text-black">Recommandée</span>}
                  </span>
                  <span className="mt-1 block text-sm text-mute">{o.items[1]}</span>
                </span>
                <span className="text-right font-mono text-sm text-white/80">
                  {o.price !== null ? `${o.price.toLocaleString("fr-FR")} ${o.currency}` : "Sur Discord"}
                </span>
              </button>
            );
          })}
        </div>

        <ol className="mt-10 grid gap-4">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-xs ${i === 0 ? "border-gold-400 text-gold-300" : "border-white/15 text-white/50"}`}>0{i + 1}</span>
              <div>
                <p className="font-semibold text-white">{s.t}</p>
                <p className="mt-0.5 text-sm text-mute">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* ---------- Récapitulatif ---------- */}
      <aside className="card p-6 sm:p-8 lg:sticky lg:top-32">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/45">Récapitulatif</p>
        <AnimatePresence mode="wait">
          <motion.div key={offer.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-display text-3xl font-semibold tracking-tight text-white">{offer.name}</p>
              <p className="font-mono text-sm text-gold-300">{price}</p>
            </div>
            <ul className="mt-5 grid gap-2.5 border-t border-white/[0.08] pt-5 text-sm">
              {offer.items.map((it) => (
                <li key={it} className="flex gap-3 text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300"><Check className="h-3 w-3" /></span>
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <label className="mt-6 flex cursor-pointer gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm leading-relaxed text-mute">
          <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#d4a853]" />
          <span>
            J&apos;ai compris que le trading comporte un risque élevé de perte en capital, qu&apos;ALPHA IA ne garantit aucun gain, et j&apos;accepte les{" "}
            <Link href="/conditions" className="text-white underline underline-offset-4">conditions d&apos;utilisation</Link>.
          </span>
        </label>

        {/* ---------- Paiement ---------- */}
        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-black/30 p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold text-white"><IconCard className="h-4 w-4 text-gold-300" />Paiement en ligne</p>
            <p className="flex items-center gap-1.5 text-xs text-mute"><IconLock className="h-3.5 w-3.5" />Sécurisé par Stripe</p>
          </div>
          {offer.paymentLink ? (
            <a
              href={accepted ? offer.paymentLink : undefined}
              aria-disabled={!accepted}
              className={`btn-gold mt-4 w-full ${accepted ? "" : "pointer-events-none opacity-40"}`}
            >
              <IconLock className="h-4 w-4" />Payer {offer.price !== null ? price : ""} par carte<Arrow />
            </a>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-3 text-center text-sm text-mute">
              Paiement par carte bientôt disponible pour cette offre. En attendant, finalisez sur Discord.
            </div>
          )}
          {offer.paymentLink && <p className="mt-3 text-[11px] leading-relaxed text-mute/80">
            Vous êtes redirigé vers la page de paiement sécurisée de Stripe. Aucune donnée bancaire n&apos;est saisie ni conservée sur ce site.
          </p>}
        </div>

        <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-white/35">
          <span className="h-px flex-1 bg-white/10" />ou<span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid gap-3">
          {invite ? (
            <a
              href={accepted ? invite : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!accepted}
              onClick={() => { if (accepted) copyRecap(); }}
              className={`btn w-full text-white transition-all ${accepted ? "bg-[#5865F2] shadow-[0_10px_30px_-12px_rgba(88,101,242,.9)] hover:-translate-y-px hover:bg-[#4752c4]" : "pointer-events-none bg-[#5865F2]/30 text-white/50"}`}
            >
              <DiscordLogo />Commander sur Discord<Arrow />
            </a>
          ) : (
            <p className="text-sm text-mute">Contactez {site.contact.discordUser} sur Discord pour finaliser.</p>
          )}
          <button type="button" onClick={copyRecap} className="btn-line btn-sm w-full">
            {copied ? <><Check className="h-4 w-4" />Récapitulatif copié</> : "Copier le récapitulatif de commande"}
          </button>
        </div>
        {!accepted && <p className="mt-3 text-center text-xs text-mute">Cochez la case ci-dessus pour continuer.</p>}
        <p className="mt-5 text-xs leading-relaxed text-mute/80">
          Après votre paiement, rejoignez le serveur Discord pour recevoir le bot. Besoin d&apos;aide pour l&apos;installation ? On vous accompagne.
        </p>
      </aside>
    </div>
  );
}
