"use client";

import { useEffect, useState } from "react";
import { offers, site } from "@/config/site";

const SUBJECTS = [
  { v: "informations", l: "Demande d'informations" },
  { v: "commande", l: "Commande d'une offre" },
  { v: "partenariat", l: "Partenariat" },
  { v: "autre", l: "Autre" },
];

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

/**
 * Formulaire de contact. Trois modes, selon la configuration :
 *  1. site.contact.formEndpoint  → envoi direct (ex. Formspree) ;
 *  2. site.contact.email         → ouverture du logiciel de messagerie ;
 *  3. aucun des deux             → le message est préparé et copié pour être envoyé sur Discord.
 */
export function ContactForm() {
  const { formEndpoint, email, discordUser, discordInvite } = site.contact;
  const mode = formEndpoint ? "endpoint" : email ? "email" : "discord";
  const [subject, setSubject] = useState("informations");
  const [offer, setOffer] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get("sujet");
    if (s && SUBJECTS.some((x) => x.v === s)) setSubject(s);
    const o = p.get("offre");
    if (o && offers.some((x) => x.name === o)) setOffer(o);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // pot de miel anti-robots
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("contact") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name || !contact || message.length < 10) {
      setStatus({ kind: "error", msg: "Merci de remplir votre nom, un moyen de vous répondre et un message d'au moins 10 caractères." });
      return;
    }
    const subjectLabel = SUBJECTS.find((x) => x.v === subject)?.l ?? subject;
    const text = `${subjectLabel}${offer ? ` — offre ${offer}` : ""}\n\nNom : ${name}\nContact : ${contact}\n\n${message}`;

    if (mode === "endpoint") {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, contact, subject: subjectLabel, offer, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus({ kind: "ok", msg: "Message envoyé. Nous vous répondons rapidement." });
        e.currentTarget.reset();
      } catch {
        setStatus({ kind: "error", msg: `L'envoi a échoué. Vous pouvez nous écrire sur Discord : ${discordUser}.` });
      }
      return;
    }

    if (mode === "email") {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`[ALPHA IA] ${subjectLabel}`)}&body=${encodeURIComponent(text)}`;
      setStatus({ kind: "ok", msg: "Votre messagerie s'ouvre avec le message prêt à être envoyé." });
      return;
    }

    try { await navigator.clipboard.writeText(text); } catch { /* indisponible */ }
    setStatus({
      kind: "ok",
      msg: `Message copié. Collez-le dans un message privé Discord à ${discordUser}${discordInvite ? " ou sur notre serveur" : ""}.`,
    });
  }

  const field = "mt-2 w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-base text-champagne placeholder:text-mute/50 transition-colors focus:border-gold-300/60 focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-mute">
          Nom ou pseudo
          <input name="name" required autoComplete="name" className={field} placeholder="Votre nom" />
        </label>
        <label className="text-sm text-mute">
          Email ou Discord pour vous répondre
          <input name="contact" required className={field} placeholder="vous@exemple.com ou pseudo" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-mute">
          Sujet
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={field}>
            {SUBJECTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
          </select>
        </label>
        <label className="text-sm text-mute">
          Offre concernée (facultatif)
          <select value={offer} onChange={(e) => setOffer(e.target.value)} className={field}>
            <option value="">Aucune</option>
            {offers.map((o) => <option key={o.id} value={o.name}>{o.name}</option>)}
          </select>
        </label>
      </div>
      <label className="text-sm text-mute">
        Message
        <textarea name="message" required rows={6} className={`${field} resize-y`} placeholder="Votre question…" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-gold" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Envoi…" : mode === "discord" ? "Préparer le message pour Discord" : "Envoyer le message"}
        </button>
        {mode === "discord" && <p className="text-xs text-mute">Le message sera copié, prêt à coller sur Discord.</p>}
      </div>
      <p role="status" aria-live="polite" className={`min-h-[1.5rem] text-sm ${status.kind === "error" ? "text-rose-300" : "text-emerald-300"}`}>
        {status.msg}
      </p>
    </form>
  );
}
