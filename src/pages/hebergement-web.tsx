import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { PricingSection, type PricingPlan } from "@/components/shared/PricingSection";
import { IncludedFeaturesSection, type FeatureCategory } from "@/components/shared/IncludedFeaturesSection";
import { PageFAQ, type FAQItem } from "@/components/shared/PageFAQ";
import { Check, Server, Globe, Shield, Zap, HardDrive, Clock, ShieldCheck, Mail, Settings } from "lucide-react";

const forfaits: PricingPlan[] = [
  {
    name: "Lanceur",
    description: "Parfait pour débuter",
    priceMonthly: "990",
    priceAnnually: "11880",
    renewalMonthly: "1590",
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/lanceur&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/lanceur&billingcycle=annually",
    features: [
      "2 GB Espace Web",
      "Bande passante Illimitée",
      "1 Base de données",
      "1 Sous-domaine",
      "10 Comptes Emails",
      "Certificat SSL Gratuit",
      "WordPress Optimisé",
      "Support 24/7",
    ],
  },
  {
    name: "Business",
    description: "Notre meilleure offre",
    priceMonthly: "1790",
    priceAnnually: "21480",
    renewalMonthly: "3590",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/business&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/business&billingcycle=annually",
    features: [
      "300 GB Espace Web",
      "Bande passante Illimitée",
      "4 Base de données",
      "4 Sous-domaine",
      "20 Comptes Emails",
      "Certificat SSL Gratuit",
      "WordPress Optimisé",
      "Support 24/7",
    ],
    popular: true,
  },
  {
    name: "Pro",
    description: "Performance maximale",
    priceMonthly: "2890",
    priceAnnually: "34680",
    renewalMonthly: "4940",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/pro&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/pro&billingcycle=annually",
    features: [
      "500 GB Espace Web",
      "Bande passante Illimitée",
      "10 Base de données",
      "10 Sous-domaine",
      "30 Comptes Emails",
      "Certificat SSL Gratuit",
      "WordPress Optimisé",
      "Support 24/7",
    ],
  },
  {
    name: "Premium",
    description: "Pour les projets exigeants",
    priceMonthly: "6590",
    priceAnnually: "79080",
    renewalMonthly: "8950",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/premium&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/premium&billingcycle=annually",
    features: [
      "Espace web Illimité",
      "Bande passante Illimitée",
      "Bases de données Illimitées",
      "Sous-domaines Illimités",
      "5 Domaines supplémentaires",
      "Comptes Emails Illimités",
      "Certificat SSL Gratuit",
      "WordPress Optimisé",
      "Support 24/7",
    ],
  },
];

const avantages: FeatureItem[] = [
  {
    icon: Zap,
    title: "Performance ultra-rapide",
    description: "Serveurs SSD NVMe et CDN mondial pour des temps de chargement éclair.",
  },
  {
    icon: Shield,
    title: "Sécurité maximale",
    description: "SSL gratuit, protection DDoS 1Tbit/s+, firewall applicatif et antimalware automatique.",
  },
  {
    icon: Server,
    title: "Infrastructure fiable",
    description: "Garantie uptime 99.9%, serveurs redondants et datacenters certifiés.",
  },
  {
    icon: Globe,
    title: "CDN mondial gratuit",
    description: "Diffusion de contenu depuis des datacenters mondiaux sans limite de bande passante.",
  },
  {
    icon: HardDrive,
    title: "Stockage SSD rapide",
    description: "Disques SSD NVMe ultra-rapides pour des performances optimales.",
  },
  {
    icon: Check,
    title: "Migration gratuite",
    description: "Notre équipe migre votre site gratuitement sans interruption de service.",
  },
];

const faq: FAQItem[] = [
  {
    question: "Qu'est-ce que l'hébergement web ?",
    answer:
      "L'hébergement web est un service qui permet de rendre votre site internet accessible sur le web 24h/24. Nous stockons vos fichiers sur nos serveurs ultra-performants et assurons leur disponibilité continue.",
  },
  {
    question: "Puis-je héberger plusieurs sites avec un seul forfait ?",
    answer:
      "Oui ! Le forfait Business permet d'héberger jusqu'à 5 sites, et le forfait Premium offre un nombre illimité de sites web.",
  },
  {
    question: "Le SSL est-il inclus ?",
    answer: "Oui, tous nos forfaits incluent un certificat SSL gratuit pour sécuriser votre site avec le protocole HTTPS.",
  },
  {
    question: "Quelle est la garantie de disponibilité ?",
    answer: "Nous garantissons une disponibilité de 99.9% grâce à notre infrastructure redondante et nos serveurs de haute performance.",
  },
  {
    question: "Puis-je migrer mon site existant gratuitement ?",
    answer:
      "Absolument ! Nous offrons un service de migration gratuit pour tous nos forfaits. Notre équipe technique se charge de transférer votre site sans interruption de service.",
  },
  {
    question: "Quels systèmes de paiement acceptez-vous ?",
    answer: "Nous acceptons Airtel Money, Moov Money, cartes bancaires, virements bancaires, chèques et paiements en espèces.",
  },
  {
    question: "Puis-je changer de forfait plus tard ?",
    answer:
      "Oui, vous pouvez upgrader ou downgrader votre forfait à tout moment selon vos besoins. Les changements sont effectifs immédiatement.",
  },
];

const includedFeatures: FeatureCategory[] = [
  {
    icon: Zap,
    title: "Vitesse et fiabilité",
    items: [
      "Espace web 100 % SSD",
      "CDN gratuit pour vous et vos clients",
      "Emplacements des centres de données mondiaux",
      "Technologie d'isolation, WAF et protection DDoS",
      "Suite d'accélération Web",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Fonctionnalités de sécurité",
    items: [
      "Analyse quotidienne des logiciels malveillants",
      "Verrou de sécurité FTP",
      "Bloquer les visiteurs par adresse IP ou pays",
      "Vérificateur d'autorisations de fichiers",
      "Pare-feu d'application Web intégré",
      "Authentification à deux facteurs",
      "Protection contre le hotlinking",
      "Protection contre les attaques par force brute lors de la connexion",
    ],
  },
  {
    icon: Mail,
    title: "Fonctionnalités de messagerie",
    items: [
      "Boîtes aux lettres illimitées de 10 Go",
      "Redirections d'e-mails illimitées",
      "Répondeurs automatiques illimités",
      "Prise en charge des adresses génériques",
      "Messagerie Web pour vous et vos clients",
      "Protection antivirus et antispam",
      "Gestion des listes d'autorisation et des listes de refus",
      "Assistance à la découverte automatique des boîtes aux lettres",
      "Sous-adressage par e-mail",
      "Migrations automatiques d'e-mails",
      "Accès chiffré SSL/TLS",
    ],
  },
  {
    icon: Settings,
    title: "Fonctionnalités d'hébergement",
    wide: true,
    items: [
      "Créateur de site Web gratuit",
      "PHP 5.3, 5.4, 5.5, 5.6, 7.0, 7.1, 7.2, 7.3, 7.4, 8.0, 8.1, 8.2, 8.3 et 8.4",
      "Gestion avancée des processus PHP-FPM avec performances Opcache dédiées",
      "Modules PHP populaires",
      "Chargeur PHP Ioncube",
      "Perl, Python 2 et 3 et Ruby",
      "Panneau de contrôle client StackCP – Marque blanche ou personnalisable",
      "Contrôlez précisément les fonctionnalités auxquelles vos clients ont accès",
      "Service d'assistance client intégré",
      "L'authentification à deux facteurs pour vos clients",
      "Plus de 70 installateurs en un clic",
      "Bande passante du site web + Rapports de visites",
      "Gestionnaire de base de données phpMyAdmin",
      "Sauvegarde/Restauration de sites web et de bases de données",
      "Gestionnaire de mots de passe de site Web",
      "Gestionnaire de fichiers en ligne",
      "Journaux d'accès/d'erreurs",
      "Analyse de logiciels malveillants à la demande",
      "Accès SSH avec authentification à deux facteurs",
      "Indexation de répertoire",
      "Générateur de plan de site",
      "Configuration DNS de Gmail et Office 365 en un clic",
      "Erreurs personnalisées",
      "Contrôle de version Git intégré",
    ],
  },
];

export default function HebergementWeb() {
  return (
    <>
      <SEO
        title="Hébergement Web Gabon | SSL Gratuit, CDN & 99.9% Uptime - SPIDERHOSTER"
        description="Hébergement web au Gabon dès 990 FCFA/mois : SSL gratuit, CDN mondial, protection DDoS, migration gratuite. Support 24/7 à Libreville. Devis gratuit."
        url="https://spiderhoster.com/hebergement-web"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Globe}
          badgeLabel="Hébergement Web Professionnel"
          titlePrefix="Hébergement Web"
          titleHighlight="Gabon"
          description="Infrastructure fiable et performante pour héberger vos sites web avec SSL gratuit, CDN mondial et garantie de disponibilité 99.9%"
          backgroundImage="/generated/web-hosting-network.png"
          imageAlt="Infrastructure hébergement web SPIDERHOSTER"
          primaryCta={{ label: "Choisir mon forfait", href: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web" }}
          secondaryCta={{ label: "Voir les forfaits", href: "#offres" }}
          stats={[
            { icon: Clock, value: "99.9%", label: "Uptime garanti" },
            { icon: Shield, value: "SSL", label: "Certificat gratuit" },
            { icon: Zap, value: "24/7", label: "Support expert" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Nos Avantages"
          title="Une infrastructure pensée pour la"
          highlight="performance"
          subtitle="Une infrastructure de pointe pour garantir performance, sécurité et disponibilité"
          features={avantages}
        />
        <PricingSection
          id="offres"
          badgeLabel="Nos Forfaits"
          title="Forfaits d'hébergement web"
          subtitle="Des solutions adaptées à tous vos besoins, du simple blog au site e-commerce"
          plans={forfaits}
          billingToggle
          footnote="💳 Paiements acceptés : Airtel Money, Moov Money, Carte bancaire, Virement, Chèque, Espèces"
        />
        <IncludedFeaturesSection
          badgeLabel="Inclus Partout"
          title="Commun à tous les forfaits"
          subtitle="Chaque forfait d'hébergement web inclut ces fonctionnalités, sans exception"
          categories={includedFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Questions fréquentes"
          subtitle="Tout ce que vous devez savoir sur notre hébergement web"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}