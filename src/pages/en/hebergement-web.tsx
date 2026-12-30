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

const plans: PricingPlan[] = [
  {
    name: "Lanceur",
    description: "Perfect to get started",
    priceMonthly: "990",
    priceAnnually: "11880",
    renewalMonthly: "1590",
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/lanceur&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/lanceur&billingcycle=annually",
    features: [
      "2 GB Web Space",
      "Unlimited Bandwidth",
      "1 Database",
      "1 Subdomain",
      "10 Email Accounts",
      "Free SSL Certificate",
      "Optimized WordPress",
      "24/7 Support",
    ],
  },
  {
    name: "Business",
    description: "Our best-value plan",
    priceMonthly: "1790",
    priceAnnually: "21480",
    renewalMonthly: "3590",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/business&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/business&billingcycle=annually",
    features: [
      "300 GB Web Space",
      "Unlimited Bandwidth",
      "4 Databases",
      "4 Subdomains",
      "20 Email Accounts",
      "Free SSL Certificate",
      "Optimized WordPress",
      "24/7 Support",
    ],
    popular: true,
  },
  {
    name: "Pro",
    description: "Maximum performance",
    priceMonthly: "2890",
    priceAnnually: "34680",
    renewalMonthly: "4940",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/pro&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/pro&billingcycle=annually",
    features: [
      "500 GB Web Space",
      "Unlimited Bandwidth",
      "10 Databases",
      "10 Subdomains",
      "30 Email Accounts",
      "Free SSL Certificate",
      "Optimized WordPress",
      "24/7 Support",
    ],
  },
  {
    name: "Premium",
    description: "For demanding projects",
    priceMonthly: "6590",
    priceAnnually: "79080",
    renewalMonthly: "8950",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/premium&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web/premium&billingcycle=annually",
    features: [
      "Unlimited Web Space",
      "Unlimited Bandwidth",
      "Unlimited Databases",
      "Unlimited Subdomains",
      "5 Extra Domains",
      "Unlimited Email Accounts",
      "Free SSL Certificate",
      "Optimized WordPress",
      "24/7 Support",
    ],
  },
];

const advantages: FeatureItem[] = [
  {
    icon: Zap,
    title: "Ultra-fast performance",
    description: "NVMe SSD servers and a global CDN for lightning-fast load times.",
  },
  {
    icon: Shield,
    title: "Maximum security",
    description: "Free SSL, 1Tbit/s+ DDoS protection, web application firewall and automatic malware scanning.",
  },
  {
    icon: Server,
    title: "Reliable infrastructure",
    description: "99.9% uptime guarantee, redundant servers and certified data centers.",
  },
  {
    icon: Globe,
    title: "Free global CDN",
    description: "Content delivery from global data centers with no bandwidth limits.",
  },
  {
    icon: HardDrive,
    title: "Fast SSD storage",
    description: "Ultra-fast NVMe SSD drives for optimal performance.",
  },
  {
    icon: Check,
    title: "Free migration",
    description: "Our team migrates your site for free with no service interruption.",
  },
];

const faq: FAQItem[] = [
  {
    question: "What is web hosting?",
    answer:
      "Web hosting is a service that makes your website accessible on the internet 24/7. We store your files on our high-performance servers and ensure continuous availability.",
  },
  {
    question: "Can I host multiple sites with a single plan?",
    answer:
      "Yes! The Business plan lets you host up to 5 sites, and the Premium plan offers unlimited websites.",
  },
  {
    question: "Is SSL included?",
    answer: "Yes, all our plans include a free SSL certificate to secure your site with HTTPS.",
  },
  {
    question: "What is the uptime guarantee?",
    answer: "We guarantee 99.9% uptime thanks to our redundant infrastructure and high-performance servers.",
  },
  {
    question: "Can I migrate my existing site for free?",
    answer:
      "Absolutely! We offer free migration on all our plans. Our technical team transfers your site with no service interruption.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept Airtel Money, Moov Money, credit cards, bank transfers, checks and cash payments.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time based on your needs. Changes take effect immediately.",
  },
];

const includedFeatures: FeatureCategory[] = [
  {
    icon: Zap,
    title: "Speed & Reliability",
    items: [
      "100% SSD web space",
      "Free CDN for you and your clients",
      "Global data center locations",
      "Isolation technology, WAF and DDoS protection",
      "Web acceleration suite",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security Features",
    items: [
      "Daily malware scanning",
      "FTP security lock",
      "Block visitors by IP address or country",
      "File permissions checker",
      "Built-in web application firewall",
      "Two-factor authentication",
      "Hotlink protection",
      "Brute-force login attack protection",
    ],
  },
  {
    icon: Mail,
    title: "Email Features",
    items: [
      "Unlimited 10 GB mailboxes",
      "Unlimited email forwarders",
      "Unlimited autoresponders",
      "Catch-all address support",
      "Webmail for you and your clients",
      "Antivirus and antispam protection",
      "Allow list and deny list management",
      "Mailbox autodiscovery support",
      "Email subaddressing",
      "Automatic email migrations",
      "Encrypted SSL/TLS access",
    ],
  },
  {
    icon: Settings,
    title: "Hosting Features",
    wide: true,
    items: [
      "Free website builder",
      "PHP 5.3, 5.4, 5.5, 5.6, 7.0, 7.1, 7.2, 7.3, 7.4, 8.0, 8.1, 8.2, 8.3 and 8.4",
      "Advanced PHP-FPM process management with dedicated Opcache performance",
      "Popular PHP modules",
      "Ioncube PHP loader",
      "Perl, Python 2 and 3, and Ruby",
      "StackCP client control panel – white-label or customizable",
      "Precisely control which features your clients can access",
      "Built-in customer helpdesk",
      "Two-factor authentication for your clients",
      "70+ one-click installers",
      "Website bandwidth + visit reports",
      "phpMyAdmin database manager",
      "Website and database backup/restore",
      "Website password manager",
      "Online file manager",
      "Access/error logs",
      "On-demand malware scanning",
      "SSH access with two-factor authentication",
      "Directory indexing",
      "Sitemap generator",
      "One-click Gmail and Office 365 DNS setup",
      "Custom error pages",
      "Built-in Git version control",
    ],
  },
];

export default function WebHosting() {
  return (
    <>
      <SEO
        title="Web Hosting Gabon | Free SSL, CDN & 99.9% Uptime - SPIDERHOSTER"
        description="Web hosting in Gabon from 990 FCFA/month: free SSL, global CDN, DDoS protection, free migration. 24/7 support in Libreville. Free quote."
        url="https://spiderhoster.com/en/hebergement-web"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Globe}
          badgeLabel="Professional Web Hosting"
          titlePrefix="Web Hosting"
          titleHighlight="Gabon"
          description="Reliable, high-performance infrastructure to host your websites with free SSL, global CDN and a 99.9% uptime guarantee"
          backgroundImage="/generated/web-hosting-network.png"
          imageAlt="SPIDERHOSTER web hosting infrastructure"
          primaryCta={{ label: "Choose my plan", href: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-web" }}
          secondaryCta={{ label: "See plans", href: "#offres" }}
          stats={[
            { icon: Clock, value: "99.9%", label: "Guaranteed uptime" },
            { icon: Shield, value: "SSL", label: "Free certificate" },
            { icon: Zap, value: "24/7", label: "Expert support" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Our Advantages"
          title="Infrastructure built for"
          highlight="performance"
          subtitle="Cutting-edge infrastructure to guarantee performance, security and availability"
          features={advantages}
        />
        <PricingSection
          id="offres"
          badgeLabel="Our Plans"
          title="Web hosting plans"
          subtitle="Solutions tailored to every need, from a simple blog to an e-commerce store"
          plans={plans}
          billingToggle
          footnote="💳 Accepted payments: Airtel Money, Moov Money, Credit card, Bank transfer, Check, Cash"
        />
        <IncludedFeaturesSection
          badgeLabel="Included Everywhere"
          title="Common to all plans"
          subtitle="Every web hosting plan includes these features, no exceptions"
          categories={includedFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our web hosting"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}