export interface PlanetaryBoundary {
  id: string;
  name: string;
  category: string;
  currentValue: number;
  safeLimit: number;
  dangerLimit: number;
  unit: string;
  status: "safe" | "warning" | "breached";
  description: string;
  tippingPointRisk: string;
  trend: "rising" | "stable" | "declining";
}

export interface AdministrativeTask {
  id: string;
  code: string;
  title: string;
  sector: "Législation & Traités" | "Énergie & Décarbonation" | "Bio-Restauration" | "Agro-Écologie & Eau" | "Infrastructures & Résilience";
  priority: "Critique" | "Élevé" | "Modéré";
  status: "En attente" | "En cours de déploiement" | "Bloqué par inertie humaine" | "Synchronisé & Actif" | "Complété";
  progress: number; // 0 - 100
  deadlineYear: number;
  targetImpactGtCO2: number; // GtCO2 saved per year
  assignedModule: string;
  subtasks: { id: string; title: string; completed: boolean }[];
  description: string;
  lastSyncTime: string;
  alerts?: string[];
}

export interface SimulationResult {
  scenarioTitle: string;
  temperatureAnomaly: string;
  co2Concentration: string;
  generationsRemaining: number;
  extinctionRiskPercentage: number;
  planetaryBoundariesBreached: string[];
  humanImpactNarrative: string;
  tippingPointsTriggered: {
    name: string;
    probability: string;
    impact: string;
  }[];
  pacteCountermeasureDirectives: {
    domain: string;
    action: string;
    targetGainYears: string;
  }[];
  messageToHumanity: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "pacte";
  text: string;
  timestamp: string;
  metadata?: {
    type?: "alert" | "countermeasure" | "simulation" | "directive";
    details?: any;
  };
}

export interface SecurityThresholdAlert {
  id: string;
  boundaryId: string;
  boundaryName: string;
  geographicZone: string;
  region: string;
  coordinates: { lat: number; lng: number };
  criticalThreshold: string;
  currentObservedValue: string;
  breachPercentage: string;
  severity: "critical" | "warning" | "emergency";
  timestamp: string;
  message: string;
  populationAtRisk: string;
  tippingPointCascade: string;
  satelliteDataSource: string;
  prescribedAction: string;
  acknowledged: boolean;
}

export interface KnowledgeItem {
  id: string;
  topic: string;
  category: string;
  summary: string;
  scientificConsensus: string;
  pacteStrategy: string;
  urgency: string;
}

export interface UserReportSubmission {
  id: string;
  title: string;
  location: string;
  category: "Énergie" | "Biodiversité" | "Pollution" | "Eau" | "Inertie Administrative" | "Initiative Citoyenne";
  observation: string;
  urgencyLevel: "Critique" | "Élevé" | "Modéré";
  status: "Analysé par P.A.C.T.E." | "En attente de validation" | "Directive Générée";
  submittedAt: string;
  aiFeedback?: string;
  generatedDirectiveCode?: string;
}

export interface AgentDiagnosticQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    score: number; // 0 = very eco/active, 100 = high inaction
    comment: string;
  }[];
}

export type GlobalPeakCategory = "pollution" | "heat" | "permafrost" | "ocean" | "ozone";

export interface GlobalPeakMetric {
  id: string;
  category: GlobalPeakCategory;
  categoryName: string;
  title: string;
  hotspotLocation: string;
  region: string;
  coordinates: { lat: number; lng: number };
  currentValue: string;
  peakRecord: string;
  standardNormOrLimit: string;
  status: "emergency" | "critical" | "warning" | "recovering";
  severityScore: number; // 0 to 100
  impactNarrative: string;
  biophysicalMechanism: string;
  satelliteOrSensorOrigin: string;
  prescribedDirective: {
    code: string;
    action: string;
    impactTarget: string;
  };
  liveTrend: "rising" | "spiking" | "stabilizing" | "healing";
  lastUpdate: string;
}

export type AuthorityCategory = "onu_international" | "gouvernements" | "scientifique" | "ong_juridique" | "collectivites";

export interface InstitutionalEntity {
  id: string;
  name: string;
  acronym: string;
  category: AuthorityCategory;
  jurisdiction: string;
  mandate: string;
  urgencyLevel: "Immédiat" | "Prioritaire" | "Vigilance";
  protocolChannel: "Dépêche Diplomatique Sécurisée" | "Transmission Télémétrique API" | "Notification d'Alerte Urgence" | "Rapport d'Audit Contraignant";
  contactPoint: string;
  relevanceDomains: string[];
  status: "Prêt à émettre" | "En cours de transmission" | "Transmis & Accusé de réception" | "Non contacté";
  lastTransmissionDate?: string;
  dispatchPriority: number;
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

export interface DirectTransmissionPayload {
  selectedAuthorities: string[]; // entity IDs
  dossierType: "global_peaks" | "extinction_clock" | "boundaries_breached" | "all_urgent";
  customMessage?: string;
  urgencyOverride?: "Immédiat" | "Prioritaire" | "Vigilance";
  includeDirectives: boolean;
  includeCalculations: boolean;
}

export type ScientificSourceDomain =
  | "Atmosphère & Air"
  | "Océans & Climat"
  | "Limites Planétaires"
  | "Biodiversité & Cryosphère"
  | "Sols & Sédiments"
  | "Ozone Stratosphérique";

export interface ScientificSource {
  code: string; // "S01" to "S20"
  title: string;
  organization: string;
  year: string;
  url: string;
  doi?: string;
  domain: ScientificSourceDomain;
  methodologyNotes: string;
  limitations: string;
  license: string;
  usedInPacte: string;
}

export interface AtmosphericGasComponent {
  id: string;
  name: string;
  formula: string;
  fractionVolume: string;
  category: "major_air" | "greenhouse" | "pollutant_gas" | "particulate";
  concentrationUnit: string;
  currentAtmosphericLevel: string;
  radiativeForcingWm2?: number;
  whoGuideline24h?: string;
  averagingPeriod?: string;
  notes: string;
  sourceCode: string; // e.g. "S19", "S02", "S03", "S20"
}

export interface AggiTrendPoint {
  year: number;
  aggiValue: number;
  co2Forcing: number;
  ch4Forcing: number;
  n2oForcing: number;
  cfcForcing: number;
  totalForcingWm2: number;
}

export interface SoilContaminant {
  substance: string;
  concentrationMgKgDryMatter: number;
  laboratoryMethod: string;
  samplingDepthCm: string;
  detectionLimit?: string;
  uncertainty?: string;
}

export interface SoilSedimentSample {
  id: string;
  siteName: string;
  riverBasin: string;
  samplingDate: string;
  estimatedErosionRate: number; // t/ha/an
  suspendedSolids: number; // mg/L (Matières En Suspension)
  turbidity: number;
  turbidityUnit: "NTU" | "FNU";
  dischargeM3s: number; // m3/s
  rainfallMm: number; // mm
  contaminants: SoilContaminant[];
  vegetationCover: number; // %
  soilType: string;
  prescribedInterventions: string[];
  sourceReference: string;
}

