---
title: Mise a jour tarifs 2027
status: in_progress
priority: urgent
type: chore
tags: [pricing, hosting, domains, vps, cloud, i18n, seo, calculator]
created_by: agent
created_at: 2026-12-29T16:31:52Z
position: 36
---

## Notes
Mise a jour complete des tarifs 2027 pour tous les services d'hebergement et domaines, a executer POINT PAR POINT avec validation utilisateur entre chaque point. Ne jamais passer au point suivant sans confirmation explicite de l'utilisateur. Respecter la charte graphique actuelle (voir .softgen/project.md).

Details complets (document source: uploads/doc_752d7933-97ce-4012-acd5-e6aacdb4e76c.txt):

1. Hebergement Web (hebergement-web.tsx): Lanceur 990/1590 FCFA, Business 1790/3590 FCFA, Pro 2890/4940 FCFA (entree/renouvellement). Ajouter un 4e forfait Premium: 6590/8950 FCFA avec Espace web illimite, Bande passante illimitee, BDD illimitees, Sous-domaines illimites, 5 domaines supplementaires, Emails illimites, SSL gratuit, WordPress optimise, Support 24/7. Ajouter note sous le switch Annuel: "Nom de domaine gratuit la premiere annee" pour Business/Pro/Premium (pas Starter).

2. Hebergement WordPress (hebergement-wordpress.tsx): WP Lanceur 1490/3590 FCFA, WP Pro 2990/4890 FCFA, WP Premium 4990/7990 FCFA. Note annuelle: domaine gratuit pour WP Pro et WP Premium (pas WP Lanceur).

3. Domaines (domaines.tsx): mettre a jour uniquement la carte .GA - 1ere annee 17000 FCFA, renouvellement 20000 FCFA.

4. VPS (hebergement-vps.tsx): preciser que les VPS sont non-geres (client seul responsable de la gestion). Ajouter section fonctionnalites communes a tous les VPS: Acces root complet, Panneau WHM/cPanel, Prise en charge IPv6, Assistance plateforme VPS 24h/24 7j/7.

5. Nouvelle page Serveur Cloud (gere, maintenance assuree par Spiderhoster) - nouvelle route. 3 forfaits mensuels: Bronze 52000 FCFA (2 core, 4GB RAM DDR4, 80GB SSD, 4To bande passante), Argent 104900 FCFA (4 core, 8GB RAM, 160GB SSD, 5To), Or 157500 FCFA (8 core, 16GB RAM, 320GB SSD, 10To). Chaque forfait: Sites illimites, Control Panel Moderne, Support&MAJ de securite. URLs boutons Choisir vers portail.spiderhoster.com/index.php?rp=/store/serveurs-cloud-geres/[slug] - doivent etre localisees/devise comme les autres services. Sections communes a afficher: Fonctionnalites (site illimite, panneau commande, CDN+cache edge gratuits, migrations sans stress, sauvegardes gratuites, SSL illimite, boites mail illimitees, suite acceleration web gratuite, assistant IA), Assistance et service (support premium 24/7, uptime 99.99%, datacenters mondiaux, hebergement vert), Outils de developpement (BDD illimitees, PHP workers illimites, PHP-FPM, OPCache, multi-PHP, Redis/ElasticSearch gratuit, SSH/SFTP, cron illimites, comptes FTP illimites, Git, DNS complet, gestionnaire fichiers, outils WP/Magento/Laravel), Securite avancee (anti-DDoS entreprise, WAF, anti-bot, scan malware auto, verrouillage FTP, 2FA, anti brute-force).

6. Dupliquer toutes les mises a jour ci-dessus dans la version anglaise (src/pages/en/ et i18n/en.ts + homepage-en.ts le cas echeant).

7. Conversion des prix FCFA vers USD et EUR - utiliser un taux de change documente dans le code (constante centralisee), coherent avec le mecanisme de devise existant.

8. SEO: la version FCFA doit cibler Gabon/Afrique centrale en priorite (meta description, mots-cles, Schema.org), les versions USD/EUR doivent cibler le reste du monde. Verifier structure existante avant de modifier.

9. Mettre a jour le Calculateur (calculateur.tsx, HostingCalculator.tsx, calculator-logic.ts, calculator-types.ts) avec les nouveaux tarifs de tous les services concernes (y compris Serveur Cloud si integre au calculateur).

10. Mettre a jour sitemap.xml.tsx si necessaire (nouvelle page Serveur Cloud + toute nouvelle route).

IMPORTANT WORKFLOW: Apres chaque point termine, executer check_for_errors si pertinent, resumer le changement applique, puis ATTENDRE la validation explicite de l'utilisateur avant de cocher le point suivant et de continuer.

## Checklist
- [x] Point 1 - Hebergement Web: nouveaux tarifs Lanceur/Business/Pro + nouveau forfait Premium + note domaine gratuit annuel + fonctionnalites communes (vitesse/securite/messagerie/hebergement)
- [x] Point 2 - Hebergement WordPress: nouveaux tarifs WP Lanceur/Pro/Premium + note domaine gratuit annuel + fonctionnalites communes (avancees WordPress + securite entreprise)
- [x] Point 3 - Domaines: mise a jour carte .GA (17000/20000 FCFA)
- [x] Point 4 - VPS: mention non-gere + fonctionnalites communes
- [x] Point 5 - Nouvelle page Serveur Cloud gere (Bronze/Argent/Or) + liens boutons localises + navigation + lien croise depuis VPS + tableau comparatif VPS vs Cloud
- [ ] Point 6 - Repercuter tout en version anglaise
- [x] Point 7 - Conversion prix vers USD/EUR: deja en place via portal.ts + PricingSection (task-35), corrige le gap sur domaines.tsx (prix + CTA non brancees)
- [x] Point 8 - SEO: og:locale dynamique corrige + Schema.org bilingue, structure existante (middleware region/langue, hreflang, page EN) deja coherente
- [x] Point 9 - Calculateur: tarifs a jour tous services + logique Cloud/VPS selon profil technique + palier tres fort trafic (Premium) ajoute
- [x] Point 10 - Mise a jour sitemap.xml: ajout routes serveurs-cloud, calculateur, en

## Notes additionnelles
- Correctif: page d'accueil (Offers.tsx) synchronisee avec forfaits Hebergement Web (4 forfaits dont Premium + prix de renouvellement "Puis X FCFA")

## Acceptance
- Chaque page affiche les tarifs 2027 exacts en FCFA, USD et EUR selon la devise selectionnee, sans regression visuelle ni fonctionnelle.
- La nouvelle page Serveur Cloud est accessible, suit la charte graphique existante, et les boutons Choisir pointent vers les bonnes URLs localisees.
- Le calculateur et le sitemap refletent les changements.