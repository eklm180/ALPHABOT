import type { Metadata } from "next";
import { legal, site } from "@/config/site";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Conditions d'utilisation, avertissement sur les risques et mentions légales d'ALPHA IA.",
};

/* Modèle de conditions : à adapter à votre situation et à faire relire par un professionnel du droit. */
export default function ConditionsPage() {
  const v = (x: string) => x || "à compléter";
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Conditions d'utilisation" lead={`Dernière mise à jour : ${legal.lastUpdate}`} />
      <section className="pb-24">
        <div className="container-site">
          <article className="prose-legal mx-auto max-w-3xl">
            <div id="risques" className="scroll-mt-32 rounded-2xl border border-gold-300/30 bg-gold-300/[0.05] p-7">
              <h2 className="!mt-0">Avertissement sur les risques</h2>
              <p>
                Le trading de produits financiers, et en particulier du GOLD (XAUUSD) avec effet de levier, comporte un risque
                élevé de perte en capital. Vous pouvez perdre tout ou partie des sommes investies. Les performances passées ne
                préjugent pas des performances futures.
              </p>
              <p>
                {site.name} est un outil d&apos;automatisation de l&apos;exécution. Il ne constitue ni un conseil en investissement, ni
                une recommandation personnalisée, ni une garantie de résultat. N&apos;investissez que des fonds que vous pouvez vous
                permettre de perdre et, en cas de doute, consultez un conseiller financier agréé.
              </p>
            </div>

            <h2>1. Objet</h2>
            <p>
              Les présentes conditions régissent l&apos;accès au site {site.name} et l&apos;utilisation du bot de trading algorithmique
              {` ${site.name}`}, fonctionnant sur la plateforme MetaTrader 5.
            </p>

            <h2>2. Accès au service</h2>
            <p>
              L&apos;accès au bot est accordé pour la durée de l&apos;offre souscrite. Les commandes, le paiement et l&apos;activation
              sont réalisés via Discord. L&apos;utilisateur doit disposer de son propre compte MetaTrader 5 auprès d&apos;un courtier
              de son choix ; {site.name} n&apos;est pas un courtier et ne détient à aucun moment les fonds de l&apos;utilisateur.
            </p>

            <h2>3. Responsabilité de l&apos;utilisateur</h2>
            <ul>
              <li>L&apos;utilisateur reste seul responsable de ses décisions d&apos;investissement et des paramètres qu&apos;il choisit.</li>
              <li>Il garde à tout moment le contrôle de son compte et peut désactiver le bot.</li>
              <li>Il s&apos;assure que l&apos;usage du trading algorithmique est autorisé par son courtier et par la réglementation qui s&apos;applique à lui.</li>
              <li>Il s&apos;engage à ne pas copier, revendre ou redistribuer le bot.</li>
            </ul>

            <h2>4. Limitation de responsabilité</h2>
            <p>
              {site.name} ne garantit aucun résultat. L&apos;éditeur ne saurait être tenu responsable des pertes financières,
              des interruptions de service, des dysfonctionnements de la plateforme MetaTrader 5, du courtier, de la connexion
              internet ou du matériel de l&apos;utilisateur.
            </p>

            <h2>5. Performances publiées</h2>
            <p>
              Les statistiques présentées sur la page Performances sont calculées à partir de l&apos;historique réel d&apos;un compte
              MetaTrader 5. Elles sont fournies à titre d&apos;information et ne préjugent pas des résultats que l&apos;utilisateur
              obtiendra, qui dépendent notamment de son courtier, de son capital et de ses paramètres.
            </p>

            <h2>6. Données de marché</h2>
            <p>
              Les graphiques et cours affichés sur le site sont fournis par TradingView. Ils peuvent être différés selon la
              source et sont présentés à titre informatif.
            </p>

            <h2>7. Données personnelles</h2>
            <p>
              Les informations transmises via le formulaire de contact ou Discord sont utilisées uniquement pour répondre à
              votre demande et gérer votre abonnement. Vous pouvez demander leur suppression à tout moment en nous contactant.
            </p>

            <h2>8. Modification des conditions</h2>
            <p>Ces conditions peuvent évoluer. La version en vigueur est celle publiée sur cette page.</p>

            <h2 id="mentions">Mentions légales</h2>
            <ul>
              <li>Éditeur : {v(legal.editor)}</li>
              <li>Statut : {v(legal.status)}</li>
              <li>Adresse : {v(legal.address)}</li>
              <li>Contact : {v(legal.email)}</li>
              <li>Hébergement : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
