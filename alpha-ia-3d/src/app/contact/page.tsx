import type { Metadata } from "next";
import { DiscordLogo } from "@/components/Icons";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l'équipe ALPHA IA sur Discord ou via le formulaire.",
};

export default function ContactPage() {
  const { discordUser, discordInvite, email } = site.contact;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons ensemble"
        lead="Une question sur le bot, une commande ou un partenariat ? Nous répondons principalement sur Discord."
      />
      <section className="pb-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="grid content-start gap-4">
            <Reveal className="card p-7">
              <span id="discord" className="absolute -top-32" aria-hidden />
              <p className="eyebrow">Discord</p>
              <p className="mt-4 text-mute">Pour commander une offre ou poser une question, écrivez-nous en message privé.</p>
              <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink-900 px-4 py-3">
                <span className="font-mono text-lg text-white">{discordUser}</span>
                <CopyButton value={discordUser} label="Copier le pseudo Discord" />
              </div>
              {discordInvite && (
                <a href={discordInvite} target="_blank" rel="noopener noreferrer" className="btn mt-5 w-full bg-[#5865F2] text-white hover:bg-[#4752c4]"><DiscordLogo />Rejoindre le serveur Discord</a>
              )}
            </Reveal>

            {email && (
              <Reveal delay={0.08} className="card p-7">
                <p className="eyebrow">Email</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <a href={`mailto:${email}`} className="truncate text-lg text-white underline-offset-4 hover:underline">{email}</a>
                  <CopyButton value={email} label="Copier l'adresse email" />
                </div>
              </Reveal>
            )}

            {site.socials.length > 0 && (
              <Reveal delay={0.12} className="card p-7">
                <p className="eyebrow">Réseaux sociaux</p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {site.socials.map((s) => (
                    <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-line btn-sm">{s.label}</a></li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className="card p-7 sm:p-10">
            <h2 className="font-display font-bold tracking-tight text-4xl text-white">Demande d&apos;informations</h2>
            <p className="mt-3 text-mute">Décrivez votre besoin, nous revenons vers vous rapidement.</p>
            <div className="mt-8"><ContactForm /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
