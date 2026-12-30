import type { CalculatorAnswers, PlanRecommendation, PlanType } from "./calculator-types";
import { PLANS } from "./calculator-plans";

export function calculateRecommendation(answers: CalculatorAnswers): PlanRecommendation {
  const { projectType, traffic, features, technicalLevel } = answers;

  let recommendedPlan: PlanType = "web-lanceur";
  const reasons: string[] = [];
  let confidence = 90;

  const needsWordPress = features?.includes("wordpress") || false;
  const needsPowerfulInfra = projectType === "webapp" || traffic === "massive";

  if (needsPowerfulInfra && technicalLevel === "advanced") {
    if (traffic === "massive") {
      recommendedPlan = "vps-performance";
      reasons.push("Profil technique avancé + trafic massif = VPS Performance");
      reasons.push("6 cores CPU + 8 GB RAM, accès root complet pour configuration sur-mesure");
    } else {
      recommendedPlan = "vps-business";
      reasons.push("Profil technique avancé = VPS non géré pour un contrôle total");
      reasons.push("4 cores CPU + 4 GB RAM, accès root SSH complet");
    }
    confidence = 96;
  } else if (needsPowerfulInfra) {
    if (traffic === "massive") {
      recommendedPlan = "cloud-or";
      reasons.push("Trafic massif sans gestion technique = Serveur Cloud Or, entièrement géré");
      reasons.push("8 vCPU + 16 GB RAM, maintenance et sécurité assurées par notre équipe");
    } else {
      recommendedPlan = "cloud-argent";
      reasons.push("Application web avec maintenance assurée par notre équipe (Serveur Cloud géré)");
      reasons.push("4 vCPU + 8 GB RAM, aucune compétence technique requise");
    }
    reasons.push("Mises à jour de sécurité automatiques et supervision 24/7");
    confidence = 95;
  } else if (projectType === "ecommerce") {
    if (traffic === "low" || traffic === "medium") {
      recommendedPlan = "wp-pro";
      reasons.push("WordPress + WooCommerce recommandé pour votre boutique en ligne");
      reasons.push("Mise en scène incluse pour tester avant publication");
    } else {
      recommendedPlan = "wp-premium";
      reasons.push("Trafic e-commerce élevé = WordPress Premium");
      reasons.push("Espace illimité pour produits et médias");
      confidence = 98;
    }
  } else if (traffic === "very-high") {
    if (needsWordPress) {
      recommendedPlan = "wp-premium";
      reasons.push("50-200K visiteurs/mois nécessite des ressources illimitées");
      reasons.push("WordPress Premium : stockage illimité, idéal pour forte audience");
    } else {
      recommendedPlan = "web-premium";
      reasons.push("50-200K visiteurs/mois nécessite des ressources illimitées");
      reasons.push("Premium : stockage illimité + 5 domaines supplémentaires");
    }
    confidence = 95;
  } else if (traffic === "high") {
    if (needsWordPress) {
      recommendedPlan = "wp-pro";
      reasons.push("10-50K visiteurs/mois = WP Pro recommandé");
      reasons.push("30 GB + outils de gestion WordPress avancés");
    } else {
      recommendedPlan = "web-pro";
      reasons.push("10-50K visiteurs/mois = Pro recommandé");
      reasons.push("500 GB pour croissance future");
    }
  } else if (traffic === "medium") {
    if (needsWordPress) {
      recommendedPlan = "wp-lanceur";
      reasons.push("1-10K visiteurs/mois idéal pour WP Lanceur");
      reasons.push("Hébergement WordPress optimisé à prix accessible");
    } else {
      recommendedPlan = "web-business";
      reasons.push("1-10K visiteurs/mois = Business recommandé");
      reasons.push("Équilibre parfait performance/prix");
    }
  } else {
    if (needsWordPress) {
      recommendedPlan = "wp-lanceur";
      reasons.push(
        projectType === "blog" || projectType === "community"
          ? "Blog/communauté WordPress à petit budget"
          : "WordPress optimisé pour site vitrine"
      );
      reasons.push("10 GB suffisant pour démarrer");
    } else if (projectType === "blog" || projectType === "community") {
      recommendedPlan = "web-business";
      reasons.push("Blog/communauté va croître rapidement");
      reasons.push("Business offre marge de croissance confortable");
    } else {
      recommendedPlan = "web-lanceur";
      reasons.push("Trafic modéré = Lanceur suffisant pour démarrer");
      reasons.push("2 GB pour site vitrine simple");
    }
  }

  const needsCDN = features?.includes("cdn") || false;
  const needsPriority = features?.includes("priority") || false;

  if ((needsCDN || needsPriority) && recommendedPlan === "web-lanceur") {
    recommendedPlan = "web-business";
    reasons.push("Fonctionnalités avancées requises");
    confidence = 88;
  }

  const plan = PLANS[recommendedPlan];
  const featuresList: string[] = [`${plan.storage} stockage`, `${plan.traffic} bande passante`];

  if ("cpu" in plan) {
    featuresList.unshift(`${plan.cpu} CPU`, `${plan.ram} RAM`);
  } else {
    featuresList.push(`${plan.emails} comptes emails`);
    if ("databases" in plan) {
      featuresList.push(`${plan.databases} base(s) de données`);
    }
  }

  const result: PlanRecommendation = {
    plan: recommendedPlan,
    planName: plan.name,
    price: plan.price,
    confidence,
    reasons,
    features: [...featuresList, ...plan.features],
    alternatives: [],
  };

  if (recommendedPlan === "web-lanceur") {
    result.alternatives.push({ plan: "web-business", reason: "Marge de croissance recommandée (300 GB vs 2 GB)" });
  } else if (recommendedPlan === "web-business") {
    result.alternatives.push(
      { plan: "web-lanceur", reason: "Plus économique si budget très serré (2 GB)" },
      { plan: "web-pro", reason: "Plus de puissance si croissance rapide prévue (500 GB)" }
    );
  } else if (recommendedPlan === "web-pro") {
    result.alternatives.push(
      { plan: "web-business", reason: "Suffisant si trafic surestimé (300 GB)" },
      { plan: "web-premium", reason: "Espace illimité + 5 domaines supplémentaires" }
    );
  } else if (recommendedPlan === "web-premium") {
    result.alternatives.push({ plan: "web-pro", reason: "Suffisant si besoins surestimés (500 GB)" });
  } else if (recommendedPlan === "wp-lanceur") {
    result.alternatives.push({ plan: "wp-pro", reason: "Plus d'espace si beaucoup de médias (30 GB vs 10 GB)" });
  } else if (recommendedPlan === "wp-pro") {
    result.alternatives.push(
      { plan: "wp-lanceur", reason: "Plus économique pour démarrer (10 GB)" },
      { plan: "wp-premium", reason: "Espace illimité si forte croissance prévue" }
    );
  } else if (recommendedPlan === "wp-premium") {
    result.alternatives.push({ plan: "wp-pro", reason: "Suffisant si trafic surestimé (30 GB)" });
  } else if (recommendedPlan === "vps-business") {
    result.alternatives.push({ plan: "vps-performance", reason: "Maximum de puissance si infrastructure critique (6 cores, 8 GB RAM)" });
  } else if (recommendedPlan === "vps-performance") {
    result.alternatives.push({ plan: "vps-business", reason: "Suffisant si besoins surestimés (4 cores, 4 GB RAM)" });
  } else if (recommendedPlan === "cloud-argent") {
    result.alternatives.push(
      { plan: "cloud-bronze", reason: "Plus économique pour démarrer (2 vCPU, 4 GB RAM)" },
      { plan: "cloud-or", reason: "Puissance maximale si fort trafic prévu (8 vCPU, 16 GB RAM)" }
    );
  } else if (recommendedPlan === "cloud-or") {
    result.alternatives.push({ plan: "cloud-argent", reason: "Suffisant si besoins surestimés (4 vCPU, 8 GB RAM)" });
  }

  if (recommendedPlan === "web-business" && !needsPriority) {
    result.upgrade = {
      plan: "web-pro",
      reason: "500 GB + 30 emails + 10 bases de données",
      extraCost: PLANS["web-pro"].price - PLANS["web-business"].price,
    };
  } else if (recommendedPlan === "wp-pro") {
    result.upgrade = {
      plan: "wp-premium",
      reason: "Espace illimité + 30 emails professionnels",
      extraCost: PLANS["wp-premium"].price - PLANS["wp-pro"].price,
    };
  } else if (recommendedPlan === "vps-business") {
    result.upgrade = {
      plan: "vps-performance",
      reason: "Plus de puissance : 6 cores CPU + 8 GB RAM",
      extraCost: PLANS["vps-performance"].price - PLANS["vps-business"].price,
    };
  } else if (recommendedPlan === "cloud-argent") {
    result.upgrade = {
      plan: "cloud-or",
      reason: "Plus de puissance : 8 vCPU + 16 GB RAM",
      extraCost: PLANS["cloud-or"].price - PLANS["cloud-argent"].price,
    };
  }

  if (recommendedPlan === "web-lanceur" && (traffic === "medium" || projectType === "ecommerce")) {
    result.warning = "Ce forfait pourrait être insuffisant si votre trafic augmente rapidement. Business recommandé.";
  } else if (recommendedPlan === "wp-lanceur" && traffic === "high") {
    result.warning = "10 GB pourrait être limité avec ce trafic. WP Pro ou Premium recommandé.";
  }

  return result;
}

export function getPlanDetails(plan: PlanType) {
  return PLANS[plan];
}

const CATEGORY_PAGE_MAP: Record<string, string> = {
  "Hébergement Web": "/hebergement-web",
  WordPress: "/hebergement-wordpress",
  VPS: "/hebergement-vps",
  "Serveur Cloud": "/serveurs-cloud",
};

export function getPlanPageUrl(plan: PlanType): string {
  const details = PLANS[plan];
  return CATEGORY_PAGE_MAP[details.category] || "/";
}