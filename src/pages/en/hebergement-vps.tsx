import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { PricingSection, type PricingPlan } from "@/components/shared/PricingSection";
import { PageFAQ, type FAQItem } from "@/components/shared/PageFAQ";
import Link from "next/link";
import { Server, Cpu, HardDrive, Network, Shield, Zap, LayoutDashboard, Terminal, Info, Headphones } from "lucide-react";

const commonFeatures = [
  "Enterprise-grade SSD storage",
  "Fast provisioning",
  "Unlimited bandwidth",
  "Service level guarantee",
  "Hardware RAID",
  "Out-of-band console",
  "1Tbit/s+ Anti-DDoS",
  "Windows and Linux support",
  "No contract",
];

const forfaits: PricingPlan[] = [
  {
    name: "VPS Start",
    description: "To get started with dedicated resources",
    price: "23 900",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveur-prive-virtuel/vps2",
    features: [
      "2 vCPU Core",
      "2 GB RAM",
      "50 GB disk space",
      "100 Mbps port speed",
      ...commonFeatures,
    ],
  },
  {
    name: "VPS Business",
    description: "Performance and resources for demanding applications",
    price: "37 900",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveur-prive-virtuel/vps4",
    features: [
      "4 vCPU Core",
      "4 GB RAM",
      "75 GB disk space",
      "250 Mbps port speed",
      ...commonFeatures,
    ],
    popular: true,
  },
  {
    name: "VPS Performance",
    description: "Maximum resources for mission-critical infrastructure",
    price: "70 900",
    period: "/month",
    url: "https://portail.spiderhoster.com/index.php?rp=/store/serveur-prive-virtuel/vps6-1",
    features: [
      "6 vCPU Core",
      "8 GB RAM",
      "100 GB disk space",
      "500 Mbps port speed",
      ...commonFeatures,
    ],
  },
];

const operatingSystems: { name: string; slug?: string }[] = [
  { name: "CentOS", slug: "centos" },
  { name: "AlmaLinux 9", slug: "almalinux" },
  { name: "Debian 11", slug: "debian" },
  { name: "Ubuntu 22.04", slug: "ubuntu" },
  { name: "Oracle Linux 9" },
];

const avantages: FeatureItem[] = [
  {
    icon: Cpu,
    title: "Dedicated processors",
    description: "High-frequency dedicated vCPUs with no resource sharing for consistent performance",
  },
  {
    icon: HardDrive,
    title: "Ultra-fast NVMe storage",
    description: "NVMe SSD drives delivering exceptional read/write speeds",
  },
  {
    icon: Network,
    title: "High-capacity network",
    description: "Redundant network connectivity with guaranteed bandwidth and low latency",
  },
  {
    icon: Shield,
    title: "Enhanced security",
    description: "1Tbit/s+ DDoS protection, configurable firewall and full resource isolation",
  },
  {
    icon: Zap,
    title: "Instant provisioning",
    description: "Your VPS is deployed and operational within minutes",
  },
  {
    icon: Server,
    title: "Full root access",
    description: "Complete control of your server with root SSH access and your choice of Linux distribution",
  },
];

const faq: FAQItem[] = [
  {
    question: "What is a VPS and how does it differ from shared hosting?",
    answer:
      "A VPS (Virtual Private Server) gives you dedicated resources (CPU, RAM, storage) isolated from other users, unlike shared hosting where resources are shared. You get full root access and total configuration freedom.",
  },
  {
    question: "Can I install my own operating system?",
    answer:
      "Yes, our VPS plans let you choose among several Linux distributions (Ubuntu, Debian, CentOS, AlmaLinux) and reinstall them at any time from your control panel.",
  },
  {
    question: "Are the resources really dedicated?",
    answer:
      "Yes, the CPU and RAM allocated to your VPS Business and Performance plans are guaranteed and never oversold to other customers, unlike many competitors.",
  },
  {
    question: "How does DDoS protection work?",
    answer:
      "All our VPS plans are protected by a DDoS mitigation system capable of absorbing over 1Tbit/s of malicious traffic, automatically filtered before reaching your server.",
  },
  {
    question: "Can I scale my VPS later?",
    answer:
      "Yes, you can upgrade to a higher plan at any time from your client panel, with minimal service interruption.",
  },
  {
    question: "Is technical support included for server management?",
    answer:
      "Our support is available 24/7 for infrastructure-related questions (network, hardware, connectivity). Application-level management of your server remains your responsibility, but our team can advise you.",
  },
  {
    question: "Can I get an additional dedicated IP address?",
    answer:
      "Yes, additional IPv4 and IPv6 addresses can be added to your VPS on request, for an extra cost depending on availability.",
  },
];

const commonVpsFeatures: FeatureItem[] = [
  {
    icon: Terminal,
    title: "Full root access",
    description: "Complete, unrestricted control of your server via root administrator access",
  },
  {
    icon: LayoutDashboard,
    title: "WHM/cPanel panel",
    description: "WHM/cPanel license available as an option to easily manage your VPS",
  },
  {
    icon: Network,
    title: "IPv6 support",
    description: "Full compatibility with the IPv6 protocol alongside your dedicated IPv4",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    description: "A technical team available at any time for your VPS infrastructure",
  },
];

export default function HebergementVPS() {
  return (
    <>
      <SEO
        title="VPS Hosting Gabon | NVMe Virtual Private Server - SPIDERHOSTER"
        description="VPS in Gabon from 23,900 FCFA/month: dedicated vCPUs, NVMe storage, 1Tbit/s+ DDoS protection, full root access. Instant deployment."
        url="https://spiderhoster.com/en/hebergement-vps"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Server}
          badgeLabel="High-Performance VPS Servers"
          titlePrefix="VPS Hosting"
          titleHighlight="Gabon"
          description="Virtual private servers with dedicated resources, ultra-fast NVMe storage and full root access for your most demanding applications"
          backgroundImage="/hebergement-vps-gabon.png"
          imageAlt="VPS Hosting in Gabon - SPIDERHOSTER"
          primaryCta={{
            label: "Choose my VPS",
            href: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-vps",
          }}
          secondaryCta={{ label: "View plans", href: "#offres" }}
          stats={[
            { icon: Server, value: "Root", label: "SSH access" },
            { icon: HardDrive, value: "NVMe", label: "Fast SSD" },
            { icon: Shield, value: "1Tb+", label: "DDoS protection" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Our Advantages"
          title="Power dedicated to your"
          highlight="infrastructure"
          subtitle="Guaranteed resources and total freedom to deploy your most critical applications"
          features={avantages}
        />

        <section className="py-20 lg:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 mb-4">
                <span className="text-sm font-mono font-semibold text-primary">Operating Systems</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold text-foreground mb-4">
                Choose your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">preferred OS</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                All our VPS plans are compatible with the most widely used Linux distributions, installed in just a few clicks from your control panel
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto mb-16">
              {operatingSystems.map((os) => (
                <div key={os.name} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex flex-col items-center gap-3 p-6 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card text-center h-full">
                    {os.slug ? (
                      <img src={`https://cdn.simpleicons.org/${os.slug}`} alt={os.name} className="h-10 w-10" />
                    ) : (
                      <div className="h-10 w-10 flex items-center justify-center">
                        <Terminal className="h-9 w-9 text-primary" />
                      </div>
                    )}
                    <span className="text-sm font-mono font-semibold text-foreground">{os.name}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-10 blur-xl rounded-2xl" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                  <LayoutDashboard className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-mono font-bold text-white mb-3">
                    Need a management interface? Add cPanel
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Prefer to manage your server through a graphical interface rather than the command line? Order a cPanel/WHM license alongside your VPS to easily manage your sites, databases, email accounts and backups, without advanced technical skills. Ideal for agencies and teams managing multiple clients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-4 pb-0">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4">
              <Info className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80">
                <strong className="text-foreground">Unmanaged VPS:</strong> you get full root access and are responsible for managing your server (system, application security, updates). Our support remains available 24/7 for any infrastructure-related question. Prefer a turnkey solution?{" "}
                <Link href="/en/serveurs-cloud" className="font-semibold text-accent underline hover:no-underline">
                  Discover our managed Cloud Servers
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <PricingSection
          id="offres"
          badgeLabel="Our Plans"
          title="VPS server plans"
          subtitle="Dedicated resources tailored to your infrastructure's growth"
          plans={forfaits}
          footnote="💳 Accepted payments: Airtel Money, Moov Money, Credit card, Bank transfer, Check, Cash"
        />
        <FeatureGrid
          badgeLabel="Included Everywhere"
          title="Common features for"
          highlight="all VPS plans"
          subtitle="Every VPS plan includes these features, no exceptions"
          features={commonVpsFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our VPS servers"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}