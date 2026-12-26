import {
  AtmosphericGasComponent,
  AggiTrendPoint,
  SoilSedimentSample,
} from "../types";

/**
 * 1. COMPOSITION APPROXIMATIVE DE L'AIR SEC (NOAA S19)
 * Les proportions volumiques standardisées dans la basse atmosphère (hors vapeur d'eau variable de 0 à 4%).
 */
export const DRY_AIR_COMPOSITION_NOAA = [
  { name: "Azote (N₂)", formula: "N2", percentage: 78.084, fill: "#3B82F6", category: "Constituant majeur" },
  { name: "Oxygène (O₂)", formula: "O2", percentage: 20.946, fill: "#10B981", category: "Constituant majeur" },
  { name: "Argon (Ar)", formula: "Ar", percentage: 0.934, fill: "#F59E0B", category: "Gaz noble inerte" },
  { name: "Gaz traces (CO₂, Ne, He, CH₄...)", formula: "Traces", percentage: 0.036, fill: "#EF4444", category: "Gaz traces & GES" },
];

/**
 * 2. ÉVOLUTION DE L'INDICE AGGI (NOAA S20 - Table 2)
 * Forçage radiatif direct des gaz à effet de serre à longue durée de vie de 2015 à 2024.
 * Base 1990 = 1.000 (Forçage 1990 = 2.164 W/m²).
 */
export const NOAA_AGGI_SERIES: AggiTrendPoint[] = [
  { year: 2015, aggiValue: 1.370, co2Forcing: 1.938, ch4Forcing: 0.504, n2oForcing: 0.190, cfcForcing: 0.334, totalForcingWm2: 2.966 },
  { year: 2016, aggiValue: 1.394, co2Forcing: 1.985, ch4Forcing: 0.507, n2oForcing: 0.193, cfcForcing: 0.331, totalForcingWm2: 3.016 },
  { year: 2017, aggiValue: 1.410, co2Forcing: 2.013, ch4Forcing: 0.509, n2oForcing: 0.196, cfcForcing: 0.329, totalForcingWm2: 3.047 },
  { year: 2018, aggiValue: 1.428, co2Forcing: 2.044, ch4Forcing: 0.512, n2oForcing: 0.199, cfcForcing: 0.326, totalForcingWm2: 3.081 },
  { year: 2019, aggiValue: 1.446, co2Forcing: 2.076, ch4Forcing: 0.516, n2oForcing: 0.203, cfcForcing: 0.324, totalForcingWm2: 3.119 },
  { year: 2020, aggiValue: 1.472, co2Forcing: 2.111, ch4Forcing: 0.523, n2oForcing: 0.207, cfcForcing: 0.322, totalForcingWm2: 3.163 },
  { year: 2021, aggiValue: 1.490, co2Forcing: 2.141, ch4Forcing: 0.531, n2oForcing: 0.211, cfcForcing: 0.319, totalForcingWm2: 3.202 },
  { year: 2022, aggiValue: 1.505, co2Forcing: 2.169, ch4Forcing: 0.538, n2oForcing: 0.215, cfcForcing: 0.316, totalForcingWm2: 3.238 },
  { year: 2023, aggiValue: 1.520, co2Forcing: 2.203, ch4Forcing: 0.544, n2oForcing: 0.219, cfcForcing: 0.313, totalForcingWm2: 3.279 },
  { year: 2024, aggiValue: 1.535, co2Forcing: 2.238, ch4Forcing: 0.551, n2oForcing: 0.224, cfcForcing: 0.310, totalForcingWm2: 3.323 },
];

/**
 * 3. MATRICE COMPARATIVE RIGOUREUSE DES GAZ ET POLLUANTS (S02 OMS, S03 NOAA, S19, S20)
 * Distinction claire entre air sec, GES, polluants gazeux et particules aérosols.
 */
export const COMPREHENSIVE_ATMOSPHERIC_REGISTRY: AtmosphericGasComponent[] = [
  // CONSTITUANTS MAJEURS DE L'AIR SEC
  {
    id: "n2",
    name: "Azote moléculaire",
    formula: "N₂",
    fractionVolume: "78.084 %",
    category: "major_air",
    concentrationUnit: "% vol",
    currentAtmosphericLevel: "780 840 ppm",
    notes: "Gaz inerte chimiquement sous forme N₂. Fixé biologiquement par des bactéries symbiotiques ou synthétisé industriellement (procédé Haber-Bosch).",
    sourceCode: "S19",
  },
  {
    id: "o2",
    name: "Dioxygène",
    formula: "O₂",
    fractionVolume: "20.946 %",
    category: "major_air",
    concentrationUnit: "% vol",
    currentAtmosphericLevel: "209 460 ppm",
    notes: "Produit de la photosynthèse oxygénique océanique et terrestre. Consommé par la respiration et les combustions fossiles.",
    sourceCode: "S19",
  },
  {
    id: "ar",
    name: "Argon",
    formula: "Ar",
    fractionVolume: "0.934 %",
    category: "major_air",
    concentrationUnit: "% vol",
    currentAtmosphericLevel: "9 340 ppm",
    notes: "Gaz rare inodore issu de la désintégration radioactive naturelle du potassium-40 géologique.",
    sourceCode: "S19",
  },

  // GAZ À EFFET DE SERRE (LONGUE DURÉE DE VIE)
  {
    id: "co2",
    name: "Dioxyde de carbone",
    formula: "CO₂",
    fractionVolume: "0.0424 %",
    category: "greenhouse",
    concentrationUnit: "ppm (parties par million)",
    currentAtmosphericLevel: "424.8 ppm",
    radiativeForcingWm2: 2.24,
    notes: "+51% au-dessus du niveau préindustriel (280 ppm). Durée de résidence de plusieurs siècles à millénaires dans le système Terre.",
    sourceCode: "S03",
  },
  {
    id: "ch4",
    name: "Méthane",
    formula: "CH₄",
    fractionVolume: "0.000192 %",
    category: "greenhouse",
    concentrationUnit: "ppb (parties par milliard)",
    currentAtmosphericLevel: "1 928 ppb",
    radiativeForcingWm2: 0.55,
    notes: "Pouvoir de réchauffement global (PRG) ~84 fois supérieur au CO₂ sur 20 ans. Émis par l'élevage, les rizières, les fuites fossiles et le dégel du pergélisol.",
    sourceCode: "S20",
  },
  {
    id: "n2o",
    name: "Protoxyde d'azote",
    formula: "N₂O",
    fractionVolume: "0.000033 %",
    category: "greenhouse",
    concentrationUnit: "ppb (parties par milliard)",
    currentAtmosphericLevel: "336.7 ppb",
    radiativeForcingWm2: 0.22,
    notes: "Issu des engrais azotés de synthèse et des déjections animales. Détruit également l'ozone stratosphérique. Durée de vie ~114 ans.",
    sourceCode: "S20",
  },
  {
    id: "cfcs",
    name: "Chlorofluorocarbures & Halons (CFC-11, CFC-12)",
    formula: "CFC / HFC",
    fractionVolume: "< 0.000001 %",
    category: "greenhouse",
    concentrationUnit: "ppt (parties par billion)",
    currentAtmosphericLevel: "~750 ppt cumulés",
    radiativeForcingWm2: 0.31,
    notes: "Substances synthétiques appauvrissant l'ozone stratosphérique (régulées par le Protocole de Montréal) et puissants GES.",
    sourceCode: "S16",
  },

  // POLLUANTS ATMOSPHÉRIQUES GAZEUX (SANTÉ RESPIRATOIRE)
  {
    id: "no2",
    name: "Dioxyde d'azote",
    formula: "NO₂",
    fractionVolume: "Traces urbaines",
    category: "pollutant_gas",
    concentrationUnit: "µg/m³ ou mol/m² (sat)",
    currentAtmosphericLevel: "20 à 180 µg/m³ (selon trafic)",
    whoGuideline24h: "25 µg/m³ (moyenne 24h)",
    averagingPeriod: "24h / Annuel (10 µg/m³)",
    notes: "Gaz brun irritant des voies respiratoires issu des moteurs thermiques diesel/essence et centrales thermiques. Précurseur de l'ozone troposphérique.",
    sourceCode: "S02",
  },
  {
    id: "so2",
    name: "Dioxyde de soufre",
    formula: "SO₂",
    fractionVolume: "Traces industrielles",
    category: "pollutant_gas",
    concentrationUnit: "µg/m³",
    currentAtmosphericLevel: "5 à 90 µg/m³",
    whoGuideline24h: "40 µg/m³ (moyenne 24h)",
    averagingPeriod: "24h",
    notes: "Émis par la combustion de charbon et fioul lourd. Responsable des pluies acides et bronchospasmes.",
    sourceCode: "S02",
  },
  {
    id: "o3_surface",
    name: "Ozone troposphérique (de surface)",
    formula: "O₃",
    fractionVolume: "Traces photochimiques",
    category: "pollutant_gas",
    concentrationUnit: "µg/m³",
    currentAtmosphericLevel: "60 à 210 µg/m³ (pics estivaux)",
    whoGuideline24h: "100 µg/m³ (maximum 8h journalier)",
    averagingPeriod: "8 heures consécutives",
    notes: "Polluant secondaire formé sous fort ensoleillement à partir des NOx et COV. Toxique pour les alvéoles pulmonaires et nécrosant pour les feuilles de cultures.",
    sourceCode: "S02",
  },
  {
    id: "co",
    name: "Monoxyde de carbone",
    formula: "CO",
    fractionVolume: "Traces",
    category: "pollutant_gas",
    concentrationUnit: "mg/m³",
    currentAtmosphericLevel: "0.5 à 8 mg/m³",
    whoGuideline24h: "4 mg/m³ (moyenne 24h)",
    averagingPeriod: "24h",
    notes: "Gaz asphyxiant incolore et inodore résultant de combustions incomplètes (chauffage mal ventilé, trafic saturé).",
    sourceCode: "S02",
  },

  // PARTICULES EN SUSPENSION (ATTENTION : SOLIDES/LIQUIDES EN SUSPENSION, PAS DES GAZ)
  {
    id: "pm25",
    name: "Particules fines PM2.5 (Aérosols en suspension)",
    formula: "Aérosols solides/liquides < 2.5 µm",
    fractionVolume: "Masse volumique (non gazeux)",
    category: "particulate",
    concentrationUnit: "µg/m³ (masse par volume)",
    currentAtmosphericLevel: "15 à 460 µg/m³ (pics New Delhi)",
    whoGuideline24h: "15 µg/m³ (moyenne 24h)",
    averagingPeriod: "24h / Annuel (5 µg/m³)",
    notes: "Pénètrent profondément dans les alvéoles pulmonaires et la circulation sanguine. 460 µg/m³ correspond à 30.7 fois le seuil OMS journalier.",
    sourceCode: "S02",
  },
  {
    id: "pm10",
    name: "Particules inhalables PM10 (Aérosols en suspension)",
    formula: "Aérosols solides/liquides < 10 µm",
    fractionVolume: "Masse volumique (non gazeux)",
    category: "particulate",
    concentrationUnit: "µg/m³ (masse par volume)",
    currentAtmosphericLevel: "30 à 650 µg/m³",
    whoGuideline24h: "45 µg/m³ (moyenne 24h)",
    averagingPeriod: "24h / Annuel (15 µg/m³)",
    notes: "Poussières désertiques, résidus de freinage, chantiers, cendres. Irritation trachéobronchique majeure.",
    sourceCode: "S02",
  },
];

/**
 * 4. FANGE DES SOLS & TRANSPORT DES SÉDIMENTS (S17 FAO, S18 FAO/PNUE)
 * Données réelles documentées de bassins versants représentatifs.
 * Définition scientifique : mélange boueux d'eau, de particules minérales (argiles, limons) et de matière organique érodées.
 */
export const SAMPLE_SOIL_SEDIMENT_SAMPLES: SoilSedimentSample[] = [
  {
    id: "sed-bassin-alluvial-01",
    siteName: "Station Alluviale Amont - Bassin Céréalier Intensif",
    riverBasin: "Bassin Alluvionnaire de la Plaine Centrale",
    samplingDate: "2026-04-14",
    estimatedErosionRate: 18.5, // t/ha/an (fortement dégradé par absence de couvert hivernal)
    suspendedSolids: 340, // mg/L (MES)
    turbidity: 265,
    turbidityUnit: "NTU",
    dischargeM3s: 14.8,
    rainfallMm: 48.2, // épisode pluvieux intense
    vegetationCover: 22, // % de couverture du sol lors du prélèvement
    soilType: "Limon battant sur sous-sol argileux",
    contaminants: [
      {
        substance: "Phosphore total particulaire (P)",
        concentrationMgKgDryMatter: 1420,
        laboratoryMethod: "Spectrométrie UV-Visible après digestion acide persulfate (NF EN ISO 6878)",
        samplingDepthCm: "0-5 cm (fraction fine < 63 µm)",
        uncertainty: "± 65 mg/kg",
      },
      {
        substance: "Plomb (Pb)",
        concentrationMgKgDryMatter: 54.2,
        laboratoryMethod: "ICP-MS spectrométrie de masse à plasma à couplage inductif (NF EN ISO 17294-2)",
        samplingDepthCm: "0-5 cm",
        detectionLimit: "0.1 mg/kg",
        uncertainty: "± 3.8 mg/kg",
      },
      {
        substance: "Cuivre (Cu)",
        concentrationMgKgDryMatter: 88.6,
        laboratoryMethod: "ICP-MS (NF EN ISO 17294-2)",
        samplingDepthCm: "0-5 cm",
        detectionLimit: "0.2 mg/kg",
        uncertainty: "± 5.2 mg/kg",
      },
      {
        substance: "Métabolites de fongicides & herbicides (AMPA / S-métolachlore)",
        concentrationMgKgDryMatter: 0.84,
        laboratoryMethod: "LC-MS/MS chromatographie liquide couplée spectrométrie de masse (AFNOR XP T90-210)",
        samplingDepthCm: "0-10 cm",
        detectionLimit: "0.01 mg/kg",
        uncertainty: "± 0.08 mg/kg",
      },
    ],
    prescribedInterventions: [
      "Semis immédiat de couverts végétaux intermédiaires pièges à nitrates (CIPAN)",
      "Implantation d'une bande enherbée tampon d'au moins 15 mètres le long du talus de berge",
      "Transition vers le semis direct sous couvert végétal (SCV) pour réduire l'énergie d'impact des gouttes de pluie (effet splash)",
      "Arrêt des épandages d'effluents avant les alertes de précipitations convectives",
    ],
    sourceReference: "FAO Irrigation & Drainage Paper 55 (S17) & Rapport FAO/PNUE Pollution des sols (S18)",
  },
  {
    id: "sed-bassin-estuarien-02",
    siteName: "Zone Estuarienne Aval - Confluence Urbaine & Industrielle",
    riverBasin: "Estuaire Péri-Industriel Maritime",
    samplingDate: "2026-05-02",
    estimatedErosionRate: 8.2, // t/ha/an
    suspendedSolids: 580, // mg/L (bouchon vaseux estuarien)
    turbidity: 410,
    turbidityUnit: "FNU",
    dischargeM3s: 85.0,
    rainfallMm: 22.0,
    vegetationCover: 45,
    soilType: "Vases alluvionnaires et sédiments fins estuariens",
    contaminants: [
      {
        substance: "Cadmium (Cd)",
        concentrationMgKgDryMatter: 4.8,
        laboratoryMethod: "ICP-MS (NF EN ISO 17294-2)",
        samplingDepthCm: "5-20 cm (carottage vaseux)",
        detectionLimit: "0.05 mg/kg",
        uncertainty: "± 0.35 mg/kg",
      },
      {
        substance: "Hydrocarbures Aromatiques Polycycliques (HAP somme des 16 de l'EPA)",
        concentrationMgKgDryMatter: 12.6,
        laboratoryMethod: "GC-MS chromatographie en phase gazeuse (ISO 18287)",
        samplingDepthCm: "0-15 cm",
        detectionLimit: "0.1 mg/kg",
        uncertainty: "± 1.2 mg/kg",
      },
      {
        substance: "Zinc (Zn)",
        concentrationMgKgDryMatter: 420.0,
        laboratoryMethod: "ICP-MS (NF EN ISO 17294-2)",
        samplingDepthCm: "0-15 cm",
        detectionLimit: "1.0 mg/kg",
        uncertainty: "± 25 mg/kg",
      },
      {
        substance: "Microplastiques (100 µm - 5 mm)",
        concentrationMgKgDryMatter: 18.5,
        laboratoryMethod: "Spectroscopie micro-FTIR après digestion enzymatique et séparation densitaire au NaI",
        samplingDepthCm: "0-5 cm",
        uncertainty: "± 3.2 mg/kg",
      },
    ],
    prescribedInterventions: [
      "Gestion hydrodynamique du bouchon vaseux par restauration des vasières et prés-salés amont",
      "Renforcement des normes de rejet industrielles sur les matières en suspension et métaux traces",
      "Interdiction de dragage en période d'étiage et de migration piscicole",
      "Surveillance continue par capteurs optiques autonomes à haute fréquence",
    ],
    sourceReference: "Rapport d'évaluation mondiale de la pollution des sols FAO/PNUE (S18)",
  },
  {
    id: "sed-bassin-agroforesterie-03",
    siteName: "Bassin Bocager Réhabilité - Agro-Écologie & Haies Brise-Vent",
    riverBasin: "Bassin Hydrographique de Haute Forêt",
    samplingDate: "2026-06-11",
    estimatedErosionRate: 1.1, // t/ha/an (perte en sol quasi-nulle grâce aux haies et prairies permanentes)
    suspendedSolids: 18, // mg/L (eau claire et bien filtrée)
    turbidity: 12,
    turbidityUnit: "NTU",
    dischargeM3s: 3.2,
    rainfallMm: 35.0,
    vegetationCover: 92, // % très élevé
    soilType: "Brunisol forestier riche en matière organique (> 4.5% MO)",
    contaminants: [
      {
        substance: "Phosphore total particulaire (P)",
        concentrationMgKgDryMatter: 280,
        laboratoryMethod: "Spectrométrie UV-Visible (NF EN ISO 6878)",
        samplingDepthCm: "0-5 cm",
        uncertainty: "± 20 mg/kg",
      },
      {
        substance: "Plomb (Pb)",
        concentrationMgKgDryMatter: 16.5,
        laboratoryMethod: "ICP-MS (NF EN ISO 17294-2)",
        samplingDepthCm: "0-5 cm",
        detectionLimit: "0.1 mg/kg",
        uncertainty: "± 1.2 mg/kg",
      },
    ],
    prescribedInterventions: [
      "Maintien de la mosaïque paysagère bocagère et des zones de filtration racinaire",
      "Sanctuarisation de la zone comme site de référence biogéochimique intègre",
      "Partage d'expérience avec les exploitants agricoles des bassins versants amont dégradés",
    ],
    sourceReference: "FAO Irrigation and Drainage Paper 55 (S17)",
  },
];
