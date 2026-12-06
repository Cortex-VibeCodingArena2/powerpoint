export type SlideTheme = "studio" | "obsidian" | "white";

export interface SlideDefinition {
  id: string;
  code: string;
  label: string;
  subtitle: string;
  theme: SlideTheme;
  status: "active" | "reserved";
  juryNotes?: {
    title: string;
    sourced: string[];
    hypotheses: string[];
    limits?: string[];
  };
}

export const RESERVED_SLIDES: SlideDefinition[] = [];

export const ACTIVE_SLIDES: SlideDefinition[] = [
  {
    id: "slide-01",
    code: "01",
    label: "Le problème",
    subtitle: "Pourquoi le mode freestyle atteint ses limites",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Constat terrain PME & startups",
      sourced: [
        "En phase de démarrage, la vitesse prime sur la structure : les informations vivent entre mails, Drive et agendas.",
        "Dès que l'équipe dépasse 10 personnes, les outils s'empilent et les tâches simples (retrouver une info, savoir qui valide, éviter un doublon) coûtent cher en temps.",
      ],
      hypotheses: [
        "Le besoin apparaît dès 10 salariés, sans nécessiter un outil enterprise lourd.",
      ],
    },
  },
  {
    id: "slide-02",
    code: "02",
    label: "La solution",
    subtitle: "Information, processus et juridique sur vos outils",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Proposition de valeur Ajna",
      sourced: [
        "Information : centralisation automatique et contrôle d'accès par rôle (chacun ne voit que son périmètre).",
        "Processus : guidage étape par étape, identification des valideurs et alertes en cas d'oubli ou de doublon.",
        "Juridique : réponses avant d'agir et alertes proactives sur les risques détectés. L'outil prévient, l'humain décide.",
        "Zéro friction : Ajna se branche directement sur les outils déjà utilisés par l'équipe.",
      ],
      hypotheses: [
        "L'adoption passe par le branchement natif (Google Workspace actif, Microsoft 365 prévu) sans changer les habitudes.",
      ],
    },
  },
  {
    id: "slide-03",
    code: "03",
    label: "La démo live",
    subtitle: "Le produit Ajna en action",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Démonstration produit",
      sourced: [
        "Emplacement prêt à intégrer le lien Google Drive (.mp4) de la démo produit.",
        "Possibilité également de charger un fichier .mp4 local directement depuis la slide.",
      ],
      hypotheses: [
        "En attente du lien Google Drive pour l'intégration définitive dans la slide.",
      ],
    },
  },
  {
    id: "slide-04",
    code: "04",
    label: "Le marché",
    subtitle: "Pourquoi maintenant, quelle taille de marché",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Données sourcées & périmètre marché",
      sourced: [
        "France : 212 900 entreprises actives de 10 à 50 salariés en 2024 (Insee/Side via Scalon : 135 100 de 10–19 et 77 800 de 20–50).",
        "France 1–9 salariés : 1 168 300 entreprises actives (le détail 5–9 n'est pas publié et est exclu du calcul).",
        "France : 35,8 % des 10–50 achètent du cloud payant · 15 % utilisent l'IA de façon organisée (Insee/Eurostat TIC 2025).",
        "French Tech : 18 000 startups actives, 450 000 emplois.",
        "UE-27 (Eurostat sbs_sc_ovw, 2023, NACE B-S hors O/S94) : 1 571 813 entreprises de 10–50 salariés (1 023 829 de 10–19 + 547 984 de 20–50).",
        "Écart France : Eurostat 157 135 vs Insee 212 900 (périmètre sectoriel et méthode différents). Eurostat utilisé pour l'UE homogène, Insee pour la France seule.",
      ],
      hypotheses: [
        "Hypothèse moyenne : 15 sièges par entreprise, soit 1 800 €/an de revenu outil par PME.",
        "SAM UE basé sur 49,3 % d'achat de cloud payant (moyenne UE) appliqué aux 10–50 salariés (≈ 775 000 PME).",
        "Les 5–9 salariés ne sont pas comptés : le marché réel adressable est probablement plus large.",
      ],
      limits: [
        "Le SAM cloud est un proxy de maturité SaaS ; le filtre par code NACE (BTP, hôtellerie, commerce à faible taux de postes bureau) reste à affiner.",
        "Dépasser la France est indispensable pour le plein potentiel : Allemagne, Italie, Espagne et Pologne représentent plus de 50 % du marché UE.",
      ],
    },
  },
  {
    id: "slide-05",
    code: "05",
    label: "Positionnement",
    subtitle: "Concurrence, différenciation, innovation",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Choix de positionnement & différenciation",
      sourced: [
        "Cible prioritaire : PME de 10 à 50 salariés (France d'abord, puis expansion UE).",
        "Modèles européens : Mistral Small 4 (0,15 $ / 0,60 $ par M tokens) et Mistral Large 4 (0,70 $ / 2,10 $ par M tokens), source docs.mistral.ai.",
        "Architecture SaaS 100 % hébergée en UE (déploiement local abandonné : zéro devis, zéro installation client).",
        "Prototype fonctionnel : Data Cleaner amont (masquage IBAN/NIR/téléphones + quarantaine), RBAC serveur, double contrôle Cerveau + Challenger, connecteur Google Workspace.",
      ],
      hypotheses: [
        "BYOK natif : le client peut brancher ses propres clés API (~15 % d'adoption estimée).",
        "Prix lisible : fixe par siège + consommation IA plafonnée → coût maximal garanti à l'avance.",
      ],
      limits: [
        "Conditions d'entrée hors France : interface multilingue et qualité Mistral dans les langues locales.",
        "Comparaison concurrentielle détaillée et filtre NACE sectoriel à consolider sur la phase pilote.",
      ],
    },
  },
  {
    id: "slide-06",
    code: "06",
    label: "Business Model",
    subtitle: "Comment ça gagne de l’argent",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Économie unitaire, projections & garde-fous",
      sourced: [
        "Tarification figée : 10 € / siège / mois (socle outil, sans crédit IA inclus).",
        "Option IA à l'usage : coût Mistral × 1,3 (marge 30 % du coût, soit 23 % du montant facturé), plafonnée à 10 € / mois.",
        "BYOK : le client peut connecter sa propre clé API sans payer l'option IA chez Ajna.",
        "2 % du TAM UE (régime établi, sans calendrier) : 31 400 PME · 471 500 sièges → 56,6 M€ outil (83 %) + 11,3 M€ IA (marge 2,6 M€), soit ≈ 68 M€ de CA/an.",
        "Variante 2 % SAM UE : ≈ 15 500 PME → 27,9 M€ outil/an. Variante 2 % France (Eurostat) : ≈ 3 100 PME → 5,7 M€ outil/an.",
      ],
      hypotheses: [
        "15 sièges moyens par PME (1 800 € outil/an).",
        "Consommation IA moyenne estimée à 2 € facturés / siège / mois (non mesurée en production).",
        "Utilisateur très gourmand estimé à 5 €/mois max de coût Mistral.",
      ],
      limits: [
        "Risque d'impayé IA : Mistral est payé avant l'encaissement client → prélèvement fin de mois et suspension automatique de l'IA en cas d'échec.",
        "Plafond de 10 € : périmètre siège vs entreprise à figer définitivement (par siège, rarement déclenché ; par entreprise, trop restrictif pour une équipe).",
        "Facturation à l'usage sur 27 pays : gestion TVA via guichet unique européen OSS.",
      ],
    },
  },
  {
    id: "slide-07",
    code: "07",
    label: "L’équipe",
    subtitle: "Qui a fait quoi en 32 heures",
    theme: "studio",
    status: "active",
    juryNotes: {
      title: "Livraison réelle en 32 heures",
      sourced: [
        "5 microservices opérationnels : api-gateway, authentication-service, integration-service, core-service, frontend (+ demo-data).",
        "Pipeline complet livré : OAuth2 Google Workspace → Data Cleaner fail-closed → RAG hybride pgvector → Agent Mistral + gouvernance & alertes → UI Ajna + vitrine.",
        "Photos équipe : cliquez sur un portrait ou déposez enzo.jpg, theo.jpg, oscar.jpg, jules.jpg, alexandre.jpg dans public/team/.",
      ],
      hypotheses: [
        "Attribution synthétisée depuis l'historique réel des dépôts de l'organisation Cortex-VibeCodingArena2.",
      ],
    },
  },
  {
    id: "slide-08",
    code: "08",
    label: "Le closing",
    subtitle: "Une phrase qui reste en tête du jury",
    theme: "white",
    status: "active",
    juryNotes: {
      title: "Clôture & ouverture Q&A",
      sourced: [
        "Rappel de la promesse Ajna : mémoire d'entreprise actionnable, vérifiée et cloisonnée par rôle.",
        "Modèle simple : 10 €/siège/mois + IA Mistral à l'usage plafonnée ou BYOK.",
      ],
      hypotheses: [
        "Appuyez sur G pour revenir rapidement sur une slide chiffrée pendant les questions du jury.",
      ],
    },
  },
];

export const EU_TOP_MARKETS = [
  { country: "Allemagne", code: "DE", count: 419_780, sharePct: 26.7 },
  { country: "Italie", code: "IT", count: 206_850, sharePct: 13.2 },
  { country: "Espagne", code: "ES", count: 161_325, sharePct: 10.3 },
  { country: "France", code: "FR", count: 157_135, sharePct: 10.0, highlight: true },
  { country: "Pologne", code: "PL", count: 93_756, sharePct: 6.0 },
] as const;

export const MARKET_TIERS = [
  {
    id: "tam",
    badge: "TAM · UE-27",
    title: "Toutes les PME 10–50 salariés",
    companies: "1 571 813",
    revenue: "2,8 Md€",
    unit: "/ an (outil)",
    widthPct: 100,
    caption: "Base Eurostat 2023 · 15 sièges/PME",
  },
  {
    id: "sam",
    badge: "SAM · Cloud payant",
    title: "PME matures SaaS (49,3 % UE)",
    companies: "≈ 775 000",
    revenue: "1,4 Md€",
    unit: "/ an (outil)",
    widthPct: 54,
    caption: "Proxy de maturité cloud européenne",
  },
  {
    id: "som",
    badge: "Potentiel · 2 % TAM",
    title: "Part atteignable en régime établi",
    companies: "≈ 31 400",
    revenue: "68 M€",
    unit: "CA total / an",
    widthPct: 24,
    highlight: true,
    caption: "471 500 sièges · 56,6 M€ outil + 11,3 M€ IA",
  },
] as const;

export interface PositioningCompetitor {
  id: string;
  name: string;
  tag: string;
  x: number; // 0 = complexe / imprévisible, 100 = simple / prix maîtrisé
  y: number; // 0 = non gouverné / hors UE, 100 = souverain UE + gouverné
  isAjna?: boolean;
  summary: string;
}

export const POSITIONING_COMPETITORS: PositioningCompetitor[] = [
  {
    id: "generalists",
    name: "IA généralistes",
    tag: "ChatGPT · Copilot",
    x: 74,
    y: 26,
    summary: "Faciles à adopter, mais sans cloisonnement par rôle ni filtrage des données sensibles avant l’IA.",
  },
  {
    id: "enterprise",
    name: "Suites Enterprise",
    tag: "Glean · SAP · sur mesure",
    x: 20,
    y: 72,
    summary: "Gouvernance lourde, déploiements sur devis et tickets hors portée des PME de 10 à 50 salariés.",
  },
  {
    id: "diy",
    name: "RAG maison / No-code",
    tag: "Pipelines DIY",
    x: 36,
    y: 36,
    summary: "Maintenance fragile, fuites de droits d’accès et coûts tokens imprévisibles.",
  },
  {
    id: "ajna",
    name: "ajna",
    tag: "Gouverné · Plafonné · BYOK",
    x: 84,
    y: 86,
    isAjna: true,
    summary: "SaaS UE prêt en 5 min : Mistral ou BYOK, Data Cleaner, RBAC serveur, 10 €/siège + IA plafonnée.",
  },
];

export interface PositioningPillar {
  id: string;
  title: string;
  metric: string;
  line: string;
  linkedCompetitor: string;
}

export const POSITIONING_PILLARS: PositioningPillar[] = [
  {
    id: "governance",
    title: "Gouvernance avant l’IA",
    metric: "Data Cleaner + RBAC",
    line: "Masquage IBAN/NIR amont, permissions serveur et double contrôle Cerveau + Challenger.",
    linkedCompetitor: "generalists",
  },
  {
    id: "saas-eu",
    title: "SaaS UE · Modèles Mistral",
    metric: "Small 4 · Large 4 · BYOK",
    line: "Hébergé dans l’UE, zéro installation locale, zéro devis : opérationnel en quelques minutes.",
    linkedCompetitor: "enterprise",
  },
  {
    id: "pricing",
    title: "Coût lisible & plafonné",
    metric: "10 € + usage ×1,3 · BYOK",
    line: "Aucun forfait IA payé d’avance, plafond mensuel garanti et clés API client acceptées.",
    linkedCompetitor: "diy",
  },
  {
    id: "memory",
    title: "Mémoire vivante & actionnable",
    metric: "Google Workspace natif",
    line: "Connecté à Gmail, Drive et Agenda pour détecter risques, alertes et processus vivants.",
    linkedCompetitor: "ajna",
  },
];

export interface RevenueScenario {
  id: "france" | "sam" | "tam";
  label: string;
  sublabel: string;
  companies: number;
  seats: number;
  toolRevenueM: number;
  aiRevenueM: number;
  aiMarginM: number;
  totalRevenueM: number;
  toolSharePct: number;
}

export const REVENUE_SCENARIOS: RevenueScenario[] = [
  {
    id: "france",
    label: "France · 2 %",
    sublabel: "Base Eurostat (157k PME)",
    companies: 3_100,
    seats: 47_100,
    toolRevenueM: 5.7,
    aiRevenueM: 1.1,
    aiMarginM: 0.26,
    totalRevenueM: 6.8,
    toolSharePct: 83,
  },
  {
    id: "sam",
    label: "SAM UE · 2 %",
    sublabel: "PME cloud payant (775k)",
    companies: 15_500,
    seats: 232_500,
    toolRevenueM: 27.9,
    aiRevenueM: 5.6,
    aiMarginM: 1.3,
    totalRevenueM: 33.5,
    toolSharePct: 83,
  },
  {
    id: "tam",
    label: "TAM UE · 2 %",
    sublabel: "Potentiel UE-27 (1,57 M)",
    companies: 31_400,
    seats: 471_500,
    toolRevenueM: 56.6,
    aiRevenueM: 11.3,
    aiMarginM: 2.6,
    totalRevenueM: 67.9,
    toolSharePct: 83,
  },
];

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  initials: string;
  role: string;
  scope: string;
  delivered: string;
  accent: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "enzo",
    slug: "enzo",
    name: "Enzo Macajone",
    initials: "EM",
    role: "Infra, Gateway & DevSecOps",
    scope: "api-gateway · auth · CI/CD",
    delivered: "Architecture microservices, JWT/OAuth2, sécurité & déploiement",
    accent: "rgba(165, 243, 252, 0.35)",
  },
  {
    id: "theo",
    slug: "theo",
    name: "Théo Lempereur",
    initials: "TL",
    role: "IA Agentique & Processus",
    scope: "core-service · demo-data",
    delivered: "Agent Mistral, moteur de processus IA, filtre LLM & dataset démo",
    accent: "rgba(129, 140, 248, 0.35)",
  },
  {
    id: "oscar",
    slug: "oscar",
    name: "Oscar Nicolas",
    initials: "ON",
    role: "Intégrations & Gouvernance",
    scope: "integration · core",
    delivered: "Connecteur Google Workspace, organigramme, alertes & conformité",
    accent: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: "jules",
    slug: "jules",
    name: "Jules Levecq",
    initials: "JL",
    role: "Moteur RAG & Recherche",
    scope: "core-service · pgvector",
    delivered: "Socle pgvector, embeddings locaux & recherche hybride par rôle",
    accent: "rgba(196, 181, 253, 0.35)",
  },
  {
    id: "alexandre",
    slug: "alexandre",
    name: "Alexandre Paolo",
    initials: "AP",
    role: "Produit, Frontend & DA",
    scope: "frontend · landing",
    delivered: "Cockpit Ajna, chat sourcé, vitrine interactive & parcours démo",
    accent: "rgba(147, 197, 253, 0.35)",
  },
];
