// Données de coordination climatique transfrontalière : Suisse & Pays Voisins (France, Allemagne, Italie, Autriche, Liechtenstein)
// Cadre : Convention Alpine, CIPEL (Léman), CIPR (Rhin), Traités de protection de la cryosphère et corridors écologiques

export interface SwissAlliedCountry {
  code: "CH" | "FR" | "DE" | "IT" | "AT" | "LI";
  name: string;
  flag: string;
  relationRole: string;
  sharedBordersKm: number;
  sharedBiomes: string[];
}

export interface TransboundaryDirective {
  id: string;
  code: string;
  title: string;
  leadCountry: string;
  partnerCountries: string[];
  transboundaryBasin: "Bassin du Rhône (Léman/Méditerranée)" | "Bassin du Rhin (Nord/Rotterdam)" | "Bassin du Tessin/Pô (Adriatique)" | "Bassin de l'Inn (Danube/Mer Noire)" | "Arc Alpin Global";
  sector: "Agro-Écologie & Eau" | "Énergie & Décarbonation" | "Bio-Restauration" | "Législation & Traités" | "Infrastructures & Résilience";
  priority: "Critique" | "Élevé" | "Modéré";
  targetImpactGtCO2: number;
  deadlineYear: number;
  legalBasis: string;
  description: string;
  actionSteps: string[];
  glamosReference?: string;
}

export interface SharedBasinStatus {
  id: string;
  name: string;
  originGlaciers: string;
  involvedNations: string[];
  currentStressLevel: "Critique" | "Vigilance Forte" | "Modéré";
  flowTrend: string;
  keyChallenge: string;
}

export const SWISS_ALLIED_NATIONS: SwissAlliedCountry[] = [
  {
    code: "CH",
    name: "Suisse (Confédération Helvétique)",
    flag: "🇨🇭",
    relationRole: "Château d'eau de l'Europe & pôle métrologique cryosphérique (GLAMOS)",
    sharedBordersKm: 1935,
    sharedBiomes: ["Glaciers alpins", "Hautes vallées", "Pergélisol d'altitude", "Lacs périalpins"],
  },
  {
    code: "FR",
    name: "France",
    flag: "🇫🇷",
    relationRole: "Bassin rhodanien, Léman (CIPEL), massif du Jura et corridors écologiques alpins",
    sharedBordersKm: 572,
    sharedBiomes: ["Rhône aval", "Grand Léman", "Massif du Jura", "Vallée de Chamonix/Mont-Blanc"],
  },
  {
    code: "DE",
    name: "Allemagne",
    flag: "🇩🇪",
    relationRole: "Bassin rhénan supérieur (CIPR), navigation fluviale et interconnexion énergétique",
    sharedBordersKm: 345,
    sharedBiomes: ["Haut-Rhin", "Lac de Constance (Bodensee)", "Forêt-Noire / Jura"],
  },
  {
    code: "IT",
    name: "Italie",
    flag: "🇮🇹",
    relationRole: "Versant sud des Alpes, bassin du Pô, lacs Majeur et de Lugano, stress hydrique agricole",
    sharedBordersKm: 734,
    sharedBiomes: ["Tessin / Valais / Lombardie", "Lacs insubriens", "Glaciers du Mont Rose / Cervin"],
  },
  {
    code: "AT",
    name: "Autriche",
    flag: "🇦🇹",
    relationRole: "Alpes orientales, bassin de l'Inn/Danube, gestion des risques gravitaires et avalanches",
    sharedBordersKm: 165,
    sharedBiomes: ["Engadine / Tyrol", "Massif de Silvretta", "Bassin de l'Inn"],
  },
  {
    code: "LI",
    name: "Liechtenstein",
    flag: "🇱🇮",
    relationRole: "Vallée du Rhin alpin, trame verte continue et micro-corridors faune/flore",
    sharedBordersKm: 41,
    sharedBiomes: ["Rhin alpin", "Préalpes rhétiques"],
  },
];

export const INITIAL_TRANSBOUNDARY_DIRECTIVES: TransboundaryDirective[] = [
  {
    id: "dir-ch-trans-01",
    code: "DIR-CH-FR-01",
    title: "Sanctuarisation des Débits Réservés du Rhône & Sauvegarde du Léman",
    leadCountry: "Suisse",
    partnerCountries: ["Suisse", "France"],
    transboundaryBasin: "Bassin du Rhône (Léman/Méditerranée)",
    sector: "Agro-Écologie & Eau",
    priority: "Critique",
    targetImpactGtCO2: 3.8,
    deadlineYear: 2027,
    legalBasis: "Accord CIPEL & Traité transfrontalier du Rhône franco-suisse",
    description:
      "Garantie conjointe d'un débit minimal écologique en aval du barrage de Genève pour assurer le refroidissement, l'irrigation agricole et la biodiversité de la vallée du Rhône face à la fonte de 24 % des glaciers alpins.",
    actionSteps: [
      "Fixation de seuils de tirage minimaux automatiques asservis à la fonte estivale du glacier du Rhône",
      "Élimination totale des rejets de micropolluants et microplastiques dans le bassin lémanique",
      "Mise en place d'un centre de télémesure hydrologique partagé en temps réel entre l'OFEV et les préfectures françaises",
    ],
    glamosReference: "GLAMOS 2025 (-24% de volume glaciaire suisse 2015-2025)",
  },
  {
    id: "dir-ch-trans-02",
    code: "DIR-CH-DE-02",
    title: "Résilience du Corridor Rhénan & Énergie Décarbonée Tri-Nationale",
    leadCountry: "Suisse",
    partnerCountries: ["Suisse", "Allemagne", "France"],
    transboundaryBasin: "Bassin du Rhin (Nord/Rotterdam)",
    sector: "Énergie & Décarbonation",
    priority: "Critique",
    targetImpactGtCO2: 5.4,
    deadlineYear: 2028,
    legalBasis: "Commission Internationale pour la Protection du Rhin (CIPR) & Réseau ENTSO-E",
    description:
      "Adaptation des tirants d'eau navigables et sécurisation de la capacité hydroélectrique du Haut-Rhin. Déploiement d'un réseau électrique intelligent intégrant le stockage par pompage-turbinage des Alpes suisses.",
    actionSteps: [
      "Optimisation conjointe des barrages hydroélectriques de haute chute pour équilibrer les intermittences solaires/éoliennes allemandes",
      "Restauration des plaines alluviales rhénanes pour amortir les crues hivernales et soutenir les étiages d'automne",
      "Décarbonation intégrale du fret fluvial sur l'axe Bâle-Karlsruhe-Rotterdam",
    ],
    glamosReference: "Rapport Gaïa 2 - Horizon 2035 Eau & Nappes",
  },
  {
    id: "dir-ch-trans-03",
    code: "DIR-CH-IT-03",
    title: "Protocole d'Urgence Sécheresse & Répit Glaciaire Alpi-Insubrien",
    leadCountry: "Italie",
    partnerCountries: ["Suisse", "Italie"],
    transboundaryBasin: "Bassin du Tessin/Pô (Adriatique)",
    sector: "Agro-Écologie & Eau",
    priority: "Critique",
    targetImpactGtCO2: 4.1,
    deadlineYear: 2027,
    legalBasis: "Commission mixte italo-suisse pour les eaux transfrontalières & Convention Alpine",
    description:
      "Coordination d'urgence entre le Tessin/Grisons et la Lombardie/Piémont pour réguler les déversements des lacs Majeur et de Lugano afin d'éviter l'assèchement du delta du Pô et la remontée du biseau salin.",
    actionSteps: [
      "Modélisation conjointe des débits glaciaires du versant sud avec les données du satellite SWOT et des stations in situ",
      "Plan de sobriété contraignant pour les grandes exploitations rizicoles et céréalières de la plaine du Pô",
      "Sanctuarisation des cours d'eau périalpins contre les déversements de polluants industriels",
    ],
  },
  {
    id: "dir-ch-trans-04",
    code: "DIR-CH-AT-04",
    title: "Corridor de Surveillance du Pergélisol & Forêts de Protection Transalpines",
    leadCountry: "Autriche",
    partnerCountries: ["Suisse", "Autriche", "Liechtenstein"],
    transboundaryBasin: "Bassin de l'Inn (Danube/Mer Noire)",
    sector: "Bio-Restauration",
    priority: "Élevé",
    targetImpactGtCO2: 2.9,
    deadlineYear: 2028,
    legalBasis: "Protocole Forêts de Montagne de la Convention Alpine",
    description:
      "Gestion concertée du dégel du pergélisol rocheux dans les Alpes rhétiques et la Silvretta. Rajeunissement et diversification des forêts protectrices contre les chutes de blocs, glissements de terrain et avalanches.",
    actionSteps: [
      "Réseau unifié de capteurs de température profonde dans le pergélisol (PERMOS suisse et réseau autrichien)",
      "Interdiction stricte des coupes rases sur les versants à forte déclivité menaçant les infrastructures ferroviaires et routières",
      "Plantation d'essences résistantes au stress thermique (mélèzes, pins cembros, feuillus résilients)",
    ],
    glamosReference: "Observation GRACE / Sentinel-1 Interférométrie déformations",
  },
  {
    id: "dir-ch-trans-05",
    code: "DIR-CH-ALL-05",
    title: "Transfert Modal Ferroutage Massif : Corridor Écologique Alpin Zéro-Fossile",
    leadCountry: "Suisse",
    partnerCountries: ["Suisse", "France", "Allemagne", "Italie", "Autriche"],
    transboundaryBasin: "Arc Alpin Global",
    sector: "Infrastructures & Résilience",
    priority: "Critique",
    targetImpactGtCO2: 6.7,
    deadlineYear: 2029,
    legalBasis: "Traité de Zurich sur le transport transalpin & Protocole Transports Convention Alpine",
    description:
      "Basculement obligatoire du trafic de marchandises transalpin de la route vers le rail via les tunnels de base (Gothard, Ceneri, Lötschberg, Brenner, Fréjus) pour éliminer les émissions de suie et de NOx dans les vallées alpines.",
    actionSteps: [
      "Taxation écologique harmonisée sur le transit des camions diesel à travers l'ensemble des cols et tunnels alpins",
      "Subventions directes et priorités d'aiguillage pour les autoroutes ferroviaires Bâle-Chiasso et Lyon-Turin",
      "Électrification intégrale des voies de raccordement régionales et stations de recharge hydrogène/batterie pour le dernier kilomètre",
    ],
  },
];

export const SHARED_BASINS_STATUS: SharedBasinStatus[] = [
  {
    id: "basin-rhone",
    name: "Bassin du Rhône & Léman",
    originGlaciers: "Glacier du Rhône, glaciers valaisans",
    involvedNations: ["Suisse", "France"],
    currentStressLevel: "Vigilance Forte",
    flowTrend: "-18% de débit d'étiage estival projeté d'ici 2035 sans apport glaciaire",
    keyChallenge: "Maintien du niveau du Léman et refroidissement des réacteurs nucléaires / irrigation en France.",
  },
  {
    id: "basin-rhin",
    name: "Bassin du Rhin Supérieur",
    originGlaciers: "Glaciers des Grisons et des Alpes centrales",
    involvedNations: ["Suisse", "Allemagne", "France", "Liechtenstein"],
    currentStressLevel: "Vigilance Forte",
    flowTrend: "Crues hivernales précoces, assec partiel des bras secondaires en fin d'été",
    keyChallenge: "Navigabilité industrielle continue et préservation des nappes phréatiques rhénanes.",
  },
  {
    id: "basin-po",
    name: "Bassin du Tessin / Pô",
    originGlaciers: "Glaciers du massif du Gothard et du Simplon",
    involvedNations: ["Suisse", "Italie"],
    currentStressLevel: "Critique",
    flowTrend: "Baisse critique des débits d'été (-30%), avancée de l'eau salée dans l'Adriatique",
    keyChallenge: "Approvisionnement en eau potable de Milan et sécurisation agricole de la plaine lombarde.",
  },
  {
    id: "basin-inn",
    name: "Bassin de l'Inn (Danube)",
    originGlaciers: "Glaciers de l'Engadine et du massif de la Bernina",
    involvedNations: ["Suisse", "Autriche", "Allemagne"],
    currentStressLevel: "Modéré",
    flowTrend: "Saisonnalité modifiée, pic de fonte décalé de juillet à mai/juin",
    keyChallenge: "Risques de laves torrentielles et perte de stabilité des parois rocheuses dégelées.",
  },
];
