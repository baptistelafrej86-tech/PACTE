export interface InstitutionalEntity {
  id: string;
  name: string;
  acronym: string;
  category: "onu_international" | "gouvernements" | "scientifique" | "ong_juridique" | "collectivites";
  jurisdiction: string;
  mandate: string;
  urgencyLevel: "Immédiat" | "Prioritaire" | "Vigilance";
  protocolChannel: "Dépêche Diplomatique Sécurisée" | "Transmission Télémétrique API" | "Notification d'Alerte Urgence" | "Rapport d'Audit Contraignant";
  contactPoint: string;
  relevanceDomains: string[];
  status: "Prêt à émettre" | "En cours de transmission" | "Transmis & Accusé de réception" | "Non contacté";
  lastTransmissionDate?: string;
  dispatchPriority: number; // 1 to 5 (1 = highest)
}

export interface TransmissionLog {
  id: string;
  timestamp: string;
  entityId: string;
  entityName: string;
  protocolChannel: string;
  dossierTitle: string;
  scope: string;
  urgency: "Immédiat" | "Prioritaire" | "Vigilance";
  status: "Succès" | "Émis" | "Accusé de réception reçu";
  carbonBudgetPreservedGt: number;
  cryptographicHash: string;
  contentSummary: string;
}

export const OFFICIAL_AUTHORITIES: InstitutionalEntity[] = [
  {
    id: "inst-unfccc",
    name: "Convention-Cadre des Nations Unies sur les Changements Climatiques",
    acronym: "CCNUCC / UNFCCC",
    category: "onu_international",
    jurisdiction: "Mondiale (198 États parties)",
    mandate: "Coordination des engagements nationaux de réduction des émissions de GES (CDN/NDC) et traités climat COP.",
    urgencyLevel: "Immédiat",
    protocolChannel: "Dépêche Diplomatique Sécurisée",
    contactPoint: "secretariat@unfccc.int // Executive Division (Bonn)",
    relevanceDomains: ["Changement Climatique", "Décarbonation Énergétique", "Budgets Carbone Restants"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-ipcc",
    name: "Groupe d'experts Intergouvernemental sur l'Évolution du Climat",
    acronym: "GIEC / IPCC",
    category: "scientifique",
    jurisdiction: "Mondiale (WMO / UNEP)",
    mandate: "Évaluation scientifique interdisciplinaire du bilan radiatif terrestre, projections biophysiques et scénarios d'atténuation.",
    urgencyLevel: "Immédiat",
    protocolChannel: "Transmission Télémétrique API",
    contactPoint: "ipcc-sec@wmo.int // Scientific Steering Committee (Genève)",
    relevanceDomains: ["Cycles Biogéochimiques", "Points de Bascule (AMOC/Pergélisol)", "Modélisations GIEC"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-unep",
    name: "Programme des Nations Unies pour l'Environnement",
    acronym: "PNUE / UNEP",
    category: "onu_international",
    jurisdiction: "Mondiale",
    mandate: "Gouvernance des limites planétaires, traité mondial contre la pollution plastique et protection de la couche d'ozone (Secrétariat de l'Ozone).",
    urgencyLevel: "Immédiat",
    protocolChannel: "Notification d'Alerte Urgence",
    contactPoint: "executiveoffice@unep.org // Global Monitoring Network (Nairobi)",
    relevanceDomains: ["Entités Nouvelles & Plastiques", "Couche d'Ozone", "Pollution Atmosphérique"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-who",
    name: "Organisation Mondiale de la Santé - Département Santé & Environnement",
    acronym: "OMS / WHO",
    category: "onu_international",
    jurisdiction: "Mondiale",
    mandate: "Gestion des alertes sanitaires d'urgence, seuils de qualité de l'air PM2.5/NOx et mortalité liée aux dômes de chaleur (Wet-Bulb).",
    urgencyLevel: "Immédiat",
    protocolChannel: "Notification d'Alerte Urgence",
    contactPoint: "publichealth@who.int // Climate Health Response (Genève)",
    relevanceDomains: ["Pics de Chaleur & Wet-Bulb", "Pollution PM2.5 / Smogs Toxiques", "Survie des Populations"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-ipbes",
    name: "Plateforme Intergouvernementale sur la Biodiversité et les Services Écosystémiques",
    acronym: "IPBES",
    category: "scientifique",
    jurisdiction: "Mondiale (140+ États)",
    mandate: "Évaluation de la 6e extinction de masse, intégrité de la biosphère et corridors biologiques terrestres et marins.",
    urgencyLevel: "Prioritaire",
    protocolChannel: "Rapport d'Audit Contraignant",
    contactPoint: "secretariat@ipbes.net // Global Biodiversity Hub (Bonn)",
    relevanceDomains: ["Érosion de la Biodiversité", "Forêts Primaires & Déforestation", "Écosystèmes Marins"],
    status: "Prêt à émettre",
    dispatchPriority: 2,
  },
  {
    id: "inst-eu-council",
    name: "Commission Européenne - Direction Générale de l'Action pour le Climat",
    acronym: "DG CLIMA / UE",
    category: "gouvernements",
    jurisdiction: "Union Européenne (27 pays)",
    mandate: "Mise en œuvre du Pacte Vert européen (Green Deal), législation contraignante Fit for 55 et mécanisme d'ajustement carbone aux frontières (MACF).",
    urgencyLevel: "Immédiat",
    protocolChannel: "Dépêche Diplomatique Sécurisée",
    contactPoint: "clima-contact@ec.europa.eu // European Climate Executive (Bruxelles)",
    relevanceDomains: ["Législation & Traités", "Décarbonation Industrielle", "Sobriété Énergétique"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-wmo",
    name: "Organisation Météorologique Mondiale - Veille Météorologique Mondiale",
    acronym: "OMM / WMO",
    category: "scientifique",
    jurisdiction: "Mondiale",
    mandate: "Surveillance satellitaire et radar en continu des anomalies de températures, vagues de chaleur marines (OHC) et dynamiques polaires.",
    urgencyLevel: "Immédiat",
    protocolChannel: "Transmission Télémétrique API",
    contactPoint: "wmo-monitoring@wmo.int // Global Weather Watch (Genève)",
    relevanceDomains: ["Réchauffement Océanique (OHC)", "Dégel du Pergélisol", "Anomalies Atmosphériques"],
    status: "Prêt à émettre",
    dispatchPriority: 1,
  },
  {
    id: "inst-c40",
    name: "C40 Cities Climate Leadership Group",
    acronym: "C40 CITIES",
    category: "collectivites",
    jurisdiction: "96 mégapoles mondiales (700+ millions d'habitants)",
    mandate: "Plans d'urgence urbains immédiats : végétalisation massive contre les îlots de chaleur, transports décarbonés et gestion de crise de l'eau.",
    urgencyLevel: "Prioritaire",
    protocolChannel: "Dépêche Diplomatique Sécurisée",
    contactPoint: "emergency-response@c40.org // Mayoral Steering Committee",
    relevanceDomains: ["Infrastructures & Résilience Urbaine", "Eau Douce & Assainissement", "Pics de Chaleur"],
    status: "Prêt à émettre",
    dispatchPriority: 2,
  },
  {
    id: "inst-icj",
    name: "Cour Internationale de Justice & Tribunaux pour le Droit des Générations Futures",
    acronym: "CIJ / ICJ",
    category: "ong_juridique",
    jurisdiction: "Internationale (La Haye)",
    mandate: "Avis consultatifs et contentieux climatiques interétatiques sur l'obligation juridique de protection des générations futures et du biotope.",
    urgencyLevel: "Prioritaire",
    protocolChannel: "Rapport d'Audit Contraignant",
    contactPoint: "registry@icj-cij.org // Legal Chambers (La Haye)",
    relevanceDomains: ["Gouvernance & Droit International", "Devoir de Vigilance Climat", "Non-Prolifération Fossile"],
    status: "Prêt à émettre",
    dispatchPriority: 2,
  },
  {
    id: "inst-iucn",
    name: "Union Internationale pour la Conservation de la Nature",
    acronym: "UICN / IUCN",
    category: "scientifique",
    jurisdiction: "Mondiale (Gland, Suisse)",
    mandate: "Liste rouge des espèces menacées, sanctuarisation de 30% des terres et des mers (Objectif Kunming-Montréal).",
    urgencyLevel: "Vigilance",
    protocolChannel: "Transmission Télémétrique API",
    contactPoint: "conservation@iucn.org // Global Species Programme",
    relevanceDomains: ["Bio-Restauration", "Sanctuarisation Océanique", "Forêts Primaires"],
    status: "Prêt à émettre",
    dispatchPriority: 3,
  },
];
