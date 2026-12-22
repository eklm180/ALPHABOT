# ALPHA IA — site officiel (version immersive 3D)

Site de présentation du bot de trading algorithmique **ALPHA IA**, dédié au GOLD (XAUUSD) sur MetaTrader 5.

**Stack :** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · three.js · widgets TradingView.

Cette version ouvre l'accueil sur un hero 3D : un ordinateur portable en aluminium (three.js) dont l'écran
s'ouvre au défilement et affiche une interface de trading d'illustration (aucun cours réel), avant de venir au centre, rejoint par un smartphone 3D affichant une application ALPHA IA (jauges, tendance ; illustration).
L'accueil est ensuite organisé comme un site fintech : points clés, fonctionnement, fonctionnalités, marché en direct,
performances, offres, FAQ, fondateur et contact.

Le code 3D est dans `src/components/three/` : `Laptop3D.tsx` (la scène, l'écran dessiné et les positions clés
dans le tableau `KEYS`) et `Hero3D.tsx` (textes et boutons du hero).

Les pages intérieures ont aussi leur objet 3D, défini dans `Scene3D.tsx` et choisi par la propriété
`visual` de `PageHero` : `ingot` (Le bot), `globe` (Marché du GOLD), `coin` (Performances), `stack` (Offres).

---

## 1. Structure

```
alpha-ia/
├── src/
│   ├── config/site.ts          ← TOUT LE CONTENU MODIFIABLE (textes, prix, liens, fondateur, fonctionnalités)
│   ├── app/                    Pages
│   │   ├── page.tsx            Accueil (hero, marché, projet, bot, fondateur, appel à l'action)
│   │   ├── bot/                Le bot : disponible / en développement / mise en route
│   │   ├── marche/             Graphique XAUUSD en direct, tendances, volatilité, horaires
│   │   ├── performances/       Statistiques calculées depuis l'historique MT5
│   │   ├── offres/             Abonnements + FAQ commerciale
│   │   ├── fondateur/          Présentation du fondateur
│   │   ├── contact/            Discord, email, formulaire, réseaux
│   │   ├── conditions/         Conditions d'utilisation, risques, mentions légales
│   │   ├── layout.tsx          Structure commune (bandeau risques, menu, pied de page)
│   │   └── globals.css         Styles globaux et composants Tailwind
│   ├── components/             Composants (menu, particules, graphiques, formulaire…)
│   └── lib/                    Calcul des statistiques, horaires de marché, formats
├── data/trades.json            Historique des trades (vide par défaut, rempli par l'import MT5)
├── mql5/ExportHistoryALPHA.mq5 Script MetaTrader 5 qui exporte l'historique en CSV
├── scripts/import-mt5.mjs      Convertit l'export CSV en data/trades.json
└── public/                     Photo du fondateur, icône
```

---

## 2. Personnaliser

Tout se règle dans **`src/config/site.ts`** :

| Élément | Où |
|---|---|
| Lien d'invitation Discord, email, formulaire | `site.contact` |
| Réseaux sociaux | `site.socials` |
| Statut des fonctionnalités | `features` → `status: "disponible"` ou `"en-developpement"` |
| Prix des offres | `offers` → `price: 49` (ou `null` = « Tarif communiqué sur Discord ») |
| Fondateur (nom, photo, textes) | `founder` (photo : remplacez `public/fondateur.png`) |
| Mentions légales | `legal` |

Une valeur vide (`""`) masque l'élément : aucun lien n'est inventé.

**Formulaire de contact** — trois modes automatiques :
1. `formEndpoint` renseigné (ex. Formspree, gratuit) → envoi direct ;
2. sinon `email` renseigné → ouverture de la messagerie du visiteur ;
3. sinon → le message est préparé et copié pour être envoyé sur Discord.

---

## Activer le paiement par carte (Stripe)

Le paiement en ligne passe par des **liens de paiement Stripe** : aucune donnée bancaire ne transite par le site.

1. Créez un compte sur https://stripe.com et activez-le (identité, compte bancaire).
2. Dans le tableau de bord : **Catalogue de produits** → créez un produit par offre (Mensuelle, Trimestrielle, VIP) avec son prix.
3. **Liens de paiement** → créez un lien par produit. Dans « Après le paiement », choisissez
   « Ne pas afficher la page de confirmation » → « Rediriger vers votre site » et indiquez
   `https://VOTRE-SITE/merci`.
4. Collez chaque lien dans `paymentLink` de l'offre correspondante (`src/config/site.ts`), et renseignez `price`.
5. Redéployez : le bouton « Payer par carte » apparaît sur la page **Commander**.

Tant qu'un lien est vide, la page indique que le paiement par carte n'est pas encore disponible et propose Discord.

## 3. Publier vos performances réelles

La page Performances reste en état « Résultats vérifiés en préparation » tant que `data/trades.json` est vide.

1. Dans MetaTrader 5 : **Fichier → Ouvrir le dossier des données → MQL5 → Scripts**, copiez `mql5/ExportHistoryALPHA.mq5`.
2. Ouvrez-le dans MetaEditor et compilez (**F7**).
3. Dans MT5, glissez le script **ExportHistoryALPHA** sur un graphique, choisissez la date de départ, validez.
4. Récupérez `MQL5/Files/alpha_history.csv`.
5. Dans le projet :
   ```bash
   npm run import:mt5 -- chemin/vers/alpha_history.csv --symbol=XAUUSD
   ```
   Ajoutez `--magic=123456` pour ne garder que les trades du bot (son magic number).
6. Commitez `data/trades.json` : Vercel redéploie et toutes les statistiques sont recalculées
   (résultat net, taux de réussite, drawdown, profit factor, courbe de capital, résultats mensuels, historique).

Pour un relevé vérifié par un tiers (Myfxbook, FXBlue), renseignez `site.verifiedStatementUrl`.

---

## 4. Lancer en local

Prérequis : **Node.js 18.18 ou plus** (20 ou 22 recommandé).

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000.

Vérifier la version de production :

```bash
npm run build
npm start
```

---

## 5. Mettre en ligne gratuitement avec Vercel

1. Créez un dépôt GitHub (ex. `alpha-ia`) et envoyez-y **le contenu** du dossier `alpha-ia`
   (`package.json` doit être à la racine du dépôt). Le `.gitignore` exclut déjà `node_modules` et `.next`.
   ```bash
   cd alpha-ia
   git init
   git add .
   git commit -m "Site ALPHA IA"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/alpha-ia.git
   git push -u origin main
   ```
2. Sur **vercel.com** : **Add New… → Project → Import** le dépôt.
3. Vercel détecte **Next.js** automatiquement : ne changez rien, cliquez sur **Deploy**.
4. Une fois en ligne, renseignez `site.url` dans `src/config/site.ts` avec l'adresse définitive
   (active le sitemap et les balises de partage), puis poussez la modification.

Chaque `git push` redéploie le site.

---

## 6. Points techniques

- **Aucune donnée simulée.** Le cours du GOLD et les tendances viennent des widgets officiels TradingView ;
  si TradingView ne charge pas, un message l'indique. Le graphique de l'accueil est étiqueté « Illustration ».
- **Performances** calculées au moment du build à partir de `data/trades.json` uniquement.
- **Horaires de marché** calculés en direct dans le fuseau du visiteur (heure d'été incluse).
- **Performance** : pages statiques, polices auto-hébergées, particules en Canvas mises en pause hors écran,
  animations désactivées si le visiteur demande moins d'animations.
- **Sécurité** : en-têtes de sécurité (`next.config.mjs`), aucun secret dans le code, pot de miel anti-spam sur le formulaire.
- **Accessibilité** : HTML sémantique, navigation clavier, lien d'évitement, contrastes adaptés.

---

## 7. Avertissement

Le trading comporte un risque élevé de perte en capital. Le site l'indique sur chaque page.
Faites relire les conditions d'utilisation par un professionnel du droit et vérifiez la réglementation
applicable à la vente d'outils de trading dans votre pays avant de commercialiser les offres.
