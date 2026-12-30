import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { PricingSection, type PricingPlan } from "@/components/shared/PricingSection";
import { IncludedFeaturesSection, type FeatureCategory } from "@/components/shared/IncludedFeaturesSection";
import { PageFAQ, type FAQItem } from "@/components/shared/PageFAQ";
import { Sparkles, Zap, Shield, Database, Layers, RefreshCw, Settings, Rocket, ShieldCheck } from "lucide-react";

const plans: PricingPlan[] = [
  {
    name: "WP Lanceur",
    description: "Perfect to get started with WordPress",
    priceMonthly: "1490",
    priceAnnually: "17880",
    renewalMonthly: "3590",
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-lanceur&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-lanceur&billingcycle=annually",
    features: [
      "10 GB storage",
      "Unlimited Bandwidth",
      "1 Database",
      "1 Subdomain",
      "10 Email Accounts",
      "WordPress staging",
      "WordPress management tools",
      "Free SSL Certificate",
      "WP-CLI and SSH",
      "24/7 Support",
    ],
  },
  {
    name: "WP Pro",
    description: "For high-performing professional sites",
    priceMonthly: "2990",
    priceAnnually: "35880",
    renewalMonthly: "4890",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-pro&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-pro&billingcycle=annually",
    features: [
      "30 GB storage",
      "Unlimited Bandwidth",
      "1 Database",
      "2 Subdomains",
      "20 Email Accounts",
      "WordPress staging",
      "WordPress management tools",
      "Free SSL Certificate",
      "WP-CLI and SSH",
      "24/7 Support",
    ],
    popular: true,
  },
  {
    name: "WP Premium",
    description: "Maximum performance for WordPress",
    priceMonthly: "4990",
    priceAnnually: "59880",
    renewalMonthly: "7990",
    freeDomainFirstYear: true,
    urlMonthly: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-premium&billingcycle=monthly",
    urlAnnually: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress/wordpress-premium&billingcycle=annually",
    features: [
      "Unlimited Web Space",
      "Unlimited Bandwidth",
      "1 Database",
      "5 Subdomains",
      "30 Email Accounts",
      "WordPress staging",
      "WordPress management tools",
      "Free SSL Certificate",
      "WP-CLI and SSH",
      "24/7 Support",
    ],
  },
];

const optimizations: FeatureItem[] = [
  {
    icon: Zap,
    title: "Advanced WordPress caching",
    description: "Multi-level caching system (page, object, opcode) for maximum performance",
  },
  {
    icon: Layers,
    title: "Staging environment",
    description: "Test your changes on a copy before publishing to production",
  },
  {
    icon: RefreshCw,
    title: "Automatic updates",
    description: "WordPress, themes and plugins always kept up to date automatically for your security",
  },
  {
    icon: Settings,
    title: "WordPress Manager",
    description: "Dedicated interface to easily manage all your WordPress sites from one place",
  },
  {
    icon: Database,
    title: "Optimized database",
    description: "MariaDB optimized specifically for WordPress with query cache",
  },
  {
    icon: Shield,
    title: "Enhanced security",
    description: "Application firewall, attack protection and malware detection",
  },
];

const faq: FAQItem[] = [
  {
    question: "What is optimized WordPress hosting?",
    answer: "It's hosting specially configured for WordPress with advanced caching, automatic updates, staging environment and dedicated management tools to guarantee maximum performance and security.",
  },
  {
    question: "Is WordPress pre-installed?",
    answer: "Yes, WordPress is pre-installed and ready to use. You can start building your site immediately after ordering.",
  },
  {
    question: "What is a staging environment?",
    answer: "It's a copy of your site where you can test changes (themes, plugins, content) before applying them to your live site. Available starting with the WP Pro plan.",
  },
  {
    question: "Are updates automatic?",
    answer: "Yes, WordPress, your themes and plugins are updated automatically to ensure security. You can also manage updates manually if you prefer.",
  },
  {
    question: "Can I migrate my existing WordPress site?",
    answer: "Absolutely! We offer free migration. Our technical team transfers your site with no service interruption.",
  },
  {
    question: "Which plugins are recommended?",
    answer: "We recommend lightweight, well-coded plugins. Our team can advise you on the best plugins for your needs while maintaining optimal performance.",
  },
  {
    question: "Is WordPress caching included?",
    answer: "Yes, we integrate a multi-level caching system (page, object, opcode) optimized specifically for WordPress, with no extra plugin needed.",
  },
  {
    question: "Can I use any theme or plugin?",
    answer: "Yes, you can install any WordPress theme or plugin. We do recommend well-coded extensions to maintain performance.",
  },
];

const wpIncludedFeatures: FeatureCategory[] = [
  {
    icon: Rocket,
    title: "Advanced WordPress Features",
    items: [
      "WordPress staging environment",
      "Built-in WordPress manager",
      "StackCache® optimization",
      "WordPress cloning",
      "Automatic updates",
      "WordPress checksum report",
      "WP-CLI",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    items: [
      "DDoS attack protection and WAF",
      "Malware scanning",
      "Login security",
      "Free SSL certificates",
    ],
  },
];

export default function WordPressHosting() {
  return (
    <>
      <SEO
        title="WordPress Hosting Gabon | Optimized & Ultra-Fast - SPIDERHOSTER"
        description="WordPress hosting in Gabon from 1,490 FCFA/month: advanced cache, staging, automatic updates, WP Manager. 5-second install."
        url="https://spiderhoster.com/en/hebergement-wordpress"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Sparkles}
          badgeLabel="Optimized WordPress Hosting"
          titlePrefix="WordPress Hosting"
          titleHighlight="Gabon"
          description="Optimized WordPress hosting with advanced caching, staging, automatic updates and simplified management for exceptional performance"
          backgroundImage="/Hebergement-WordPress-Gabon.png"
          imageAlt="WordPress hosting in Gabon with WordPress logo - SPIDERHOSTER"
          primaryCta={{
            label: "Choose my plan",
            href: "https://portail.spiderhoster.com/index.php?rp=/store/hebergement-wordpress",
          }}
          secondaryCta={{ label: "See plans", href: "#offres" }}
          stats={[
            { icon: Zap, value: "3x", label: "Faster" },
            { icon: RefreshCw, value: "Auto", label: "Updates" },
            { icon: Settings, value: "Pro", label: "WP Manager" },
          ]}
        />
        <FeatureGrid
          badgeLabel="Included Optimizations"
          title="Built for"
          highlight="WordPress performance"
          subtitle="Advanced features to maximize the performance and security of your WordPress sites"
          features={optimizations}
        />
        <PricingSection
          id="offres"
          badgeLabel="Our Plans"
          title="WordPress hosting plans"
          subtitle="From personal blogs to e-commerce stores, find the plan that fits your project"
          plans={plans}
          billingToggle
          footnote="💳 Accepted payments: Airtel Money, Moov Money, Credit card, Bank transfer, Check, Cash"
        />
        <IncludedFeaturesSection
          badgeLabel="Included Everywhere"
          title="Common to all WordPress plans"
          subtitle="Every WordPress plan includes these features, no exceptions"
          categories={wpIncludedFeatures}
        />
        <PageFAQ
          badgeLabel="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our WordPress hosting"
          faqs={faq}
        />
        <Footer />
      </div>
    </>
  );
}