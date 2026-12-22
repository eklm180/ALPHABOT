import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";
import { InstallHelp } from "@/components/InstallHelp";

export const metadata: Metadata = {
  title: "Commander",
  description: "Commandez ALPHA IA : choisissez votre offre puis finalisez votre commande sur le serveur Discord.",
};

export default function CommandePage() {
  return (
    <section className="pb-24 pt-16 sm:pt-20">
      <div className="container-site">
        <p className="eyebrow">Commande</p>
        <h1 className="h-display mt-4 text-[clamp(2.6rem,6vw,5rem)]">Commander ALPHA IA</h1>
        <p className="lead mt-5 max-w-2xl">Choisissez votre formule, payez en ligne ou sur Discord, puis rejoignez notre serveur : on vous aide à installer le bot si besoin.</p>
        <div className="mt-14"><Checkout /></div>
        <div className="mt-20"><InstallHelp /></div>
      </div>
    </section>
  );
}
