import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { parsePriceToNumber } from "@/lib/i18n/portal";

export interface PricingPlan {
  name: string;
  description: string;
  price?: string;
  period?: string;
  url?: string;
  priceMonthly?: string;
  priceAnnually?: string;
  urlMonthly?: string;
  urlAnnually?: string;
  renewalMonthly?: string;
  freeDomainFirstYear?: boolean;
  features: string[];
  popular?: boolean;
}

interface PricingSectionProps {
  id?: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  plans: PricingPlan[];
  footnote?: string;
  billingToggle?: boolean;
}

export function PricingSection({
  id,
  badgeLabel,
  title,
  subtitle,
  plans,
  footnote,
  billingToggle = false,
}: PricingSectionProps) {
  const [isAnnual, setIsAnnual] = useState(false);
  const { locale, withPortalParams, formatPlanPrice } = useLanguage();

  const monthlyLabel = locale === "en" ? "Monthly" : "Mensuel";
  const annualLabel = locale === "en" ? "Yearly" : "Annuel";
  const popularLabel = locale === "en" ? "\u2b50 Most Popular \u2b50" : "\u2b50 Le plus populaire \u2b50";
  const chooseLabel = locale === "en" ? "Choose " : "Choisir ";
  const perMonthLabel = locale === "en" ? "/month" : "/mois";
  const perYearLabel = locale === "en" ? "/year" : "/an";
  const thenLabel = locale === "en" ? "Then" : "Puis";
  const freeDomainLabel =
    locale === "en"
      ? "\ud83c\udf81 Free domain name for the first year"
      : "\ud83c\udf81 Nom de domaine gratuit la 1\u00e8re ann\u00e9e";
  const gridColsClass = plans.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4 max-w-7xl" : "md:grid-cols-3 max-w-6xl";

  return (
    <section id={id} className="py-20 lg:py-32 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {badgeLabel}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold mb-4 text-foreground">{title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">{subtitle}</p>

          {billingToggle && (
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className={`text-sm font-medium transition-colors ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                {monthlyLabel}
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
                  isAnnual ? "bg-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    isAnnual ? "translate-x-8" : "translate-x-1"
                  }`}
                />
              </button>
              <span className={`text-sm font-medium transition-colors ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                {annualLabel}
              </span>
            </div>
          )}
        </div>

        <div className={`grid ${gridColsClass} gap-8 mx-auto`}>
          {plans.map((plan) => {
            const rawPrice = billingToggle ? (isAnnual ? plan.priceAnnually : plan.priceMonthly) : plan.price;
            const displayPeriod = billingToggle ? (isAnnual ? perYearLabel : perMonthLabel) : plan.period;
            const rawUrl = billingToggle ? (isAnnual ? plan.urlAnnually : plan.urlMonthly) : plan.url;
            const displayUrl = rawUrl ? withPortalParams(rawUrl) : rawUrl;
            const priceValue = formatPlanPrice(parsePriceToNumber(rawPrice || "0"));
            const renewalRaw = plan.renewalMonthly
              ? parsePriceToNumber(plan.renewalMonthly) * (isAnnual ? 12 : 1)
              : null;
            const renewalValue = renewalRaw ? formatPlanPrice(renewalRaw) : null;

            return (
              <div key={plan.name} className={`relative group ${plan.popular ? "md:-mt-4" : ""}`}>
                <div
                  className={`absolute inset-0 ${
                    plan.popular ? "bg-primary/20" : "bg-white/5"
                  } rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity`}
                />

                <div
                  className={`relative ${plan.popular ? "bg-blue-600" : "bg-slate-900"} border-2 ${
                    plan.popular ? "border-blue-500" : "border-slate-800"
                  } rounded-2xl p-8 h-full flex flex-col`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white border-none">
                      {popularLabel}
                    </Badge>
                  )}

                  <div className="mb-6">
                    <h3 className="text-2xl font-bold font-mono mb-2 text-white">{plan.name}</h3>
                    <p className="text-sm text-gray-300">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold font-mono text-white">{priceValue.amount}</span>
                      <span className="text-gray-300">{priceValue.label}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{displayPeriod}</p>
                    {renewalValue && (
                      <p className="text-xs text-gray-400 mt-1">
                        {thenLabel} {renewalValue.amount}{renewalValue.label}{displayPeriod}
                      </p>
                    )}
                    {billingToggle && isAnnual && plan.freeDomainFirstYear && (
                      <p className="text-xs text-accent font-semibold mt-2">{freeDomainLabel}</p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-200">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className={`w-full ${
                      plan.popular ? "bg-white text-blue-600 hover:bg-gray-100" : "bg-slate-800 hover:bg-slate-700 text-white"
                    } group/btn`}
                  >
                    <a href={displayUrl} target="_blank" rel="noopener noreferrer">
                      {chooseLabel}{plan.name}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {footnote && (
          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground">{footnote}</p>
          </div>
        )}
      </div>
    </section>
  );
}