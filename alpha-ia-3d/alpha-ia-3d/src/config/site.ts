/* ==========================================================================
   CONFIGURATION DU SITE ALPHA IA
   --------------------------------------------------------------------------
   Tout le contenu modifiable est ici : textes, prix, liens, fondateur,
   statut des fonctionnalités. Une valeur vide ("") ou null masque
   proprement l'élément correspondant : aucun lien n'est inventé.
   ========================================================================== */

export type FeatureStatus = "disponible" | "en-developpement";

export const site = {
  name: "ALPHA IA",
  slogan: "BEYOND THE MARKET",
  description:
    "ALPHA IA est un bot de trading algorithmique dédié au GOLD (XAUUSD), qui exécute automatiquement ses positions sur MetaTrader 5.",
  /** Adresse définitive du site (ex. "https://alpha-ia.vercel.app"). Sert au référencement. */
  url: "",

  /* ---------- Contact ---------- */
  /** Essai gratuit : application AlphaBOT (démo sur marchés simulés). Mettre "" pour masquer. */
  trial: {
    days: 2,
    /** Lien de l'application. Par défaut, la copie incluse dans le site (public/alphabot). */
    url: "/alphabot/index.html#inscription",
    loginUrl: "/alphabot/index.html#login",
  },
  contact: {
    /** Nom d'utilisateur Discord du fondateur (affiché avec un bouton « copier »). */
    discordUser: "_eklm_",
    /** Lien d'invitation du serveur Discord ALPHA IA (ex. "https://discord.gg/xxxx"). Vide = non affiché. */
    discordInvite: "https://discord.gg/nodesdev",
    /** Adresse email publique. Vide = non affichée. */
    email: "",
    /**
     * Point d'envoi du formulaire (ex. Formspree : "https://formspree.io/f/xxxxxx").
     * Sans endpoint ni email, le formulaire prépare le message à copier sur Discord.
     */
    formEndpoint: "",
  },

  /** Réseaux sociaux : ajoutez { label: "Instagram", url: "https://..." }. Liste vide = section masquée. */
  socials: [] as { label: string; url: string }[],

  /** Lien vers un relevé vérifié par un tiers (Myfxbook, FXBlue…). Vide = non affiché. */
  verifiedStatementUrl: "",
};

/* ---------- Fonctionnalités du bot ----------
   Passez status à "disponible" uniquement quand la fonctionnalité fonctionne réellement. */
export const features: { title: string; text: string; status: FeatureStatus }[] = [
  {
    title: "Automatisation des positions",
    text: "Le bot ouvre, gère et clôture ses positions automatiquement, sans intervention manuelle.",
    status: "disponible",
  },
  {
    title: "Compatibilité MetaTrader 5",
    text: "ALPHA IA fonctionne directement dans MetaTrader 5, la plateforme utilisée par de nombreux courtiers.",
    status: "disponible",
  },
  {
    title: "Analyse automatique du marché",
    text: "Lecture continue des prix du GOLD pour suivre l'évolution du marché en temps réel.",
    status: "en-developpement",
  },
  {
    title: "Détection des opportunités",
    text: "Repérage des configurations de marché correspondant aux critères de la stratégie.",
    status: "en-developpement",
  },
  {
    title: "Analyse technique",
    text: "Indicateurs et niveaux clés intégrés aux décisions de prise de position.",
    status: "en-developpement",
  },
  {
    title: "Analyse de tendance",
    text: "Identification du sens dominant du marché pour éviter de trader à contre-courant.",
    status: "en-developpement",
  },
  {
    title: "Gestion du risque",
    text: "Stop loss, take profit et taille de position calculés selon le capital et le risque défini.",
    status: "en-developpement",
  },
  {
    title: "Stratégies adaptées au GOLD",
    text: "Paramètres pensés pour la volatilité et les horaires propres au XAUUSD.",
    status: "en-developpement",
  },
];

/* ---------- Offres ----------
   price : nombre (ex. 49) ou null pour afficher « Tarif sur Discord ».
   Les achats se font via Discord (voir contact.discordInvite). */
export const offers = [
  {
    id: "mensuelle",
    name: "Mensuelle",
    period: "1 mois",
    price: null as number | null,
    currency: "€",
    highlight: false,
    /** Lien de paiement en ligne (ex. Stripe Payment Link). Vide = paiement finalisé sur Discord. */
    paymentLink: "",
    items: ["Accès au bot ALPHA IA sur MetaTrader 5", "Durée : 1 mois", "Commande et activation via Discord"],
  },
  {
    id: "trimestrielle",
    name: "Trimestrielle",
    period: "3 mois",
    price: null as number | null,
    currency: "€",
    highlight: true,
    paymentLink: "",
    items: ["Accès au bot ALPHA IA sur MetaTrader 5", "Durée : 3 mois", "Commande et activation via Discord"],
  },
  {
    id: "vip",
    name: "VIP",
    period: "",
    price: null as number | null,
    currency: "€",
    highlight: false,
    paymentLink: "",
    items: ["Accès au bot ALPHA IA sur MetaTrader 5", "Durée et avantages VIP précisés sur Discord", "Commande et activation via Discord"],
  },
];

export const salesFaq = [
  {
    q: "Comment se passe l'achat ?",
    a: "Choisissez une offre sur la page Commander. Payez par carte sur la page sécurisée (lorsque le paiement en ligne est activé pour l'offre) ou finalisez votre commande avec l'équipe sur Discord.",
  },
  {
    q: "Je ne sais pas installer le bot, que faire ?",
    a: "Rejoignez notre serveur Discord et ouvrez un ticket « Installation » : un membre de l'équipe vous guide pas à pas jusqu'à ce que le bot fonctionne sur votre compte MetaTrader 5.",
  },
  {
    q: "Ai-je besoin de MetaTrader 5 ?",
    a: "Oui. ALPHA IA fonctionne dans MetaTrader 5. Vous avez besoin d'un compte chez un courtier proposant cette plateforme et le symbole XAUUSD.",
  },
  {
    q: "Les gains sont-ils garantis ?",
    a: "Non. Aucun système de trading ne peut garantir de gains. Le trading du GOLD comporte un risque élevé de perte en capital, y compris la totalité du capital investi.",
  },
  {
    q: "Le bot remplace-t-il un conseiller financier ?",
    a: "Non. ALPHA IA est un outil d'automatisation. Il ne constitue pas un conseil en investissement personnalisé.",
  },
  {
    q: "Puis-je arrêter le bot à tout moment ?",
    a: "Oui. Vous gardez le contrôle total de votre compte MetaTrader 5 et pouvez désactiver le bot à tout moment.",
  },
];

/* ---------- Fondateur ----------
   Relisez ces textes : ils doivent correspondre exactement à votre parcours. */
export const founder = {
  name: "Eklm",
  role: "Fondateur & développeur",
  age: 20,
  photo: "/fondateur.png",
  bio: [
    "Je développe depuis plus de deux ans : scripts et bases de serveurs FiveM, sites web et boutiques en ligne. Pendant deux ans, j'ai été développeur pour RedStart, un serveur réunissant plus de 400 joueurs chaque soir.",
  ],
  story: [
    "ALPHA IA est né d'une idée simple : appliquer la rigueur de la programmation au trading. Un programme suit ses règles à la lettre, sans fatigue ni émotion, là où un trader humain peut hésiter ou se précipiter.",
    "J'ai choisi de concentrer le projet sur un seul marché, le GOLD, et sur une seule plateforme, MetaTrader 5, pour construire un outil maîtrisé de bout en bout plutôt qu'un produit qui promet tout.",
  ],
  vision:
    "Faire d'ALPHA IA un outil de trading transparent : des fonctionnalités annoncées seulement lorsqu'elles fonctionnent, et des résultats publiés à partir de l'historique réel du compte.",
  goals: [
    "Finaliser l'analyse de marché et la gestion du risque intégrées au bot",
    "Publier un historique de performances vérifiable et régulièrement mis à jour",
    "Construire une communauté d'utilisateurs autour du projet sur Discord",
  ],
  message:
    "Merci de l'intérêt que vous portez à ALPHA IA. Je préfère vous dire la vérité plutôt que vous vendre un rêve : le trading comporte des risques réels. N'investissez que ce que vous pouvez vous permettre de perdre, et posez-moi toutes vos questions sur Discord avant de vous lancer.",
};

/* ---------- Informations légales ----------
   Obligatoires en France pour un site commercial (mentions légales).
   Faites relire les conditions d'utilisation par un professionnel du droit. */
export const legal = {
  /** Nom de la personne ou de la société qui édite le site. */
  editor: "",
  /** Statut et immatriculation (ex. « Micro-entreprise, SIRET 000 000 000 00000 »). */
  status: "",
  /** Adresse postale de l'éditeur. */
  address: "",
  /** Email de contact légal. */
  email: "",
  lastUpdate: "18 décembre 2026",
};

/* ---------- Navigation ---------- */
export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/bot", label: "Le bot" },
  { href: "/marche", label: "Marché du GOLD" },
  { href: "/performances", label: "Performances" },
  { href: "/offres", label: "Offres" },
  { href: "/fondateur", label: "Fondateur" },
];

export const RISK_SHORT =
  "Le trading du GOLD comporte un risque élevé de perte en capital. Les performances passées ne préjugent pas des performances futures.";
