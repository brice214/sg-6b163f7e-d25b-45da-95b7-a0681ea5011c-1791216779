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
    title: "Zero maintenance",
    description: "Our team handles system updates, security patches and server monitoring for you",
  },
  {
    icon: Gauge,
    title: "Scalable resources",
    description: "Scale CPU, RAM and storage at any time as your traffic grows",
  },
  {
    icon: Globe2,
    title: "Redundant infrastructure",
    description: "Data centers distributed worldwide with 99.99% guaranteed availability",
  },
  {
    icon: Rocket,
    title: "Built for load",
    description: "Stable performance even during traffic spikes, ideal for e-commerce and SaaS applications",
  },
];

const forfaits: PricingPlan[] = [
  {
    name: "Bronze",
    description: "To get started with peace of mind",
    price: "52000",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/bronze",
    features: [
      "2 vCPU Core",
      "4 GB RAM DDR4",
      "80 GB NVMe SSD",
      "4 TB Bandwidth",
      "Unlimited websites",
      "Modern Control Panel",
      "Support & security updates",
    ],
  },
  {
    name: "Silver",
    description: "The choice of the majority",
    price: "104900",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/argent",
    features: [
      "4 vCPU Core",
      "8 GB RAM DDR4",
      "160 GB NVMe SSD",
      "5 TB Bandwidth",
      "Unlimited websites",
      "Modern Control Panel",
      "Support & security updates",
    ],
    popular: true,
  },
  {
    name: "Gold",
    description: "Maximum performance",
    price: "157500",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/or",
    features: [
      "8 vCPU Core",
      "16 GB RAM DDR4",
      "320 GB NVMe SSD",
      "10 TB Bandwidth",
      "Unlimited websites",
      "Modern Control Panel",
      "Support & security updates",
    ],
  },
];

const includedFeatures: FeatureCategory[] = [
  {
    icon: Layers,
    title: "Features",
    items: [
      "Unlimited websites",
      "Intuitive control panel",
      "Free CDN and Edge caching",
      "Stress-free migrations",
      "Free backups",
      "Unlimited SSL certificates",
      "Unlimited mailboxes",
      "Free web acceleration suite",
      "Built-in AI assistant",
    ],
  },
  {
    icon: Headphones,
    title: "Support & Service",
    items: [
      "24/7 premium support",
      "99.99% guaranteed uptime",
      "Data centers worldwide",
      "Eco-friendly hosting",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Advanced Security",
    items: [
      "Enterprise-grade anti-DDoS protection",
      "Web application firewall (WAF)",
      "Anti-bot protection",
      "Automatic malware scanning",
      "FTP security lock",
      "Two-factor authentication",
      "Brute-force attack protection",
    ],
  },
  {
    icon: Code2,
    title: "Developer Tools",
    wide: true,
    items: [
      "Unlimited databases",
      "Unlimited PHP Workers",
      "PHP-FPM and OPCache",
      "Multi-PHP support",
      "Free Redis and ElasticSearch",
      "SSH/SFTP access",
      "Unlimited Cron jobs",
      "Unlimited FTP accounts",
      "Git version control",
      "Full DNS management",
      "Online file manager",
      "Dedicated tools for WordPress, Magento, Laravel",
    ],
  },
];

const faq: FAQItem[] = [
  {
    question: "What is a managed cloud server?",
    answer:
      "It's a cloud infrastructure whose maintenance (system updates, security, monitoring) is fully handled by the SPIDERHOSTER team. Unlike a traditional VPS, you don't have to manage the server yourself: you focus on your site or application.",
  },
  {
    question: "What's the difference with an unmanaged VPS?",
    answer:
      "With an unmanaged VPS, you're solely responsible for system administration (OS, security, updates). With a managed Cloud Server, our team handles all the technical maintenance, security patches and 24/7 monitoring.",
  },
  {
    question: "Can I change plans at any time?",
    answer:
      "Yes, you can upgrade to a higher plan (Bronze, Silver, Gold) at any time from your client panel, with minimal service interruption.",
  },
  {
    question: "Are security updates automatic?",
    answer:
      "Yes, our team automatically applies critical security patches and continuously monitors your server to detect any anomaly.",
  },
  {
    question: "How many sites can I host on a managed Cloud Server?",
    answer:
      "All our managed Cloud Server plans include unlimited websites, regardless of the plan chosen (Bronze, Silver or Gold).",
  },
  {
    question: "Which control panel is used?",
    answer:
      "Every managed Cloud Server comes with a modern Control Panel that lets you manage your sites, databases, emails and backups from an intuitive interface, with no command line required.",
  },
];

const comparisonRows: { label: string; vps: string; cloud: string }[] = [
  { label: "Server management", vps: "Your responsibility", cloud: "Handled by our team" },
  { label: "Security updates", vps: "Manual", cloud: "Automatic" },
  { label: "Monitoring", vps: "Infrastructure only", cloud: "Full server, 24/7" },
  { label: "Control panel", vps: "Optional (WHM/cPanel)", cloud: "Modern Control Panel included" },
  { label: "Technical level required", vps: "Advanced (system administration)", cloud: "None" },
  { label: "Ideal for", vps: "Developers and system administrators", cloud: "Businesses, high-traffic sites, e-commerce" },
];

export default function ServeursCloud() {
  return (
    <>
      <SEO
        title="Managed Cloud Servers Gabon | Managed Cloud Hosting - SPIDERHOSTER"
        description="Managed cloud servers in Gabon from 52,000 FCFA/month: maintenance handled, advanced security, unlimited sites, 24/7 support. Zero technical management."
        url="https://spiderhoster.com/en/serveurs-cloud"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Cloud}
          badgeLabel="Managed Cloud Servers"
          titlePrefix="Managed Cloud"
          titleHighlight="Servers"
          description="All the power of the cloud, without the complexity of managing it: maintenance, security and updates handled by our team, 24 hours a day"
          backgroundImage="/generated/serveur-cloud-gere.png"
          imageAlt="Managed Cloud Servers in Gabon - SPIDERHOSTER"
          primaryCta={{
            label: "Choose my Cloud Server",
            href: "https://portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres",
          }}
          secondaryCta={{ label: "View plans", href: "#offres" }}
          stats={[
            { icon: Wrench, value: "100%", label: "Managed for you" },
            { icon: Globe2, value: "99.99%", label: "Guaranteed uptime" },
            { icon: Headphones, value: "24/7", label: "Premium support" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Why managed Cloud"
          title="All the power of the cloud,"
          highlight="none of the complexity"
          subtitle="Focus on your business, we take care of the infrastructure"
          features={avantages}
        />

        <section className="py-20 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                Comparison
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold mb-4 text-foreground">
                Unmanaged VPS or <span className="text-primary">managed Cloud Server?</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Choose the plan that matches your technical level and how much time you want to spend managing your server
              </p>
            </div>
            <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-foreground">Criteria</TableHead>
                    <TableHead className="text-muted-foreground">Unmanaged VPS</TableHead>
                    <TableHead className="bg-primary/5 text-primary font-bold">Managed Cloud Server</TableHead>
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
              <Link href="/en/hebergement-vps" className="text-sm font-semibold text-primary underline hover:no-underline">
                See the details of our unmanaged VPS plans →
              </Link>
            </div>
          </div>
        </section>

        <PricingSection
          id="offres"
          badgeLabel="Our Plans"
          title="Managed Cloud Server plans"
          subtitle="Dedicated resources, maintenance handled for you, for total peace of mind"
          plans={forfaits}
          footnote="💳 Accepted payments: Airtel Money, Moov Money, Credit card, Bank transfer, Check, Cash"
        />
        <IncludedFeaturesSection
          badgeLabel="Included Everywhere"
          title="Common to all Cloud Servers"
          subtitle="Every managed Cloud Server plan includes these features, no exceptions"
          categories={includedFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our managed Cloud Servers"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}