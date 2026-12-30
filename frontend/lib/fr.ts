import type { Dict } from "./translations";

export const fr: Dict = {
  nav: {
    home: "Accueil",
    guides: "Guides",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    contact: "Contact",
    cta: "Démarrer un projet",
  },
  home: {
    hero: {
      badge: "Développeur full-stack à Düsseldorf, Allemagne",
      titleStart: "Je développe des logiciels qui font ",
      titleAccent: "tourner",
      titleEnd: " votre entreprise.",
      description:
        "Odoo, Python et applications web, de la base de données à l'interface, connectés aux systèmes que vous utilisez déjà.",
      cta1: "Démarrer un projet",
      cta2: "Voir les projets",
    },
    services: {
      eyebrow: "01 / Compétences",
      title: "Ce que je développe",
      subtitle: "Cinq domaines dans lesquels je travaille au quotidien.",
      more: "En savoir plus",
      fullstack: {
        title: "Développement full-stack",
        text: "Backend, base de données et interface d'un seul tenant. Avec Python, Django, React et JavaScript.",
      },
      erp: {
        title: "Systèmes ERP",
        text: "Modules Odoo et personnalisations adaptés à votre façon de travailler.",
      },
      api: {
        title: "Interfaces",
        text: "Relier proprement les systèmes pour que les données circulent automatiquement.",
      },
      ai: {
        title: "Solutions d'IA",
        text: "Chatbots et workflows automatisés avec des modèles de langage, connectés à vos données.",
      },
      ecommerce: {
        title: "E-Commerce",
        text: "Boutiques en ligne avec catalogue, panier et paiement, du produit à la commande.",
      },
    },
    projects: {
      eyebrow: "02 / Projets",
      title: "Projets sélectionnés",
      items: [
        {
          name: "ERP BTP pour Odoo 16",
          text: "Module Odoo pour les entreprises du bâtiment : projets, devis, achats, matériaux, machines et facturation.",
        },
        {
          name: "Réservation d'hôtel",
          text: "Backend Django avec API pour hôtels, clients, vols et réservations.",
        },
        {
          name: "Chatbot",
          text: "Chat web avec Django et ChatterBot qui répond à des questions prédéfinies.",
        },
      ],
    },
    cta: {
      title: "Vous avez un projet ou un problème ?",
      text: "Écrivez-moi en quelques mots de quoi il s'agit. Je vous réponds.",
      button: "Démarrer un projet",
    },
  },
  detail: {
    back: "Retour à l'aperçu",
    code: "Code sur GitHub",
    fullstack: {
      tag: "Mode développeur",
      title: "Développement full-stack",
      intro:
        "Backend, base de données et interface d'un seul tenant. Voici un aperçu du code avec lequel je travaille.",
      running: "en cours",
      flowTitle: "Comment une application web est construite",
      flowText:
        "Les visiteurs voient l'interface. La logique derrière traite leurs saisies, et la base de données enregistre le résultat.",
      flow: [
        { label: "Interface", sub: "Ce que voient vos clients", glyph: "" },
        { label: "Logique", sub: "Vérifie et calcule", glyph: "" },
        { label: "Base de données", sub: "Ici se trouvent vos données", glyph: "" },
      ],
      whoTitle: "Pour qui ?",
      who: [
        "Les entreprises qui numérisent des processus manuels",
        "Les startups qui ont vite besoin d'un premier produit",
        "Les équipes dont les anciens outils ne suivent plus la croissance",
      ],
      whatTitle: "À quoi ça sert ?",
      what: [
        "Portails clients et systèmes de réservation",
        "Outils de gestion internes avec connexion",
        "Sites web avec formulaire de contact et espace d'administration",
      ],
      tech: [
        {
          title: "Django",
          text: "Fournit un espace d'administration, la gestion des utilisateurs et des fonctions de sécurité. Idéal pour les portails et la gestion de données.",
        },
        {
          title: "Flask",
          text: "Léger, adapté aux petits services et aux interfaces (API).",
        },
        {
          title: "React",
          text: "Interfaces interactives construites à partir de blocs réutilisables.",
        },
        {
          title: "JavaScript",
          text: "Tout ce qui se passe dans le navigateur, comme les formulaires et les animations.",
        },
      ],
    },
    erp: {
      title: "Systèmes ERP avec Odoo",
      intro:
        "Un ERP est le logiciel central dans lequel une entreprise gère ensemble les ventes, les achats, les stocks, la comptabilité et les projets. Tout le monde travaille avec les mêmes données au lieu de nombreuses listes séparées.",
      modules: [
        "Ventes",
        "Achats",
        "Stocks",
        "Comptabilité",
        "Projets",
        "Production",
      ],
      servicesTitle: "Prestations autour d'Odoo",
      servicesText:
        "Odoo propose déjà beaucoup. Ce qui manque dans votre entreprise, je le développe ou je l'adapte.",
      services: [
        {
          title: "Développer des modules",
          text: "De nouvelles fonctions qu'Odoo n'offre pas, sous forme de module propre et testé.",
        },
        {
          title: "Adapter Odoo",
          text: "Modifier formulaires, rapports et processus pour que votre équipe n'ait rien à contourner.",
        },
        {
          title: "Corriger et maintenir",
          text: "Trouver les bugs, corriger les données et garder le système stable.",
        },
      ],
      exampleTitle: "Exemple : ERP BTP",
      exampleText:
        "Un module Odoo 16 pour les entreprises du bâtiment avec projets, devis, achats, matériaux, machines et facturation.",
      upgradeTitle: "Migration Odoo : diagnostic gratuit, portage à prix fixe",
      upgradeText:
        "Avant toute migration, la question est : qu'est-ce qui casse ? Le diagnostic Odoo 20 lit vos modules et signale chaque point avec fichier, ligne et correction. Je prends ensuite le portage à prix fixe.",
      upgradeCta: "Voir le diagnostic Odoo 20",
    },
    api: {
      title: "Interfaces et échange de données",
      intro:
        "L'échange de données, c'est quand deux programmes se transmettent automatiquement des données, par exemple les commandes de la boutique vers l'ERP. Personne ne ressaisit rien ni n'envoie de fichiers.",
      flow: [
        { label: "Votre ERP", sub: "Ici se trouvent les commandes", glyph: "" },
        { label: "API", sub: "La connexion entre les deux", glyph: "" },
        {
          label: "Votre système partenaire",
          sub: "Boutique, fournisseur ou client",
          glyph: "Boutique",
        },
      ],
      solutionTitle: "La solution : une API",
      solutionText:
        "Une API est une porte clairement définie. L'autre système envoie une requête et reçoit une réponse propre.",
      cards: [
        {
          title: "Nouvel essai automatique",
          text: "Si un transfert échoue, le système réessaie plus tard.",
        },
        {
          title: "Journaux",
          text: "Vous voyez ce qui a été transmis et quand, et ce qui ne l'a pas été.",
        },
        {
          title: "Protection d'accès",
          text: "Seuls les systèmes autorisés peuvent envoyer des données, les saisies sont vérifiées.",
        },
      ],
    },
    ai: {
      title: "Solutions d'IA",
      intro:
        "Les modèles de langage prennent en charge le travail de routine : répondre aux questions, trier les demandes, déclencher des processus. Je les intègre à votre logiciel de façon à ce que les résultats restent vérifiables.",
      flow: [
        { label: "Entrée", sub: "Question ou e-mail", glyph: "Demande" },
        { label: "Modèle de langage", sub: "Comprend et trie", glyph: "" },
        {
          label: "Vos données",
          sub: "Via API depuis Odoo ou la base de données",
          glyph: "",
        },
        { label: "Résultat", sub: "Réponse ou tâche", glyph: "Réponse" },
      ],
      cards: [
        {
          title: "Chatbots",
          text: "Répondent aux questions fréquentes des clients 24 h/24 et vous transmettent les cas difficiles.",
        },
        {
          title: "Construire des workflows",
          text: "Une demande arrive, l'IA la trie, le résultat arrive dans Odoo ou chez votre équipe.",
        },
        {
          title: "Connexion à vos systèmes",
          text: "L'IA accède à Odoo ou à votre base de données via une API et travaille avec des données réelles.",
        },
      ],
      exampleTitle: "Exemple : chatbot",
      exampleText:
        "Un chat web basé sur Django qui répond à des questions prédéfinies. Mon premier pas vers la logique de conversation.",
    },
    ecommerce: {
      title: "E-Commerce",
      intro:
        "Une boutique est plus qu'une liste de produits : un catalogue avec recherche et filtres, un panier, un paiement avec vérifications et un stock qui évolue avec chaque commande.",
      flow: [
        { label: "Visiteur", sub: "cherche et filtre", glyph: "Recherche" },
        { label: "Boutique", sub: "catalogue Django", glyph: "" },
        { label: "Panier", sub: "prix TTC", glyph: "" },
        { label: "Commande", sub: "le stock diminue", glyph: "Commandé" },
      ],
      cards: [
        {
          title: "Catalogue et recherche",
          text: "Catégories, filtres par marque, limites de prix et tri pour que les visiteurs trouvent vite le bon produit.",
        },
        {
          title: "Panier et paiement",
          text: "Quantités modifiables, frais de port visibles, vérification du code postal et de l'e-mail avant la commande.",
        },
        {
          title: "Assistant de boutique",
          text: "Une fenêtre de chat répond aux questions sur les produits, la livraison et les retours, par règles et sans coûts récurrents.",
        },
      ],
      exampleTitle: "Exemple : Voltbox",
      exampleText:
        "Ma boutique de démonstration d'électronique avec Django : 24 produits inventés, un design sombre 2026 avec animations, panier, paiement et assistant de boutique. Couverte par 32 tests automatisés. Projet de démonstration : toutes les marques, tous les produits et tous les prix sont inventés, aucun paiement réel. Le code est dans un dépôt privé.",
      live: "Voir la démo en ligne",
    },
  },
};
