import type { BlogArticleContent } from "@/lib/blog-content-types";

const content: BlogArticleContent = {
  slug: "comment-nous-assurons-la-securite-de-votre-site-web",
  relatedSlugs: ["securiser-site-web-ssl", "choisir-hebergement-web-gabon", "vps-vs-hebergement-partage"],
  blocks: [
    {
      type: "paragraph",
      content: [
        "Un site piraté, c'est un business à l'arrêt : perte de données, confiance des clients ébranlée, parfois blacklistage par Google. Chez SPIDERHOSTER, la sécurité n'est pas une option payante en plus - c'est intégré par défaut à chaque forfait, dès le premier jour. Voici, en détail, comment nous protégeons votre site au quotidien.",
      ],
    },
    {
      type: "image",
      src: "/generated/securite-site-web-protection-spiderhoster.png",
      alt: "Illustration de la sécurité d'un site web avec pare-feu, chiffrement SSL et protection des données chez SPIDERHOSTER",
      caption: "Une infrastructure protégée à chaque niveau : réseau, serveur, et application.",
    },
    {
      type: "heading",
      text: "Pourquoi la sécurité de votre site ne doit jamais être négligée",
    },
    {
      type: "list",
      items: [
        "Un site compromis peut diffuser des logiciels malveillants à vos visiteurs, qui perdent confiance immédiatement.",
        "Google déréférence ou avertit les visiteurs sur les sites infectés, ce qui ruine votre référencement du jour au lendemain.",
        "Les données de vos clients (emails, paiements mobile money) doivent rester confidentielles pour respecter leur confiance.",
        "Un site hors ligne pendant une attaque, c'est du chiffre d'affaires perdu chaque heure.",
      ],
    },
    {
      type: "heading",
      text: "Les mesures que nous mettons en place pour protéger votre site",
    },
    {
      type: "subheading",
      text: "1. Certificat SSL gratuit et renouvelé automatiquement",
    },
    {
      type: "paragraph",
      content: [
        "Tous nos forfaits incluent un certificat SSL activé dès la mise en ligne, sans configuration manuelle. Vos données et celles de vos visiteurs circulent chiffrées de bout en bout. Nous détaillons son fonctionnement dans notre article ",
        { text: "Pourquoi le certificat SSL est indispensable en 2026", href: "/blog/securiser-site-web-ssl" },
        ".",
      ],
    },
    {
      type: "subheading",
      text: "2. Pare-feu applicatif (WAF) et protection anti-DDoS",
    },
    {
      type: "paragraph",
      content: [
        "Un pare-feu applicatif filtre en permanence le trafic entrant pour bloquer les tentatives d'injection SQL, de cross-site scripting et les robots malveillants, avant même qu'ils n'atteignent votre site. Nos serveurs sont également protégés contre les attaques par déni de service (DDoS), qui visent à rendre un site indisponible en le saturant de requêtes.",
      ],
    },
    {
      type: "image",
      src: "/generated/pare-feu-waf-protection-ddos.png",
      alt: "Schéma abstrait d'un pare-feu applicatif filtrant le trafic réseau pour bloquer les attaques DDoS",
      caption: "Le trafic suspect est filtré avant d'atteindre votre serveur.",
    },
    {
      type: "subheading",
      text: "3. Sauvegardes : automatiques sur le cloud, en option sur VPS",
    },
    {
      type: "paragraph",
      content: [
        "La politique de sauvegarde dépend du type d'hébergement souscrit :",
      ],
    },
    {
      type: "list",
      items: [
        "Hébergement cloud : vos sites sont sauvegardés automatiquement chaque jour, sur des serveurs distincts, sans aucune démarche de votre part.",
        "Serveur VPS : la sauvegarde automatique est disponible en option à la commande. Sans cette option, aucune sauvegarde n'est effectuée automatiquement sur votre serveur.",
        "Hébergement mutualisé : la sauvegarde de vos applications (fichiers, base de données) relève de votre responsabilité. Nous vous recommandons d'exporter régulièrement vos données.",
      ],
    },
    {
      type: "subheading",
      text: "4. Détection et suppression de malwares",
    },
    {
      type: "paragraph",
      content: [
        "Nos serveurs sont scannés en continu pour détecter tout fichier malveillant, script injecté ou code suspect. Dès qu'une menace est identifiée, elle est isolée et neutralisée avant de pouvoir se propager à d'autres comptes.",
      ],
    },
    {
      type: "subheading",
      text: "5. Isolation des comptes d'hébergement",
    },
    {
      type: "paragraph",
      content: [
        "Chaque compte d'hébergement mutualisé est isolé des autres (environnement cloisonné). Ainsi, même si un site tiers sur le même serveur était compromis, votre site reste protégé et ne peut pas être affecté. Pour une isolation encore plus poussée, notre offre ",
        { text: "VPS", href: "/hebergement-vps" },
        " vous donne des ressources totalement dédiées. Voir notre comparatif ",
        { text: "VPS ou hébergement partagé", href: "/blog/vps-vs-hebergement-partage" },
        ".",
      ],
    },
    {
      type: "subheading",
      text: "6. Mises à jour continues de l'infrastructure serveur",
    },
    {
      type: "paragraph",
      content: [
        "Le système d'exploitation, le serveur web et les composants critiques (PHP, bases de données) sont maintenus à jour en permanence par notre équipe technique, afin de corriger les failles de sécurité dès qu'un correctif est disponible - sans que vous ayez à y penser.",
      ],
    },
    {
      type: "subheading",
      text: "7. Support technique 24/7 et surveillance active",
    },
    {
      type: "paragraph",
      content: [
        "Notre équipe surveille l'état des serveurs en continu et intervient immédiatement en cas d'anomalie détectée (pic de trafic suspect, tentative d'intrusion, comportement anormal). En cas de doute, vous pouvez nous contacter à tout moment via le chat ou WhatsApp.",
      ],
    },
    {
      type: "cta",
      eyebrow: "Sécurité incluse par défaut",
      title: "Hébergez votre site sur une infrastructure protégée",
      description: "SSL gratuit, pare-feu, sauvegardes quotidiennes et support 24/7 : la sécurité est incluse dans tous nos forfaits, sans option cachée.",
      buttonLabel: "Voir nos forfaits d'hébergement",
      buttonHref: "/hebergement-web",
    },
    {
      type: "heading",
      text: "Les bonnes pratiques à adopter de votre côté",
    },
    {
      type: "paragraph",
      content: [
        "Notre infrastructure protège votre site à la base, mais certaines précautions restent entre vos mains, surtout si vous utilisez WordPress ou gérez vous-même votre contenu.",
      ],
    },
    {
      type: "list",
      items: [
        "Utilisez un mot de passe fort et unique pour votre espace client et votre panneau d'administration - jamais le même que sur un autre service.",
        "Activez la double authentification (2FA) sur votre espace client dès qu'elle est disponible.",
        "Mettez à jour WordPress, vos thèmes et vos extensions dès qu'une nouvelle version est publiée.",
        "Supprimez les comptes administrateurs inutilisés et limitez le nombre de personnes ayant un accès total.",
        "Installez uniquement des extensions et thèmes provenant de sources fiables et maintenues régulièrement.",
        "Consultez régulièrement les journaux d'activité de votre site pour repérer toute connexion suspecte.",
        "Si vous êtes en hébergement mutualisé, exportez et sauvegardez vous-même vos fichiers et votre base de données régulièrement : ce type d'offre ne comprend pas de sauvegarde automatique incluse.",
      ],
    },
    {
      type: "image",
      src: "/generated/sauvegarde-automatique-protection-donnees.png",
      alt: "Illustration de sauvegardes automatiques de données protégées sur des serveurs cloud sécurisés",
      caption: "Vos données sauvegardées chaque jour, prêtes à être restaurées en cas d'incident.",
    },
    {
      type: "heading",
      text: "Que faire si vous pensez que votre site a été compromis",
    },
    {
      type: "list",
      items: [
        "Contactez immédiatement notre support technique via le chat, WhatsApp ou votre espace client.",
        "Nous isolons le site concerné pour éviter toute propagation vers d'autres comptes.",
        "Notre équipe analyse les fichiers et les journaux pour identifier l'origine de l'incident.",
        "Si une sauvegarde automatique existe (cloud, ou VPS avec l'option souscrite), nous restaurons votre site à partir de la dernière version saine disponible.",
        "En hébergement mutualisé, la restauration dépend de vos propres sauvegardes : conservez-les régulièrement à jour.",
        "Nous vous recommandons de changer tous vos mots de passe (hébergement, WordPress, emails) après l'incident.",
      ],
    },
    {
      type: "paragraph",
      content: [
        "La sécurité n'est jamais un acquis définitif : c'est une vigilance de tous les instants, partagée entre votre hébergeur et vous. Chez SPIDERHOSTER, nous prenons en charge la partie infrastructure pour que vous puissiez vous concentrer sur votre activité, en toute sérénité.",
      ],
    },
    {
      type: "cta",
      eyebrow: "Prêt à protéger votre site ?",
      title: "Confiez l'hébergement de votre site à SPIDERHOSTER",
      description: "Rejoignez les entreprises gabonaises qui nous font confiance pour un hébergement sécurisé, rapide et accompagné.",
      buttonLabel: "Commencer maintenant",
      buttonHref: "/hebergement-web",
    },
  ],
};

export default content;