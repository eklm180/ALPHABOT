import Link from "next/link";
import { nav, site, RISK_SHORT } from "@/config/site";
import { Logo } from "./Logo";
import { DiscordLogo, IconMessage } from "./Icons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { discordUser, discordInvite, email } = site.contact;
  return (
    <footer className="relative z-[1] mt-32 overflow-hidden border-t border-white/[0.08] bg-[#060607]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">{site.description}</p>
        </div>

        <nav aria-label="Pages">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/50">Navigation</p>
          <ul className="mt-5 grid gap-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link className="text-white/75 transition-colors hover:text-gold-300" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/50">Informations</p>
          <ul className="mt-5 grid gap-3 text-sm">
            <li><Link className="text-white/75 hover:text-gold-300" href="/contact">Contact</Link></li>
            <li><Link className="text-white/75 hover:text-gold-300" href="/conditions">Conditions d&apos;utilisation</Link></li>
            <li><Link className="text-white/75 hover:text-gold-300" href="/conditions#risques">Avertissement sur les risques</Link></li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/50">Nous joindre</p>
          <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#5865F2]/15 text-[#8b93ff] ring-1 ring-inset ring-[#5865F2]/30"><DiscordLogo className="h-5 w-5" /></span>
              <div>
                <p className="text-xs text-mute">Discord du fondateur</p>
                <p className="font-mono text-base text-white">{discordUser}</p>
              </div>
            </div>
            {email && <a href={`mailto:${email}`} className="mt-3 block text-sm text-white/75 hover:text-gold-300">{email}</a>}
            <div className="mt-4 flex flex-wrap gap-2">
              {discordInvite && (
                <a href={discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-sm bg-[#5865F2] text-white hover:bg-[#4752c4]"><DiscordLogo className="h-4 w-4" />Rejoindre le serveur</a>
              )}
              <Link href="/contact" className="btn-line btn-sm"><IconMessage className="h-4 w-4" />Écrire un message</Link>
            </div>
          </div>
        </div>
      </div>


      <div className="relative border-t border-white/[0.08] bg-[#060607]">
        <div className="container-site grid gap-4 py-8 text-xs leading-relaxed text-mute/80 md:grid-cols-[1fr_auto] md:items-start">
          <p className="max-w-4xl">
            <strong className="font-medium text-white/90">Avertissement sur les risques.</strong> {RISK_SHORT} ALPHA IA est un outil
            d&apos;automatisation et ne constitue pas un conseil en investissement. Ne tradez qu&apos;avec des fonds que vous pouvez
            vous permettre de perdre.
          </p>
          <p className="whitespace-nowrap">© {year} {site.name} · {site.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
