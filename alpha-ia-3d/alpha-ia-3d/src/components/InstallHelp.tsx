import { site } from "@/config/site";
import { Arrow, DiscordLogo, IconTerminal, IconMessage, IconUser } from "./Icons";

/** Encadré « Aide à l'installation » : renvoie vers le serveur Discord. */
export function InstallHelp({ compact = false }: { compact?: boolean }) {
  const invite = site.contact.discordInvite;
  const points = [
    { I: IconTerminal, t: "Installation sur MetaTrader 5", d: "Nous vous guidons pas à pas pour installer et activer le bot." },
    { I: IconUser, t: "Choix du courtier et du compte", d: "Réponses à vos questions sur le compte MT5 et le symbole XAUUSD." },
    { I: IconMessage, t: "Suivi après l'activation", d: "Un souci ou une question plus tard ? Ouvrez un ticket, on vous répond." },
  ];
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#5865F2]/30 p-7 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 100% at 100% 0%, rgba(88,101,242,.22), transparent 60%), linear-gradient(180deg,#111114,#09090b)" }} />
      <div className={`relative grid gap-8 ${compact ? "" : "lg:grid-cols-[1fr_1.1fr] lg:items-center"}`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#5865F2]/15 px-3 py-1 text-xs font-medium text-[#c5caff] ring-1 ring-inset ring-[#5865F2]/35">
            <DiscordLogo className="h-3.5 w-3.5" />Aide à l&apos;installation
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
            Vous ne savez pas installer le bot ? On le fait avec vous.
          </h2>
          <p className="mt-4 max-w-lg text-mute">
            Rejoignez notre serveur Discord et ouvrez un ticket « Installation » : un membre de l&apos;équipe vous accompagne jusqu&apos;à ce que le bot tourne sur votre compte.
          </p>
          {invite && (
            <a href={invite} target="_blank" rel="noopener noreferrer" className="btn mt-7 bg-[#5865F2] text-white shadow-[0_10px_30px_-12px_rgba(88,101,242,.9)] hover:-translate-y-px hover:bg-[#4752c4]">
              <DiscordLogo />Rejoindre le serveur Discord<Arrow />
            </a>
          )}
        </div>
        <ul className="grid gap-3">
          {points.map((p) => (
            <li key={p.t} className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#5865F2]/15 text-[#c5caff] ring-1 ring-inset ring-[#5865F2]/30"><p.I className="h-5 w-5" /></span>
              <div>
                <p className="font-semibold text-white">{p.t}</p>
                <p className="mt-0.5 text-sm text-mute">{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
