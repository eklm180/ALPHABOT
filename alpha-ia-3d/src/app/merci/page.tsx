import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { InstallHelp } from "@/components/InstallHelp";
import { Arrow, Check, DiscordLogo } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Merci pour votre commande",
  description: "Prochaines étapes après votre paiement ALPHA IA : rejoindre le serveur Discord pour recevoir le bot et l'aide à l'installation.",
  robots: { index: false },
};

const next = [
  { t: "Rejoignez le serveur Discord", d: "Utilisez le bouton ci-dessous pour rejoindre le serveur ALPHA IA." },
  { t: "Ouvrez un ticket", d: "Indiquez l'adresse email utilisée pour le paiement afin que nous retrouvions votre commande." },
  { t: "Recevez et installez le bot", d: "Nous vous envoyons le bot et le guide, et nous vous aidons à l'installer si besoin." },
];

/** Page de retour après paiement (à définir comme « page de confirmation » du lien de paiement Stripe). */
export default function MerciPage() {
  const invite = site.contact.discordInvite;
  return (
    <section className="pb-24 pt-16 sm:pt-20">
      <div className="container-site max-w-4xl">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/30"><Check className="h-7 w-7" /></span>
        <h1 className="h-display mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)]">Merci pour votre commande.</h1>
        <p className="lead mt-5 max-w-2xl">Votre paiement a été transmis à notre prestataire. Un reçu vous est envoyé par email. Voici la suite pour recevoir ALPHA IA.</p>
        <ol className="mt-12 grid gap-4">
          {next.map((s, i) => (
            <li key={s.t} className="card flex gap-5 p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-400/60 font-mono text-sm text-gold-300">0{i + 1}</span>
              <div>
                <p className="text-lg font-semibold text-white">{s.t}</p>
                <p className="mt-1 text-mute">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          {invite && (
            <a href={invite} target="_blank" rel="noopener noreferrer" className="btn bg-[#5865F2] text-white hover:bg-[#4752c4]"><DiscordLogo />Rejoindre le serveur Discord<Arrow /></a>
          )}
          <Link href="/" className="btn-line">Retour à l&apos;accueil</Link>
        </div>
        <div className="mt-20"><InstallHelp compact /></div>
      </div>
    </section>
  );
}
