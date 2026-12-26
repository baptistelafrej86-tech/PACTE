// Données officielles et structurées du RAPPORT GAÏA 2
// La Terre, le Sol et l’Empreinte Humaine : Sols vivants, pressions humaines et horizon 2035
// Édition enrichie du 29 septembre 2026

export interface GaiaAtmosphericPoint {
  year: number;
  nature: "Mesurée" | "Calculée";
  co2Ppm: number;
  ch4Ppb: number;
  n2oPpb: number;
  sf6Ppt: number;
}

export interface SoilPressureItem {
  pressure: string;
  mechanism: string;
  consequence: string;
}

export interface Horizon2035DomainItem {
  domain: string;
  facts: string;
  cautiousReading2035: string;
  tag: "Guerre" | "Énergie" | "Glaces" | "Océan" | "Eau";
}

export interface SpeciesFollowUp {
  name: string;
  scientificName?: string;
  status: "Éteinte" | "En danger critique";
  regionOrThreat: string;
  historicalOrOutlook: string;
}

export interface ActionFrontItem {
  front: string;
  priorityActions: string;
  why: string;
}

export interface SatelliteSourceItem {
  id: string;
  name: string;
  usages: string;
  limits: string;
  referenceTag: string;
  badge: string;
}

export interface SatelliteExpansionMission {
  id: string;
  name: string;
  agency: string;
  timeline: string;
  contribution: string;
  referenceTag: string;
  category: "Copernicus Expansion" | "ESA Earth Explorer" | "NASA / Internationale";
}

export interface SatelliteOfficialPortal {
  id: string;
  name: string;
  topic: string;
  url: string;
  organization: string;
}

export const GAIA2_METADATA = {
  title: "RAPPORT GAÏA 2",
  subtitle: "La Terre, le Sol et l’Empreinte Humaine",
  tagline: "Sols vivants, pressions humaines et horizon 2035",
  edition: "Édition enrichie du 29 septembre 2026",
  missionStatement:
    "Comprendre ce qui se dégrade. Distinguer ce qui est mesuré de ce qui pourrait advenir. Relier les causes, les impacts et les marges d’action.",
  scopePill: "Sols · Énergie · Glaces · Eau · Santé · Biodiversité · Atmosphère · Télédétection",
  classification: "Rapport scientifique et prospectif destiné au partage public",
  fullReportUrl: "https://gaia-terre-horizon-2035.tisteba89.chatgpt.site",
  doiCo2Ch4: "10.15138/9N0H-ZH07",
  doiN2oSf6: "10.15138/P8XG-AA10",
  dateSatellitesStatus: "28 septembre 2026",
};

export const GAIA2_READING_GUIDE = [
  {
    mark: "Fait établi",
    color: "emerald",
    meaning: "Observation ou mécanisme documenté par des instruments ou des publications évaluées par les pairs.",
  },
  {
    mark: "Projection ou hypothèse",
    color: "amber",
    meaning: "Résultat conditionnel dont les hypothèses et paramètres mathématiques restent explicitement visibles.",
  },
  {
    mark: "À nuancer",
    color: "purple",
    meaning: "Formulation trop générale, échéance temporelle incertaine ou lien de causalité locale à vérifier.",
  },
];

export const GAIA2_SOIL_PRESSURES: SoilPressureItem[] = [
  {
    pressure: "Sols nus, déboisement, surpâturage",
    mechanism: "Arrachement et transport des particules superficielles par ruissellement et éolien",
    consequence: "Perte de terre arable et nutriments majeurs ; dépôts sédimentaires excessifs en aval",
  },
  {
    pressure: "Engins lourds sur sol humide",
    mechanism: "Tassement mécanique de la structure et effondrement de la porosité macroporeuse",
    consequence: "Infiltration d’eau et enracinement des plantes fortement réduits, asphyxie racinaire",
  },
  {
    pressure: "Irrigation ou apports mal adaptés",
    mechanism: "Accumulation de sels solubles (salinisation secondaire) ou déséquilibres ioniques",
    consequence: "Fertilité agronomique et activité biologique microbienne durablement affectées",
  },
  {
    pressure: "Urbanisation & infrastructures",
    mechanism: "Imperméabilisation totale (béton, bitume) et accélération brutale du ruissellement",
    consequence: "Perte irréversible des fonctions écologiques du sol et surchauffe thermique locale",
  },
  {
    pressure: "Mines, rejets industriels, déchets",
    mechanism: "Introduction de contaminants persistants (métaux lourds, xénobiotiques, PFAS)",
    consequence: "Exposition écotoxicologique des organismes vivants et réhabilitation très complexe",
  },
];

export const GAIA2_HORIZON_2035: Horizon2035DomainItem[] = [
  {
    domain: "Guerres & Conflits",
    facts:
      "Destruction d'installations énergétiques, réseaux d'eau potable et assainissement ; débris et contaminants persistants.",
    cautiousReading2035:
      "Des dommages environnementaux peuvent persister des décennies après les combats. Aucun nombre mondial de conflits ou de victimes n'est prédit.",
    tag: "Guerre",
  },
  {
    domain: "Combustibles Fossiles",
    facts:
      "Charbon, essence, diesel, mazout et gaz émettent du CO₂ lors de la combustion ; des fuites massives de CH₄ surviennent lors de l'extraction et du transport.",
    cautiousReading2035:
      "Une dépendance énergétique persistante entretient l'accumulation continue de GES dans l'air. Les consommations exactes ne se déduisent pas directement des concentrations.",
    tag: "Énergie",
  },
  {
    domain: "Glaciers Alpins",
    facts:
      "Le réseau GLAMOS estime une perte record de 24 % du volume glaciaire suisse entre 2015 et 2025.",
    cautiousReading2035:
      "Le recul devrait se poursuivre à un rythme soutenu, surtout pour les glaciers de basse altitude ; cela ne signifie pas la disparition de toutes les glaces alpines en 2035.",
    tag: "Glaces",
  },
  {
    domain: "Arctique (Banquise)",
    facts:
      "La banquise est de la glace flottante ; de premiers mois de septembre presque sans glace (superficie < 1 million km²) sont possibles dans les années 2030–2050.",
    cautiousReading2035:
      "Une possibilité d'ouverture estivale saisonnière ne garantit pas un océan Arctique entièrement libre de glace à l'horizon 2035.",
    tag: "Glaces",
  },
  {
    domain: "Groenland & Antarctique",
    facts:
      "Les deux grandes calottes continentales perdent annuellement de la masse nette (données satellitaires GRACE) et contribuent directement au niveau marin.",
    cautiousReading2035:
      "La poursuite des pertes de glace est scientifiquement plausible et observée ; leur disparition totale en 2035 n’est étayée par aucun modèle.",
    tag: "Glaces",
  },
  {
    domain: "Mers & Océans",
    facts:
      "Le niveau marin mondial a augmenté en moyenne de 4,7 mm/an sur la décennie 2015–2024 (OMM State of Climate 2024).",
    cautiousReading2035:
      "Prolonger arithmétiquement ce seul rythme sur 10 ans donne +4,7 cm : il s’agit d'une illustration à pente constante, ni d'une prévision locale ni d'un plafond physique.",
    tag: "Océan",
  },
  {
    domain: "Nappes Phréatiques",
    facts:
      "Surexploitation quantitative, pollutions de surface et biseaux salins côtiers sont des problèmes distincts pouvant se cumuler.",
    cautiousReading2035:
      "Certaines réserves d'eau souterraine pourraient devenir beaucoup plus difficiles à traiter ou exploiter ; aucun pourcentage mondial de perte n'est scientifiquement étayé.",
    tag: "Eau",
  },
];

export const GAIA2_SPECIES: SpeciesFollowUp[] = [
  {
    name: "Dodo",
    scientificName: "Raphus cucullatus",
    status: "Éteinte",
    regionOrThreat: "Île Maurice (Chasse & espèces introduites)",
    historicalOrOutlook: "Disparu à la fin du XVIIe siècle ; symbole mondial de l'extinction anthropique insulaire.",
  },
  {
    name: "Tourte voyageuse",
    scientificName: "Ectopistes migratorius",
    status: "Éteinte",
    regionOrThreat: "Amérique du Nord (Chasse industrielle & déforestation)",
    historicalOrOutlook: "Oiseau autrefois le plus abondant de la Terre ; éteint au début du XXe siècle (1914).",
  },
  {
    name: "Thylacine (Loup de Tasmanie)",
    scientificName: "Thylacinus cynocephalus",
    status: "Éteinte",
    regionOrThreat: "Australie et Tasmanie (Persécution & primes de chasse)",
    historicalOrOutlook: "Dernier spécimen mort en captivité en 1936 ; disparition d'un prédateur marsupial unique.",
  },
  {
    name: "Vaquita (Marsouin du Pacifique)",
    scientificName: "Phocoena sinus",
    status: "En danger critique",
    regionOrThreat: "Golfe de Californie (Captures accidentelles filets maillants)",
    historicalOrOutlook: "Population résiduelle infime (< 15 individus) ; avenir biologique entièrement indéterminé.",
  },
  {
    name: "Rhinocéros de Java",
    scientificName: "Rhinoceros sondaicus",
    status: "En danger critique",
    regionOrThreat: "Parc national d'Ujung Kulon (Population unique très restreinte)",
    historicalOrOutlook: "Vulnérable aux épidémies, tsunamis et braconnage ; conservation in situ sous haute surveillance.",
  },
  {
    name: "Orang-outan de Sumatra",
    scientificName: "Pongo abelii",
    status: "En danger critique",
    regionOrThreat: "Forêts tropicales indonésiennes (Palmiers à huile & fragmentation)",
    historicalOrOutlook: "Perte accélérée de l'habitat arboricole ; nécessite des corridors écologiques sanctuarisés.",
  },
];

export const GAIA2_ATMOSPHERIC_SERIES: GaiaAtmosphericPoint[] = [
  { year: 2025, nature: "Mesurée", co2Ppm: 425.62, ch4Ppb: 1935.94, n2oPpb: 338.85, sf6Ppt: 12.24 },
  { year: 2026, nature: "Calculée", co2Ppm: 428.22, ch4Ppb: 1946.12, n2oPpb: 339.92, sf6Ppt: 12.61 },
  { year: 2027, nature: "Calculée", co2Ppm: 430.81, ch4Ppb: 1956.29, n2oPpb: 340.99, sf6Ppt: 12.97 },
  { year: 2028, nature: "Calculée", co2Ppm: 433.41, ch4Ppb: 1966.47, n2oPpb: 342.05, sf6Ppt: 13.34 },
  { year: 2029, nature: "Calculée", co2Ppm: 436.01, ch4Ppb: 1976.64, n2oPpb: 343.12, sf6Ppt: 13.70 },
  { year: 2030, nature: "Calculée", co2Ppm: 438.61, ch4Ppb: 1986.82, n2oPpb: 344.19, sf6Ppt: 14.07 },
  { year: 2031, nature: "Calculée", co2Ppm: 441.20, ch4Ppb: 1996.99, n2oPpb: 345.26, sf6Ppt: 14.44 },
  { year: 2032, nature: "Calculée", co2Ppm: 443.80, ch4Ppb: 2007.16, n2oPpb: 346.33, sf6Ppt: 14.80 },
  { year: 2033, nature: "Calculée", co2Ppm: 446.40, ch4Ppb: 2017.34, n2oPpb: 347.39, sf6Ppt: 15.17 },
  { year: 2034, nature: "Calculée", co2Ppm: 448.99, ch4Ppb: 2027.52, n2oPpb: 348.46, sf6Ppt: 15.53 },
  { year: 2035, nature: "Calculée", co2Ppm: 451.59, ch4Ppb: 2037.69, n2oPpb: 349.53, sf6Ppt: 15.90 },
];

export const GAIA2_ACTION_FRONTS: ActionFrontItem[] = [
  {
    front: "Sols & Couverture Végétale",
    priorityActions:
      "Maintien permanent de la couverture végétale ; passages d'engins adaptés ; gestion fine de l'eau et des apports minéraux ; zéro artificialisation nette.",
    why: "Préserver la structure macroporeuse, l'infiltration naturelle, la fertilité microbiologique et la capacité de stockage de carbone du sol.",
  },
  {
    front: "Énergie & Décarbonation",
    priorityActions:
      "Sortie accélérée des combustibles fossiles (charbon, pétrole, gaz) ; sobriété et efficacité ; électrification des usages ; traque systématique des fuites de méthane CH4.",
    why: "Freiner l'accumulation des GES dans l'atmosphère et réduire simultanément les polluants toxiques associés (particules, suies, SO₂).",
  },
  {
    front: "Eau Douce & Conflits",
    priorityActions:
      "Sanctuarisation des périmètres de captage et réhabilitation des réseaux ; dépollution des sites sensibles ; anticipation rigoureuse de la salinisation côtière.",
    why: "Réduire l'exposition des populations aux contaminants et maintenir la continuité des services d'eau potable et d'irrigation vitale.",
  },
  {
    front: "Santé & Biodiversité (One Health)",
    priorityActions:
      "Surveillance épidémiologique des vecteurs de maladies (moustiques tigres, tiques) ; intervention précoce sur les espèces exotiques invasives ; protection des habitats primaires.",
    why: "Éviter que les dégradations écosystémiques n'atteignent des seuils irréversibles ou des coûts sociosanitaires hors de portée.",
  },
];

// SECTION 6 : ANNEXE DONNÉES SATELLITAIRES & MISSIONS À VENIR (28 SEPTEMBRE 2026)
export const GAIA2_SATELLITE_SOURCES: SatelliteSourceItem[] = [
  {
    id: "sentinel-1",
    name: "Sentinel-1",
    usages:
      "Radar SAR, produits GRD et, pour des analyses spécialisées, SLC. Repérer des inondations et des changements de surface ; l’interférométrie peut renseigner sur des déplacements du terrain.",
    limits:
      "Le radar observe de jour comme de nuit et à travers les nuages, mais demande des corrections. Relief, végétation et constructions compliquent l’interprétation.",
    referenceTag: "[S14]",
    badge: "Radar SAR / Jour & Nuit",
  },
  {
    id: "sentinel-2",
    name: "Sentinel-2",
    usages:
      "Réflectance de surface L2A. Suivre la couverture végétale, les sols nus, les forêts, les eaux, la neige et les contours glaciaires ; certaines bandes spectrales ont une résolution de 10 m.",
    limits:
      "Nuages, ombres, saison, angle solaire et correction atmosphérique influencent les comparaisons. L’image optique ne donne pas la composition chimique du sol.",
    referenceTag: "[S14]",
    badge: "Optique Multispectral 10 m",
  },
  {
    id: "sentinel-3",
    name: "Sentinel-3",
    usages:
      "Température de surface des terres et des océans, couleur de l’eau et altimétrie. Utile pour de grands espaces continentaux et des tendances thermiques océaniques.",
    limits:
      "Une température de surface n’est pas une température de l’air. Résolution et portée dépendent du produit ; les indicateurs de chlorophylle sont dérivés.",
    referenceTag: "[S14]",
    badge: "Thermique & Couleur Océan",
  },
  {
    id: "sentinel-5p",
    name: "Sentinel-5P / TROPOMI",
    usages:
      "Produits atmosphériques sur le NO₂, le SO₂, le CO, l’ozone, le CH₄, le formaldéhyde et certains indicateurs d’aérosols troposphériques.",
    limits:
      "Les produits cités ne comprennent pas de mesure du CO₂. Une colonne atmosphérique totale n’est pas une concentration respirée au niveau de la rue.",
    referenceTag: "[S14]",
    badge: "Chimie Atmosphérique & CH4",
  },
  {
    id: "landsat",
    name: "Landsat (USGS / NASA)",
    usages:
      "Archive multispectrale historique continue de la surface terrestre commencée en 1972. Réflectance et température de surface pour étudier les paysages, les forêts, les villes et les eaux.",
    limits:
      "Il faut harmoniser les capteurs (MSS, TM, ETM+, OLI), les saisons et les masques qualité. La température de surface n’est pas la température de l’air.",
    referenceTag: "[S15]",
    badge: "Archive Mondiale Depuis 1972",
  },
  {
    id: "oco-2",
    name: "OCO-2 (NASA)",
    usages:
      "XCO₂, fraction molaire moyenne de CO₂ sur la colonne d’air sec observée ; utile pour suivre le CO₂ atmosphérique à grande échelle globale.",
    limits:
      "La couverture au sol est discontinue en bandes étroites. XCO₂ ne mesure pas directement les émissions d’une installation locale ; leur estimation exige météo et modélisation inverse.",
    referenceTag: "[S16]",
    badge: "XCO2 Colonne d'Air Sec",
  },
  {
    id: "grace",
    name: "GRACE / GRACE-FO (NASA / GFZ)",
    usages:
      "Variations mensuelles du champ de gravité terrestre converties en anomalies de masse, notamment pour les grands stocks d’eau souterraine et les calottes glaciaires.",
    limits:
      "Résolution spatiale effective de l’ordre de quelques centaines de kilomètres (~300 km). Inadapté à une parcelle ou à un petit glacier alpin ; l’eau souterraine doit être séparée des autres masses.",
    referenceTag: "[S17]",
    badge: "Gravimétrie Spatiale & Masses d'Eau",
  },
];

export const GAIA2_SATELLITE_COMPLEMENTS = [
  {
    name: "SMAP (NASA)",
    role: "Estime l'humidité superficielle du sol à grande échelle globale via micro-ondes passives/actives, sans toutefois fournir d'analyse chimique du substrat.",
    refTag: "[S18]",
  },
  {
    name: "NASA FIRMS (MODIS & VIIRS)",
    role: "Signale en temps quasi réel les anomalies thermiques et les feux actifs, sans mesurer à lui seul toute la surface brûlée finale ni en établir la cause humaine ou foudre.",
    refTag: "[S19]",
  },
];

export const GAIA2_UPCOMING_MISSIONS: SatelliteExpansionMission[] = [
  {
    id: "co2m",
    name: "CO₂M (Copernicus Anthropogenic CO₂ Monitoring)",
    agency: "ESA / Copernicus",
    timeline: "Première unité visée en 2027 ; suivantes annoncées à environ 6 mois puis 1 an d’intervalle.",
    contribution:
      "Mesures conjointes de CO₂, CH₄ et NO₂ pour améliorer la quantification des émissions anthropiques urbaines et industrielles. Restent calculées par modélisation inverse et comparées aux inventaires.",
    referenceTag: "[S2]",
    category: "Copernicus Expansion",
  },
  {
    id: "chime",
    name: "CHIME (Copernicus Hyperspectral Imaging Mission)",
    agency: "ESA / Copernicus",
    timeline: "CHIME-A visé en 2028 ; CHIME-B en 2030.",
    contribution:
      "Imagerie hyperspectrale continue des terres émergées et des eaux côtières : caractérisation fine des cultures agricoles, couverture terrestre, minéraux et biodiversité végétale.",
    referenceTag: "[S3]",
    category: "Copernicus Expansion",
  },
  {
    id: "cimr",
    name: "CIMR (Copernicus Imaging Microwave Radiometer)",
    agency: "ESA / Copernicus",
    timeline: "Mission en préparation active (calendrier en cours de consolidation).",
    contribution:
      "Radiométrie micro-ondes multifréquence pour suivre la température et concentration de la glace de mer, et la salinité de surface des océans avec un intérêt marqué pour les régions polaires.",
    referenceTag: "[S4]",
    category: "Copernicus Expansion",
  },
  {
    id: "cristal",
    name: "CRISTAL (Copernicus Polar Ice and Snow Topography Altimeter)",
    agency: "ESA / Copernicus",
    timeline: "Lancement prévu en 2028 dans le calendrier publié.",
    contribution:
      "Altimétrie radar bivoie pour mesurer l’épaisseur de la glace de mer, la couche de neige qui la recouvre et l’altitude topographique des calottes du Groenland et de l'Antarctique.",
    referenceTag: "[S5]",
    category: "Copernicus Expansion",
  },
  {
    id: "lstm",
    name: "LSTM (Land Surface Temperature Monitoring)",
    agency: "ESA / Copernicus",
    timeline: "Mission annoncée pour rejoindre le système Sentinel en 2028.",
    contribution:
      "Température de surface terrestre et évapotranspiration à une échelle spatiale beaucoup plus fine ; suivi du stress hydrique agricole (attention : n'est toujours pas la température de l'air respirée).",
    referenceTag: "[S6]",
    category: "Copernicus Expansion",
  },
  {
    id: "rose-l",
    name: "ROSE-L (Radar Observing System for Europe in L-band)",
    agency: "ESA / Copernicus",
    timeline: "Lancement prévu en 2028 dans le calendrier publié.",
    contribution:
      "Radar en bande L pour pénétrer sous le couvert forestier, quantifier la biomasse végétale, suivre l’humidité des sols profonds, l’usage des terres et l'état de la cryosphère.",
    referenceTag: "[S7]",
    category: "Copernicus Expansion",
  },
  {
    id: "forum",
    name: "FORUM",
    agency: "ESA (Earth Explorer 9)",
    timeline: "2027 prévu.",
    contribution:
      "Mesures inédites dans l’infrarouge lointain pour observer le rayonnement thermique sortant de la Terre et contraindre avec précision le bilan radiatif du système climatique.",
    referenceTag: "[S8]",
    category: "ESA Earth Explorer",
  },
  {
    id: "harmony",
    name: "Harmony",
    agency: "ESA (Earth Explorer 10)",
    timeline: "Objectif de lancement autour de 2029 annoncé par l’ESA.",
    contribution:
      "Deux satellites radar et thermiques volant en formation serrée avec Sentinel-1 pour mesurer en 3D les déformations des glaces, des sols et les courants marins de surface.",
    referenceTag: "[S9]",
    category: "ESA Earth Explorer",
  },
  {
    id: "wivern",
    name: "WIVERN",
    agency: "ESA (Earth Explorer 11)",
    timeline: "Mission sélectionnée en 2025 ; date de lancement en cours de calage.",
    contribution:
      "Radar Doppler conique pour mesurer les vents à l'intérieur même des nuages et profiler les précipitations, la neige et la glace atmosphérique.",
    referenceTag: "[S10]",
    category: "ESA Earth Explorer",
  },
  {
    id: "grace-c",
    name: "GRACE-C (GRACE Continuity)",
    agency: "NASA / DLR",
    timeline: "Lancement indiqué en décembre 2028 par la NASA (prévisionnel).",
    contribution:
      "Poursuite ininterrompue de la série gravimétrique spatiale : bilan de masse des calottes polaires, des grands glaciers et des aquifères profonds mondiaux.",
    referenceTag: "[S11]",
    category: "NASA / Internationale",
  },
  {
    id: "landsat-next",
    name: "Landsat Next (Landsat 10)",
    agency: "NASA / USGS",
    timeline: "Lancement attendu en 2031 selon la page officielle NASA.",
    contribution:
      "Constellation de trois satellites offrant 26 bandes spectrales (vs 11 sur Landsat 8/9) et un temps de revisite inférieur à 6 jours pour surveiller cultures, forêts et eaux.",
    referenceTag: "[S12]",
    category: "NASA / Internationale",
  },
  {
    id: "geoxo",
    name: "GeoXO (Geostationary Extended Observations)",
    agency: "NOAA / NASA",
    timeline: "Premier lancement prévu en 2032 ; le suivant en 2034.",
    contribution:
      "Satellites géostationnaires couvrant l’hémisphère occidental : météo sévère, fumées de feux de forêt, poussières, sécheresses et inondations (couverture régionale, non mondiale).",
    referenceTag: "[S13]",
    category: "NASA / Internationale",
  },
];

export const GAIA2_SATELLITE_METHODOLOGY_RULES = [
  {
    title: "Définition préalable de la question",
    text: "Définir une question biophysique précise, une zone géographique délimitée et une période temporelle comparable avant de choisir un capteur ou une constellation.",
  },
  {
    title: "Sélection de produits validés",
    text: "Sélectionner un produit scientifique validé au niveau L2/L3 et consigner systématiquement sa version, ses unités, sa résolution spatiale native et sa documentation d'étalonnage.",
  },
  {
    title: "Masques qualité et saisons cohérentes",
    text: "Appliquer rigoureusement les masques qualité, nuages et ombres ; comparer des saisons phénologiques et des conditions d'éclairement solaire cohérentes.",
  },
  {
    title: "Clarté des statuts épistémiques",
    text: "Présenter impérativement les résultats selon leur nature : observation directe, indicateur dérivé calculé, mesure in situ au sol ou projection prospective modélisée.",
  },
  {
    title: "Vérification et corrélation de terrain",
    text: "Pour attribuer une cause formelle, évaluer une pollution locale ou mesurer l'exposition des populations, croiser obligatoirement les données satellitaires avec des stations au sol, des prélèvements et des inventaires indépendants.",
  },
];

// SECTION 7 : DU SATELLITE AU TERRAIN (PROPOSITIONS DE MISE EN ŒUVRE • 29 SEPTEMBRE 2026)
export const GAIA2_FIELD_TO_SATELLITE_SECTIONS = [
  {
    title: "Prévoir la vérification de terrain",
    tagline: "Relier les résolutions spatiales aux réalités écologiques locales",
    content:
      "Pour chaque analyse pilote menée dans Gaïa 2, il est impératif de prévoir les observations locales nécessaires : stations météo de référence, relevés de terrain, inventaires de faune/flore ou prélèvements de sol adaptés à la question posée. Consigner systématiquement le lieu, la date, le protocole, le matériel utilisé et les limites de chaque mesure. Vérifier la compatibilité des périodes d'acquisition, des unités physiques et des échelles géographiques avant toute comparaison avec un produit satellite.",
    citizenScienceNote:
      "Les observations citoyennes peuvent utilement compléter ce suivi. Pour les capteurs grand public, documenter précisément leur fonctionnement et prévoir un étalonnage régulier avec une référence certifiée avant d'en interpréter les valeurs. Une observation isolée ne suffit jamais à établir une tendance robuste, une causalité environnementale ou un risque sanitaire.",
  },
  {
    title: "Relier les résultats aux besoins locaux",
    tagline: "Cas d'étude pilote : Îlots de chaleur urbains et santé des sols",
    content:
      "Exemple de test proposé : étudier les contrastes de température de surface d’un quartier (par exemple via Landsat ou LSTM), puis organiser des observations locales de l’ombre, de la canopée végétale et, avec un protocole métrologique adapté, de la température réelle de l’air respiré. L’objectif est de repérer les secteurs prioritaires à examiner avec les habitants et les services municipaux compétents pour co-construire des aménagements d'ombrage et de désimperméabilisation.",
    operationalWarning:
      "La carte thermique satellite ne doit jamais être présentée comme une mesure directe de l'exposition physiologique des personnes. Une fiche de suivi documente la question, les incertitudes, l'action locale envisagée et les critères d'évaluation de ses effets réels dans le temps.",
  },
];

// SECTION 8 : ANTICIPATION ET AUTONOMIE JUSQU'EN 2035
export const GAIA2_AUTONOMY_PRINCIPLES = [
  {
    id: "phenology",
    title: "Comparer les cycles du vivant",
    guideline: "Phénologie & Dynamiques Biologiques",
    description:
      "Pour le suivi de la végétation et des sols, privilégier des comparaisons à des stades phénologiques comparables (débourrement, floraison, sénescence) plutôt qu'à de simples dates calendaires fixes. Conserver le suivi des dates de ces stades pour ne pas effacer un éventuel décalage saisonnier induit par le climat.",
  },
  {
    id: "verifiable-metrics",
    title: "Privilégier des indicateurs vérifiables",
    guideline: "Traçabilité & Qualité Métrologique",
    description:
      "Choisir un petit ensemble d'indicateurs robustes répondant précisément à la problématique locale. Conserver pour chacun les sources officielles, versions de produit, DOI pérennes, filtres qualité, unités physiques et incertitudes associées. Une multiplication désordonnée de données ne constitue pas, en soi, une validation scientifique.",
  },
  {
    id: "offline-resilience",
    title: "Conserver les données et les méthodes",
    guideline: "Résilience Hors Ligne & Logiciels Libres",
    description:
      "Pour limiter la dépendance aux réseaux et prévenir une interruption de service, stocker des copies locales documentées des données utiles. Archiver les scripts de calcul, leurs dépendances logicielles et favoriser des outils open source et des formats ouverts. Tester régulièrement la reproduction d'une analyse sur un échantillon hors ligne.",
  },
  {
    id: "autonomous-transmission",
    title: "Transmettre pour rendre autonome",
    guideline: "Indépendance Cognitive & Rigueur de l'IA",
    description:
      "Chaque protocole d'analyse doit pouvoir être compris, audité et repris par un tiers : fournir une fiche méthodologique pas à pas, un jeu d'essai reproductible et une notice explicative des limites. L'IA peut aider à organiser et clarifier les résultats, mais les données brutes, les équations et les choix scientifiques doivent impérativement rester vérifiables indépendamment de l'intervention de l'IA.",
  },
];

// SOURCES OFFICIELLES ET PORTAILS SCIENTIFIQUES [S1] À [S19]
export const GAIA2_OFFICIAL_PORTALS: SatelliteOfficialPortal[] = [
  {
    id: "S1",
    name: "Copernicus SentiWiki — Missions d’expansion Sentinel",
    topic: "Vue d'ensemble des 6 missions Copernicus Sentinel Expansion (CO₂M, CHIME, CIMR, CRISTAL, LSTM, ROSE-L)",
    url: "https://sentiwiki.copernicus.eu/web/sentinel-expansion-missions",
    organization: "ESA / Commission Européenne",
  },
  {
    id: "S2",
    name: "Copernicus SentiWiki — Mission CO₂M",
    topic: "Surveillance spatiale des émissions anthropiques mondiales de dioxyde de carbone et de méthane",
    url: "https://sentiwiki.copernicus.eu/web/co2m",
    organization: "Copernicus / ESA",
  },
  {
    id: "S3",
    name: "Copernicus SentiWiki — Mission CHIME",
    topic: "Mission d'imagerie hyperspectrale pour l'agriculture, la minéralogie et la biodiversité des sols",
    url: "https://sentiwiki.copernicus.eu/web/chime",
    organization: "Copernicus / ESA",
  },
  {
    id: "S4",
    name: "Copernicus SentiWiki — Mission CIMR",
    topic: "Radiométrie micro-ondes pour la banquise polaire, l'épaisseur de glace et la salinité océanique",
    url: "https://sentiwiki.copernicus.eu/web/cimr",
    organization: "Copernicus / ESA",
  },
  {
    id: "S5",
    name: "Copernicus SentiWiki — Mission CRISTAL",
    topic: "Altimétrie radar de haute précision pour le suivi de la cryosphère, banquise et calottes continentales",
    url: "https://sentiwiki.copernicus.eu/web/cristal",
    organization: "Copernicus / ESA",
  },
  {
    id: "S6",
    name: "Copernicus SentiWiki — Mission LSTM",
    topic: "Mesure haute résolution de la température de surface des terres (LST) et de l'évapotranspiration",
    url: "https://sentiwiki.copernicus.eu/web/lstm",
    organization: "Copernicus / ESA",
  },
  {
    id: "S7",
    name: "Copernicus SentiWiki — Mission ROSE-L",
    topic: "Radar SAR en bande L pour l'observation de la biomasse forestière, de l'humidité des sols et des glaces",
    url: "https://sentiwiki.copernicus.eu/web/rose-l",
    organization: "Copernicus / ESA",
  },
  {
    id: "S8",
    name: "ESA — Mission FORUM",
    topic: "Earth Explorer 9 : spectroscopie infrarouge lointain pour mesurer le bilan radiatif sortant de la Terre",
    url: "https://www.esa.int/Applications/Observing_the_Earth/FutureEO/Earth_Explorers/FORUM",
    organization: "Agence Spatiale Européenne (ESA)",
  },
  {
    id: "S9",
    name: "ESA — Mission Harmony",
    topic: "Earth Explorer 10 : constellation radar et infrarouge en tandem avec Sentinel-1 pour la dynamique glaces/océans",
    url: "https://www.esa.int/Applications/Observing_the_Earth/FutureEO/Earth_Explorers/Harmony",
    organization: "Agence Spatiale Européenne (ESA)",
  },
  {
    id: "S10",
    name: "ESA — Mission WIVERN",
    topic: "Earth Explorer 11 : radar Doppler conique pour profiler les vents dans les nuages et les précipitations",
    url: "https://www.esa.int/Applications/Observing_the_Earth/FutureEO/Earth_Explorers/WIVERN",
    organization: "Agence Spatiale Européenne (ESA)",
  },
  {
    id: "S11",
    name: "NASA — Mission GRACE-C",
    topic: "GRACE Continuity : mesure gravimétrique de la masse des glaces polaires et des réserves d'eau souterraine",
    url: "https://science.nasa.gov/mission/grace-c/",
    organization: "NASA / DLR",
  },
  {
    id: "S12",
    name: "NASA — Landsat Next (Landsat 10)",
    topic: "Nouvelle génération d'imagerie terrestre multispectrale 26 bandes pour les terres, eaux et forêts",
    url: "https://landsat.gsfc.nasa.gov/satellites/landsat-next/",
    organization: "NASA / USGS",
  },
  {
    id: "S13",
    name: "NOAA — Calendrier de la constellation GeoXO",
    topic: "Satellites géostationnaires météo, panaches de fumée, sécheresses et surveillance environnementale 2032+",
    url: "https://www.nesdis.noaa.gov/geoxo",
    organization: "NOAA / NESDIS",
  },
  {
    id: "S14",
    name: "Copernicus Data Space Ecosystem — Données Sentinel",
    topic: "Portail unifié d'accès aux flux ouverts Sentinel-1, Sentinel-2, Sentinel-3 et Sentinel-5P TROPOMI",
    url: "https://dataspace.copernicus.eu/",
    organization: "Union Européenne / ESA",
  },
  {
    id: "S15",
    name: "USGS EarthExplorer — Accès aux archives Landsat",
    topic: "Catalogue historique complet des acquisitions Landsat MSS, TM, ETM+ et OLI depuis 1972",
    url: "https://earthexplorer.usgs.gov/",
    organization: "U.S. Geological Survey (USGS)",
  },
  {
    id: "S16",
    name: "NASA Earthdata — Mission OCO-2",
    topic: "Données de la colonne d'air sec XCO₂ issues de l'Orbiting Carbon Observatory-2",
    url: "https://disc.gsfc.nasa.gov/datasets?keywords=OCO-2",
    organization: "NASA GES DISC",
  },
  {
    id: "S17",
    name: "NASA / JPL — Données GRACE et GRACE-FO",
    topic: "Anomalies mensuelles de gravité converties en équivalent hauteur d'eau et masse des calottes",
    url: "https://grace.jpl.nasa.gov/data/get-data/",
    organization: "NASA Jet Propulsion Laboratory / GFZ",
  },
  {
    id: "S18",
    name: "NASA Earthdata — Mission SMAP",
    topic: "Mesures mondiales de l'humidité volumétrique superficielle des sols par radiométrie micro-ondes",
    url: "https://nsidc.org/data/smap",
    organization: "NASA / NSIDC",
  },
  {
    id: "S19",
    name: "NASA FIRMS — Feux Actifs & Anomalies Thermiques",
    topic: "Système de détection des incendies et points chauds planétaires par capteurs MODIS et VIIRS",
    url: "https://firms.modaps.eosdis.nasa.gov/",
    organization: "NASA LANCE / EOSDIS",
  },
];

export const GAIA2_KEY_REFERENCES = [
  {
    id: "REF-01",
    author: "FAO–ITPS",
    year: "2015",
    title: "Status of the World’s Soil Resources",
    organization: "FAO & Intergovernmental Technical Panel on Soils",
    scope: "Diagnostic mondial sur l’érosion, la perte de matière organique et la salinisation des sols.",
  },
  {
    id: "REF-02",
    author: "Zeder, M. A.",
    year: "2008",
    title: "Domestication and early agriculture in the Mediterranean Basin",
    organization: "PNAS",
    scope: "Origines archéologiques et transformation séculaire des terres depuis 12 000 ans.",
  },
  {
    id: "REF-03",
    author: "Montgomery, D. R.",
    year: "2007",
    title: "Soil erosion and agricultural sustainability",
    organization: "PNAS",
    scope: "Comparaison des taux d'érosion des sols agricoles versus taux de pédogenèse naturelle.",
  },
  {
    id: "REF-04",
    author: "GIEC (IPCC)",
    year: "2019",
    title: "Special Report on Climate Change and Land (SRCCL) - Chapitre 4 : Land Degradation",
    organization: "Groupe d'experts intergouvernemental sur l'évolution du climat",
    scope: "Mécanismes d’amplification entre réchauffement climatique, désertification et perte de fertilité.",
  },
  {
    id: "REF-05",
    author: "USGS",
    year: "2023",
    title: "Sediment and Suspended Sediment ; Sediment-Associated Contaminants",
    organization: "United States Geological Survey",
    scope: "Étude des flux sédimentaires et fixation de micropolluants sur les particules fines.",
  },
  {
    id: "REF-06",
    author: "FAO–PNUE",
    year: "2021",
    title: "Global Assessment of Soil Pollution",
    organization: "FAO / PNUE",
    scope: "Cartographie et toxicité des rejets industriels, métaux lourds et pesticides dans les sols.",
  },
  {
    id: "REF-07",
    author: "FAO",
    year: "2017",
    title: "Voluntary Guidelines for Sustainable Soil Management",
    organization: "Organisation des Nations Unies pour l’alimentation et l’agriculture",
    scope: "Directives techniques pour préserver la matière organique et prévenir le tassement.",
  },
  {
    id: "REF-08",
    author: "PNUE",
    year: "2025",
    title: "Emissions Gap Report 2025",
    organization: "Programme des Nations Unies pour l'Environnement",
    scope: "Évaluation de l'écart d'émissions et trajectoire de réchauffement d’environ 2,8 °C sur le siècle.",
  },
  {
    id: "REF-09",
    author: "PNUE",
    year: "2024",
    title: "Environmental impact of the conflict in Gaza",
    organization: "PNUE",
    scope: "Évaluation préliminaire des impacts environnementaux directs des conflits armés modernes.",
  },
  {
    id: "REF-10",
    author: "GLAMOS",
    year: "2025",
    title: "Annual mass balance of Swiss glaciers 2024/2025",
    organization: "Cryospheric Commission (SCAW / ETH Zurich)",
    scope: "Mesure de la fonte glaciaire helvétique : -24 % de volume total entre 2015 et 2025.",
  },
  {
    id: "REF-11",
    author: "NASA GRACE & GRACE-FO",
    year: "2024",
    title: "Ice Sheets Mass Balance Observations",
    organization: "NASA / JPL",
    scope: "Gravimétrie spatiale mesurant la perte de masse des calottes du Groenland et de l'Antarctique.",
  },
  {
    id: "REF-12",
    author: "Kim, Y. H. et al.",
    year: "2023",
    title: "Observationally-constrained projections of an ice-free Arctic even under a low emission scenario",
    organization: "Nature Communications",
    scope: "Modélisation prospective de la première fin d'été arctique sans banquise (2030-2050).",
  },
  {
    id: "REF-13",
    author: "OMM",
    year: "2025",
    title: "State of the Global Climate 2024",
    organization: "Organisation Météorologique Mondiale",
    scope: "Mesure du rythme moyen de hausse du niveau marin mondial (4,7 mm/an sur 2015-2024).",
  },
  {
    id: "REF-14",
    author: "UNESCO–ONU-Eau",
    year: "2022",
    title: "Groundwater: Making the Invisible Visible",
    organization: "World Water Assessment Programme",
    scope: "État critique des réserves souterraines mondiales, surexploitation et contamination.",
  },
  {
    id: "REF-15",
    author: "OMS & ECDC",
    year: "2024",
    title: "Climate change and health ; Mosquito-borne disease surveillance",
    organization: "OMS / ECDC",
    scope: "Surveillance de la prolifération des vecteurs Aedes (dengue, chikungunya) et Culex (West Nile) en Europe.",
  },
  {
    id: "REF-16",
    author: "IPBES",
    year: "2023",
    title: "Invasive Alien Species Assessment",
    organization: "IPBES",
    scope: "Recensement de 37 000 espèces exotiques établies dans le monde, dont >3 500 invasives.",
  },
  {
    id: "REF-17",
    author: "UICN Red List",
    year: "2025",
    title: "The IUCN Red List of Threatened Species & Partner Specialist Groups",
    organization: "UICN, BirdLife, Cetacean SG, International Rhino Foundation",
    scope: "Catégories de menace d'extinction (Critically Endangered : Vaquita, Rhino de Java, Orang-outan).",
  },
  {
    id: "REF-18",
    author: "NOAA GML",
    year: "2026 (fichiers du 5 sept)",
    title: "Global Marine Surface Monthly & Annual Means (CO₂, CH₄, N₂O, SF₆)",
    organization: "NOAA Global Monitoring Laboratory",
    scope: "Mesures absolues in situ 2025 et base du prolongement arithmétique 2026-2035 (DOI 10.15138/9N0H-ZH07 & P8XG-AA10).",
  },
  {
    id: "REF-19",
    author: "UCAR",
    year: "2023",
    title: "Ozone in the Troposphere ; Aerosols in the Earth System",
    organization: "University Corporation for Atmospheric Research",
    scope: "Différenciation physico-chimique entre ozone troposphérique réchauffant et stratosphérique protecteur.",
  },
  {
    id: "REF-20",
    author: "GIEC AR6",
    year: "2021",
    title: "Working Group I - Chapitre 6 : Short-lived Climate Forcers",
    organization: "GIEC / WMO / UNEP",
    scope: "Forçage radiatif du méthane, de l'ozone et rôle des aérosols soufrés (SO₂).",
  },
];
