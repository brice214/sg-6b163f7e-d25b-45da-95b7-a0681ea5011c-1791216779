import { SEO } from "@/components/SEO";
import { FileLock2 } from "lucide-react";
import { LegalPageLayout, type LegalSection } from "@/components/shared/LegalPageLayout";

const sections: LegalSection[] = [
  {
    id: "preambule",
    title: "1. Préambule",
    blocks: [
      {
        type: "paragraph",
        text: "Le présent Accord de Traitement des Données (ci-après « l'Accord ») complète les Conditions Générales d'Utilisation entre Spiderhoster Ltd (« SPIDERHOSTER ») et le client (« le Client »). Il décrit les engagements de SPIDERHOSTER en matière de protection des données à caractère personnel traitées dans le cadre de la fourniture de ses services d'hébergement, de noms de domaine, de VPS et d'emails professionnels, en cohérence avec le Règlement Général sur la Protection des Données (RGPD) pour les clients établis dans l'Union Européenne, et avec la loi gabonaise n°001/2011 relative à la protection des données à caractère personnel, supervisée par la Commission Nationale de Protection des Données à Caractère Personnel (CNPDCP).",
      },
      {
        type: "paragraph",
        text: "Cet Accord s'applique tant que SPIDERHOSTER fournit les services décrits dans ses Conditions Générales d'Utilisation, et reste en vigueur pour toute la durée de la relation contractuelle.",
      },
    ],
  },
  {
    id: "definitions",
    title: "2. Définitions",
    blocks: [
      {
        type: "list",
        items: [
          "Données du Client : toute donnée fournie par le Client ou ses utilisateurs finaux via les Services, dans le cadre de son compte.",
          "Responsable du traitement : l'entité qui détermine les finalités et les moyens du traitement des données à caractère personnel. Dans le cadre des Services, c'est en principe le Client.",
          "Sous-traitant : l'entité qui traite les données à caractère personnel pour le compte du Responsable du traitement. SPIDERHOSTER agit en tant que Sous-traitant des données hébergées par le Client.",
          "Personne concernée : la personne physique à laquelle se rapporte une donnée à caractère personnel.",
          "Traitement : toute opération effectuée sur des données à caractère personnel (collecte, stockage, modification, suppression, etc.).",
          "Sous-traitant ultérieur : tout tiers autorisé par SPIDERHOSTER à accéder aux Données du Client pour fournir une partie des Services (ex : fournisseur d'infrastructure, prestataire SMS/email).",
          "Services : l'ensemble des produits décrits dans les Conditions Générales d'Utilisation de SPIDERHOSTER (hébergement web, hébergement WordPress, VPS, noms de domaine, emails professionnels).",
        ],
      },
    ],
  },
  {
    id: "traitement",
    title: "3. Traitement des données",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER ne traite les Données du Client que conformément aux instructions documentées du Client (« l'Instruction »), sauf obligation légale contraire. Au moment de la signature du présent Accord, l'Instruction consiste à traiter les Données du Client dans le seul but de fournir les Services décrits dans les Conditions Générales d'Utilisation. Le Client reste seul responsable de s'assurer que les personnes qui transmettent des instructions à SPIDERHOSTER y sont habilitées.",
      },
      {
        type: "paragraph",
        text: "Si SPIDERHOSTER estime qu'une instruction du Client est susceptible d'enfreindre une loi applicable en matière de protection des données, il en informera le Client et n'exécutera pas l'instruction tant qu'elle n'aura pas été confirmée ou modifiée.",
      },
    ],
  },
  {
    id: "confidentialite",
    title: "4. Confidentialité",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER traite l'ensemble des Données du Client comme strictement confidentielles. Ces données ne peuvent être copiées, transférées ou traitées d'une autre manière que celle prévue par l'Instruction du Client, sauf obligation légale.",
      },
      {
        type: "paragraph",
        text: "Le personnel de SPIDERHOSTER habilité à accéder aux Données du Client est soumis à une obligation stricte de confidentialité et reçoit une sensibilisation régulière aux bonnes pratiques de protection des données et de sécurité de l'information.",
      },
    ],
  },
  {
    id: "sous-traitance",
    title: "5. Sous-traitance ultérieure",
    blocks: [
      {
        type: "paragraph",
        text: "Le Client autorise SPIDERHOSTER à recourir à des tiers (« Sous-traitants ultérieurs ») pour le traitement des Données du Client, sans autorisation écrite spécifique supplémentaire. L'accès de ces Sous-traitants ultérieurs est limité à ce qui est strictement nécessaire à la fourniture des Services (par exemple : infrastructure réseau, passerelles SMS, services de messagerie transactionnelle).",
      },
      {
        type: "paragraph",
        text: "SPIDERHOSTER conclut un accord écrit avec chaque Sous-traitant ultérieur, imposant au minimum les mêmes obligations de protection des données que celles prévues par le présent Accord, et demeure responsable des agissements de ses Sous-traitants ultérieurs comme de ses propres actes.",
      },
      {
        type: "paragraph",
        text: "SPIDERHOSTER informera le Client de tout nouveau Sous-traitant ultérieur au moins 30 jours avant que celui-ci ne traite des Données du Client, par email à l'adresse associée au compte ou via le portail client. Le Client dispose d'un droit d'opposition, pouvant aller jusqu'à la résiliation du présent Accord et des Services concernés, conformément aux Conditions Générales d'Utilisation.",
      },
    ],
  },
  {
    id: "securite",
    title: "6. Sécurité des données",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER met en œuvre et maintient des mesures techniques et organisationnelles appropriées pour protéger les Données du Client contre la destruction accidentelle ou illicite, la perte, l'altération, la divulgation ou l'accès non autorisés, notamment : certificat SSL systématique, pare-feu applicatif, protection anti-DDoS, détection de malwares, isolation des comptes d'hébergement et sauvegardes selon le type de service souscrit.",
      },
      {
        type: "paragraph",
        text: "Ces mesures évoluent avec les progrès techniques, sans jamais entraîner de dégradation du niveau de sécurité global. Le Client reconnaît qu'il lui appartient également de sécuriser ses propres accès (mots de passe, double authentification) et le contenu de ses applications.",
      },
    ],
  },
  {
    id: "notification-violation",
    title: "7. Notification de violation de données",
    blocks: [
      {
        type: "paragraph",
        text: "Si SPIDERHOSTER a connaissance d'une violation de sécurité entraînant la destruction, la perte, l'altération ou la divulgation accidentelle ou illicite des Données du Client sur des systèmes qu'il gère, il en informera le Client dans les meilleurs délais, à l'adresse email associée au compte. Il appartient au Client de s'assurer que cette adresse reste exacte et à jour dans son espace client.",
      },
      {
        type: "paragraph",
        text: "SPIDERHOSTER mettra en œuvre des efforts raisonnables pour identifier l'origine de toute violation et prendre les mesures nécessaires afin d'éviter qu'elle ne se reproduise.",
      },
      {
        type: "paragraph",
        text: "Les tentatives non abouties qui ne compromettent pas la sécurité des données (tentatives de connexion échouées, scans de ports, attaques par déni de service bloquées par nos pare-feux) ne constituent pas des violations de données au sens du présent Accord.",
      },
    ],
  },
  {
    id: "droits-personnes",
    title: "8. Droits des personnes concernées",
    blocks: [
      {
        type: "paragraph",
        text: "Si SPIDERHOSTER reçoit directement une demande d'exercice de droits émanant d'une personne concernée au sujet des Données du Client, il transmettra cette demande au Client, à qui il appartient d'y répondre dans les délais prévus par la réglementation applicable.",
      },
      {
        type: "paragraph",
        text: "SPIDERHOSTER assiste le Client dans l'exercice de ses obligations, notamment en mettant à disposition les outils nécessaires depuis le portail client (export, suppression de données, gestion des accès).",
      },
    ],
  },
  {
    id: "transferts",
    title: "9. Transferts de données",
    blocks: [
      {
        type: "paragraph",
        text: "Les Données du Client sont hébergées et traitées sur l'infrastructure serveur de SPIDERHOSTER basée à Libreville, Gabon. Elles peuvent également être transférées vers des Sous-traitants ultérieurs nécessaires à la fourniture des Services (par exemple, passerelles de communication ou services d'infrastructure complémentaires), dans le respect des garanties appropriées de protection des données.",
      },
    ],
  },
  {
    id: "conformite-audit",
    title: "10. Conformité et droit d'audit",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER s'engage à documenter ses mesures de sécurité et à mettre à disposition du Client, sur demande écrite, les informations nécessaires pour démontrer sa conformité au présent Accord. Tout audit ou inspection devra être notifié par écrit avec un préavis raisonnable d'au moins 30 jours, et ne pourra être réalisé plus d'une fois par période de 12 mois.",
      },
    ],
  },
  {
    id: "conservation-suppression",
    title: "11. Conservation et suppression des données",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER ne conserve les Données du Client que le temps nécessaire à la fourniture des Services. Les règles de suspension, de rétention et de suppression définitive applicables à chaque type de service (hébergement, VPS, noms de domaine) sont détaillées à l'article 7 de nos Conditions Générales d'Utilisation. Le Client reste seul responsable de conserver ses propres copies de sauvegarde lorsque celles-ci ne sont pas incluses automatiquement dans son offre.",
      },
    ],
  },
  {
    id: "modification",
    title: "12. Modification de l'Accord",
    blocks: [
      {
        type: "paragraph",
        text: "SPIDERHOSTER se réserve le droit de modifier le présent Accord à tout moment, notamment pour refléter l'évolution de la réglementation applicable ou de ses mesures de sécurité. La date de dernière mise à jour figure en haut de cette page.",
      },
    ],
  },
  {
    id: "contact-rgpd",
    title: "13. Contact",
    blocks: [
      {
        type: "paragraph",
        text: "Pour toute question relative au présent Accord de Traitement des Données ou à la protection de vos données personnelles, contactez-nous : contact@spiderhoster.com - +241 74 43 63 43 - Immeuble ASCOMA, 7ème étage, Centre-ville, Libreville, Gabon.",
      },
    ],
  },
];

export default function RGPD() {
  return (
    <>
      <SEO
        title="RGPD - Accord de Traitement des Données | SPIDERHOSTER"
        description="Accord de traitement des données SPIDERHOSTER : engagements RGPD, sous-traitance, sécurité, notification de violation et droits des personnes concernées."
        url="https://spiderhoster.com/rgpd"
      />
      <LegalPageLayout
        badgeIcon={FileLock2}
        badgeLabel="Protection des données"
        title="RGPD - Accord de Traitement des Données"
        description="Les engagements de SPIDERHOSTER en matière de traitement et de protection des données à caractère personnel de ses clients."
        lastUpdated="16 décembre 2026"
        sections={sections}
      />
    </>
  );
}