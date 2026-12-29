import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { PricingSection, type PricingPlan } from "@/components/shared/PricingSection";
import { IncludedFeaturesSection, type FeatureCategory } from "@/components/shared/IncludedFeaturesSection";
import { PageFAQ, type FAQItem } from "@/components/shared/PageFAQ";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import Link from "next/link";
import { Cloud, Wrench, Gauge, Globe2, Rocket, Headphones, Code2, ShieldCheck, Layers } from "lucide-react";

const avantages: FeatureItem[] = [
  {
    icon: Wrench,
    title: "Zéro maintenance",
    description: "Notre équipe gère les mises à jour système, les correctifs de sécurité et la supervision du serveur à votre place",
  },
  {
    icon: Gauge,
    title: "Ressources évolutives",
    description: "Faites évoluer CPU, RAM et stockage à tout moment selon la croissance de votre trafic",
  },
  {
    icon: Globe2,
    title: "Infrastructure redondante",
    description: "Datacenters répartis dans le monde avec haute disponibilité garantie à 99,99 %",
  },
  {
    icon: Rocket,
    title: "Conçu pour la charge",
    description: "Performances stables même en pic de trafic, idéal pour e-commerce et applications SaaS",
  },
];

const forfaits: PricingPlan[] = [
  {
    name: "Bronze",
    description: "Pour démarrer sereinement",
    price: "52000",
    period: "/mois",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/bronze",
    features: [
      "2 vCPU Core",
      "4 GB RAM DDR4",
      "80 GB SSD NVMe",
      "4 To Bande passante",
      "Sites illimités",
      "Control Panel Moderne",
      "Support & MAJ de sécurité",
    ],
  },
  {
    name: "Argent",
    description: "Le choix de la majorité",
    price: "104900",
    period: "/mois",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/argent",
    features: [
      "4 vCPU Core",
      "8 GB RAM DDR4",
      "160 GB SSD NVMe",
      "5 To Bande passante",
      "Sites illimités",
      "Control Panel Moderne",
      "Support & MAJ de sécurité",
    ],
    popular: true,
  },
  {
    name: "Or",
    description: "Performance maximale",
    price: "157500",
    period: "/mois",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/or",
    features: [
      "8 vCPU Core",
      "16 GB RAM DDR4",
      "320 GB SSD NVMe",
      "10 To Bande passante",
      "Sites illimités",
      "Control Panel Moderne",
      "Support & MAJ de sécurité",
    ],
  },
];

const includedFeatures: FeatureCategory[] = [
  {
    icon: Layers,
    title: "Fonctionnalités",
    items: [
      "Sites illimités",
      "Panneau de commande intuitif",
      "CDN et cache Edge gratuits",
      "Migrations sans stress",
      "Sauvegardes gratuites",
      "Certificats SSL illimités",
      "Boîtes mail illimitées",
      "Suite d'accélération Web gratuite",
      "Assistant IA intégré",
    ],
  },
  {
    icon: Headphones,
    title: "Assistance et service",
    items: [
      "Support premium 24/7",
      "Uptime garanti 99,99 %",
      "Datacenters répartis dans le monde",
      "Hébergement éco-responsable",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Sécurité avancée",
    items: [
      "Protection anti-DDoS entreprise",
      "Pare-feu applicatif (WAF)",
      "Protection anti-bot",
      "Analyse automatique des malwares",
      "Verrouillage de sécurité FTP",
      "Authentification à deux facteurs",
      "Protection anti force brute",
    ],
  },
  {
    icon: Code2,
    title: "Outils de développement",
    wide: true,
    items: [
      "Bases de données illimitées",
      "PHP Workers illimités",
      "PHP-FPM et OPCache",
      "Support Multi-PHP",
      "Redis et ElasticSearch gratuits",
      "Accès SSH/SFTP",
      "Tâches Cron illimitées",
      "Comptes FTP illimités",
      "Contrôle de version Git",
      "Gestion DNS complète",
      "Gestionnaire de fichiers en ligne",
      "Outils dédiés WordPress, Magento, Laravel",
    ],
  },
];

const faq: FAQItem[] = [
  {
    question: "Qu'est-ce qu'un serveur cloud géré ?",
    answer:
      "C'est une infrastructure cloud dont la maintenance (mises à jour système, sécurité, supervision) est entièrement assurée par l'équipe SPIDERHOSTER. Contrairement à un VPS classique, vous n'avez pas à gérer vous-même le serveur : vous vous concentrez sur votre site ou votre application.",
  },
  {
    question: "Quelle est la différence avec un VPS non géré ?",
    answer:
      "Avec un VPS non géré, vous êtes seul responsable de l'administration système (OS, sécurité, mises à jour). Avec un Serveur Cloud géré, notre équipe prend en charge l'ensemble de la maintenance technique, les correctifs de sécurité et la supervision 24/7.",
  },
  {
    question: "Puis-je changer de forfait à tout moment ?",
    answer:
      "Oui, vous pouvez passer à un forfait supérieur (Bronze, Argent, Or) à tout moment depuis votre panneau client, avec un minimum d'interruption de service.",
  },
  {
    question: "Les mises à jour de sécurité sont-elles automatiques ?",
    answer:
      "Oui, notre équipe applique automatiquement les correctifs de sécurité critiques et surveille votre serveur en continu pour détecter toute anomalie.",
  },
  {
    question: "Combien de sites puis-je héberger sur un Serveur Cloud géré ?",
    answer:
      "Tous nos forfaits Serveur Cloud géré incluent un nombre illimité de sites, quelle que soit la formule choisie (Bronze, Argent ou Or).",
  },
  {
    question: "Quel panneau de contrôle est utilisé ?",
    answer:
      "Chaque Serveur Cloud géré est livré avec un Control Panel moderne qui vous permet de gérer vos sites, bases de données, emails et sauvegardes depuis une interface intuitive, sans ligne de commande.",
  },
];

const comparisonRows: { label: string; vps: string; cloud: string }[] = [
  { label: "Gestion du serveur", vps: "À votre charge", cloud: "Assurée par notre équipe" },
  { label: "Mises à jour de sécurité", vps: "Manuelles", cloud: "Automatiques" },
  { label: "Supervision", vps: "Infrastructure uniquement", cloud: "Serveur complet, 24/7" },
  { label: "Panneau de contrôle", vps: "En option (WHM/cPanel)", cloud: "Control Panel moderne inclus" },
  { label: "Niveau technique requis", vps: "Avancé (administration système)", cloud: "Aucun" },
  { label: "Idéal pour", vps: "Développeurs et administrateurs système", cloud: "Entreprises, sites à fort trafic, e-commerce" },
];

export default function ServeursCloud() {
  return (
    <>
      <SEO
        title="Serveurs Cloud Gérés Gabon | Hébergement Cloud Managé - SPIDERHOSTER"
        description="Serveurs cloud gérés au Gabon dès 52 000 FCFA/mois : maintenance assurée, sécurité avancée, sites illimités, support 24/7. Zéro gestion technique."
        url="https://spiderhoster.com/serveurs-cloud"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Cloud}
          badgeLabel="Serveurs Cloud Gérés"
          titlePrefix="Serveurs Cloud"
          titleHighlight="Gérés"
          description="Toute la puissance du cloud, sans la complexité de sa gestion : maintenance, sécurité et mises à jour assurées par notre équipe, 24 heures sur 24"
          backgroundImage="/generated/serveur-cloud-gere.png"
          imageAlt="Serveurs Cloud gérés au Gabon - SPIDERHOSTER"
          primaryCta={{
            label: "Choisir mon Serveur Cloud",
            href: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres",
          }}
          secondaryCta={{ label: "Voir les forfaits", href: "#offres" }}
          stats={[
            { icon: Wrench, value: "100%", label: "Géré par nous" },
            { icon: Globe2, value: "99.99%", label: "Uptime garanti" },
            { icon: Headphones, value: "24/7", label: "Support premium" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Pourquoi le Cloud géré"
          title="Toute la puissance du cloud,"
          highlight="sans la complexité"
          subtitle="Concentrez-vous sur votre activité, nous nous occupons de l'infrastructure"
          features={avantages}
        />

        <section className="py-20 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Comparatif
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold mb-4 text-foreground">
                VPS non géré ou <span className="text-primary">Serveur Cloud géré</span> ?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Choisissez la formule adaptée à votre niveau technique et au temps que vous souhaitez consacrer à la gestion de votre serveur
              </p>
            </div>
            <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-foreground">Critère</TableHead>
                    <TableHead className="text-muted-foreground">VPS non géré</TableHead>
                    <TableHead className="bg-primary/5 text-primary font-bold">Serveur Cloud géré</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonRows.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-semibold text-foreground">{row.label}</TableCell>
                      <TableCell className="text-muted-foreground">{row.vps}</TableCell>
                      <TableCell className="bg-primary/5 font-medium text-foreground">{row.cloud}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="text-center mt-8">
              <Link href="/hebergement-vps" className="text-sm font-semibold text-primary underline hover:no-underline">
                Voir le détail de nos forfaits VPS non gérés →
              </Link>
            </div>
          </div>
        </section>

        <PricingSection
          id="offres"
          badgeLabel="Nos Forfaits"
          title="Forfaits Serveur Cloud géré"
          subtitle="Des ressources dédiées, une maintenance assurée, pour une tranquillité totale"
          plans={forfaits}
          footnote="💳 Paiements acceptés : Airtel Money, Moov Money, Carte bancaire, Virement, Chèque, Espèces"
        />
        <IncludedFeaturesSection
          badgeLabel="Inclus Partout"
          title="Commun à tous les Serveurs Cloud"
          subtitle="Chaque forfait Serveur Cloud géré inclut ces fonctionnalités, sans exception"
          categories={includedFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Questions fréquentes"
          subtitle="Tout ce que vous devez savoir sur nos Serveurs Cloud gérés"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}