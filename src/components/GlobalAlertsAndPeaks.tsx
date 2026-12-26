import React, { useState } from "react";
import {
  Flame,
  Droplets,
  Radio,
  MapPin,
  ShieldAlert,
  Zap,
  Check,
  Search,
  Activity,
  Compass,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Sun,
  ShieldCheck,
  Wind,
  Layers,
  Thermometer,
  Waves,
  RefreshCw,
  Eye,
  Info,
  Send,
} from "lucide-react";
import { GlobalPeakCategory, GlobalPeakMetric } from "../types";
import { telemetryAudio } from "../utils/audio";

interface GlobalAlertsAndPeaksProps {
  peaks: GlobalPeakMetric[];
  onAddDirectiveToTasks: (directive: {
    title: string;
    sector: string;
    priority: "Critique" | "Élevé" | "Modéré";
    targetImpactGtCO2: number;
    description: string;
    subtasks?: string[];
  }) => void;
  onOpenChatWithPrompt: (prompt: string) => void;
  onOpenTransmissionModal?: () => void;
}

export const GlobalAlertsAndPeaks: React.FC<GlobalAlertsAndPeaksProps> = ({
  peaks,
  onAddDirectiveToTasks,
  onOpenChatWithPrompt,
  onOpenTransmissionModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<"all" | GlobalPeakCategory>("all");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeView, setActiveView] = useState<"cards" | "radar" | "synthesis">("cards");
  const [selectedPeakId, setSelectedPeakId] = useState<string | null>(peaks[0]?.id || null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const categoryConfigs: {
    id: GlobalPeakCategory;
    label: string;
    icon: any;
    color: string;
    badgeBg: string;
    borderColor: string;
    highlight: string;
  }[] = [
    {
      id: "pollution",
      label: "Pics de Pollution",
      icon: Wind,
      color: "text-purple-400",
      badgeBg: "bg-purple-500/20 text-purple-300 border-purple-500/40",
      borderColor: "border-purple-500/40",
      highlight: "Air, PM2.5, Smog & Microplastiques",
    },
    {
      id: "heat",
      label: "Pics de Chaleur",
      icon: Flame,
      color: "text-orange-400",
      badgeBg: "bg-orange-500/20 text-orange-300 border-orange-500/40",
      borderColor: "border-orange-500/40",
      highlight: "Dômes thermiques & Wet-Bulb > 35°C",
    },
    {
      id: "permafrost",
      label: "Fonte du Permafrost",
      icon: Thermometer,
      color: "text-cyan-400",
      badgeBg: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
      borderColor: "border-cyan-500/40",
      highlight: "Dégel du Yedoma, Batagaika & Méthane",
    },
    {
      id: "ocean",
      label: "Réchauffement des Océans",
      icon: Waves,
      color: "text-blue-400",
      badgeBg: "bg-blue-500/20 text-blue-300 border-blue-500/40",
      borderColor: "border-blue-500/40",
      highlight: "+335 Zettajoules, SST record & Zones Mortes",
    },
    {
      id: "ozone",
      label: "Santé Couche d'Ozone",
      icon: ShieldCheck,
      color: "text-emerald-400",
      badgeBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      borderColor: "border-emerald-500/40",
      highlight: "Unités Dobson, Protocole de Montréal & SAO",
    },
  ];

  // Filtering
  const filteredPeaks = peaks.filter((peak) => {
    const matchesCategory = activeCategory === "all" || peak.category === activeCategory;
    const matchesSeverity = selectedSeverity === "all" || peak.status === selectedSeverity;
    const matchesSearch =
      peak.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peak.hotspotLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peak.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peak.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peak.currentValue.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSeverity && matchesSearch;
  });

  const selectedPeak = peaks.find((p) => p.id === selectedPeakId) || filteredPeaks[0] || peaks[0];

  // Convert lat/lng coordinates to SVG map percentage
  const convertCoordsToSvg = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: Math.max(3, Math.min(97, x)), y: Math.max(8, Math.min(92, y)) };
  };

  const handleDeployDirective = (peak: GlobalPeakMetric) => {
    telemetryAudio.playAlert();
    setRecentlyAddedId(peak.id);
    setTimeout(() => setRecentlyAddedId(null), 3000);

    const sectorMap: Record<GlobalPeakCategory, any> = {
      pollution: "Infrastructures & Résilience",
      heat: "Infrastructures & Résilience",
      permafrost: "Bio-Restauration",
      ocean: "Bio-Restauration",
      ozone: "Législation & Traités",
    };

    onAddDirectiveToTasks({
      title: `${peak.prescribedDirective.code} : ${peak.prescribedDirective.action}`,
      sector: sectorMap[peak.category] || "Énergie & Décarbonation",
      priority: peak.status === "emergency" ? "Critique" : "Élevé",
      targetImpactGtCO2: peak.category === "pollution" ? 4.8 : peak.category === "heat" ? 5.6 : 3.4,
      description: `Directive d'urgence activée suite au pic planétaire sur [${peak.hotspotLocation}]. Objectif : ${peak.prescribedDirective.impactTarget}. Mécanisme : ${peak.biophysicalMechanism}.`,
      subtasks: [
        "Notification formelle aux autorités territoriales et agences spatiales",
        `Déploiement des contre-mesures techniques d'urgence : ${peak.prescribedDirective.action.slice(0, 70)}...`,
        "Audit satellitaire à J+30 pour valider la réduction du pic",
      ],
    });
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Top Banner Overview (Immersive UI Style) */}
      <div className="bg-[#080B12] border border-white/10 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded bg-red-500/20 text-red-400 border border-red-500/40">
                <Radio className="w-4 h-4 animate-pulse" />
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-widest uppercase">
                Observatoire des Pics Mondiaux & Alertes Planétaires
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Monitoring mondial des 5 vecteurs de crise extrême : <strong>Pics de pollution</strong>, <strong>Dômes de chaleur</strong>, <strong>Fonte du permafrost</strong>, <strong>Surchauffe des océans</strong> et <strong>Santé de la couche d&apos;Ozone</strong>.
            </p>
          </div>

          {/* Sub-Navigation Switcher & Instant Dispatch */}
          <div className="flex flex-wrap items-center gap-2">
            {onOpenTransmissionModal && (
              <button
                id="btn-peaks-transmit"
                onClick={() => {
                  telemetryAudio.playBeep(900, "sine", 0.08);
                  onOpenTransmissionModal();
                }}
                className="px-3 py-1.5 uppercase tracking-wider text-[10px] bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold font-mono transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.3)] rounded"
                title="Transmettre ces 5 pics aux instances concernées (ONU, GIEC, UE, OMS...)"
              >
                <Send className="w-3 h-3 text-slate-950" />
                <span>Transmettre aux Instances</span>
              </button>
            )}

            <div className="flex flex-wrap items-center gap-2 bg-[#05070A] p-1 border border-white/10 text-xs">
              <button
                onClick={() => {
                  setActiveView("cards");
                  telemetryAudio.playBeep(660, "sine", 0.03);
                }}
                className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                  activeView === "cards"
                    ? "bg-red-500/20 text-red-300 border border-red-500/40 font-bold"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Activity className="w-3 h-3 text-red-400" />
                <span>Fiches & Télémétrie ({filteredPeaks.length})</span>
              </button>

              <button
                onClick={() => {
                  setActiveView("radar");
                  telemetryAudio.playBeep(660, "sine", 0.03);
                }}
                className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                  activeView === "radar"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span>Radar Cartographique</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5 Core Pillars HUD Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2">
          {categoryConfigs.map((cfg) => {
            const Icon = cfg.icon;
            const categoryPeaks = peaks.filter((p) => p.category === cfg.id);
            const emergencyCount = categoryPeaks.filter((p) => p.status === "emergency").length;
            const isCurrent = activeCategory === cfg.id;

            return (
              <button
                key={cfg.id}
                onClick={() => {
                  setActiveCategory(activeCategory === cfg.id ? "all" : cfg.id);
                  telemetryAudio.playBeep(880, "sine", 0.02);
                }}
                className={`p-3 text-left transition-all border rounded flex flex-col justify-between gap-2 relative overflow-hidden ${
                  isCurrent
                    ? `${cfg.badgeBg} ring-1 ring-white/30 shadow-lg`
                    : "bg-[#05070A] border-white/10 hover:border-white/20 text-slate-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`p-1 rounded bg-white/5 ${cfg.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  {emergencyCount > 0 ? (
                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse">
                      {emergencyCount} URGENCE
                    </span>
                  ) : (
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400">
                      {categoryPeaks.length} SITES
                    </span>
                  )}
                </div>

                <div>
                  <div className={`text-[11px] font-bold ${isCurrent ? "text-white" : "text-slate-200"}`}>
                    {cfg.label}
                  </div>
                  <div className="text-[9px] text-slate-400 font-sans line-clamp-1 mt-0.5">
                    {cfg.highlight}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#080B12] p-3 border border-white/10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher par lieu, polluant (PM2.5, Ozone, Méthane, SST, Dobson, Batagaika...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#05070A] border border-white/10 rounded pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
          />
        </div>

        <div className="flex items-center gap-1.5 text-[10px] overflow-x-auto pb-1 sm:pb-0">
          <span className="text-slate-500 uppercase mr-1">Statut :</span>
          {[
            { id: "all", label: `Tous (${peaks.length})` },
            { id: "emergency", label: "Urgence Absolue" },
            { id: "critical", label: "Critique" },
            { id: "recovering", label: "En Guérison (Ozone)" },
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => {
                setSelectedSeverity(st.id);
                telemetryAudio.playBeep(700, "sine", 0.02);
              }}
              className={`px-2.5 py-1 rounded uppercase tracking-wider whitespace-nowrap transition-colors ${
                selectedSeverity === st.id
                  ? "bg-white/10 text-white font-bold border border-white/20"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. CARDS & TELEMETRY VIEW */}
      {activeView === "cards" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredPeaks.map((peak) => {
              const cfg = categoryConfigs.find((c) => c.id === peak.category) || categoryConfigs[0];
              const Icon = cfg.icon;
              const isEmergency = peak.status === "emergency";
              const isRecovering = peak.status === "recovering";
              const isRecentlyAdded = recentlyAddedId === peak.id;

              return (
                <div
                  key={peak.id}
                  className={`p-5 bg-[#080B12] rounded border transition-all flex flex-col justify-between gap-4 ${
                    isEmergency
                      ? "border-red-500/40 border-l-4 border-l-red-500 shadow-[0_0_20px_rgba(239,68,68,0.06)]"
                      : isRecovering
                      ? "border-emerald-500/40 border-l-4 border-l-emerald-500"
                      : "border-white/10 hover:border-cyan-500/40 border-l-4 border-l-amber-500"
                  }`}
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className={`p-1 rounded bg-white/5 ${cfg.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                          {peak.categoryName}
                        </span>
                      </div>
                      <span
                        className={`text-[8px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wider ${
                          isEmergency
                            ? "bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse"
                            : isRecovering
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        }`}
                      >
                        {isEmergency
                          ? "URGENCE ABSOLUE"
                          : isRecovering
                          ? "EN GUÉRISON"
                          : "SEUIL CRITIQUE"}
                      </span>
                    </div>

                    {/* Title & Hotspot Location */}
                    <div>
                      <h3 className="text-xs font-bold text-white font-sans">{peak.title}</h3>
                      <div className="text-[10px] text-cyan-300 font-mono flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="truncate">{peak.hotspotLocation}</span>
                      </div>
                    </div>

                    {/* Value vs Record Gauge Box */}
                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded space-y-1.5">
                      <div className="flex items-baseline justify-between text-[11px] font-mono">
                        <span className="text-slate-400 text-[10px]">MESURE ACTUELLE :</span>
                        <span className={`font-bold ${isEmergency ? "text-red-400" : isRecovering ? "text-emerald-300" : "text-amber-300"}`}>
                          {peak.currentValue}
                        </span>
                      </div>
                      <div className="text-[9px] text-slate-500 font-sans line-clamp-1">
                        <strong>Record/Historique :</strong> {peak.peakRecord}
                      </div>
                      <div className="text-[9px] text-cyan-400/90 font-mono border-t border-white/5 pt-1">
                        <strong>Norme/Seuil :</strong> {peak.standardNormOrLimit}
                      </div>
                    </div>

                    {/* Narrative & Biophysics */}
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {peak.impactNarrative}
                    </p>

                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded text-[10px] text-slate-400 font-sans space-y-1">
                      <div className="font-bold text-cyan-400 font-mono uppercase flex items-center gap-1">
                        <Activity className="w-3 h-3 text-cyan-400" />
                        <span>Mécanisme Biophysique :</span>
                      </div>
                      <p className="text-slate-300">{peak.biophysicalMechanism}</p>
                    </div>

                    <div className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
                      <Radio className="w-3 h-3 text-cyan-400" />
                      <span className="truncate">Capteur : {peak.satelliteOrSensorOrigin}</span>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <div className="text-[10px] text-slate-400 font-sans">
                      <strong className="text-cyan-400 font-mono">{peak.prescribedDirective.code} :</strong>{" "}
                      {peak.prescribedDirective.action}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDeployDirective(peak)}
                        disabled={isRecentlyAdded}
                        className={`flex-1 py-2 px-3 text-[10px] uppercase font-bold tracking-wider rounded transition-all flex items-center justify-center gap-1.5 ${
                          isRecentlyAdded
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40"
                        }`}
                      >
                        {isRecentlyAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Directive Déployée</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-3.5 h-3.5" />
                            <span>Déployer Directive</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          onOpenChatWithPrompt(
                            `Alerte sur le pic planétaire "${peak.title}" à "${peak.hotspotLocation}". ` +
                              `Mesure : ${peak.currentValue}. Norme : ${peak.standardNormOrLimit}. ` +
                              `Comment exécuter la directive "${peak.prescribedDirective.code}" pour bloquer ce point de bascule ?`
                          );
                        }}
                        className="py-2 px-3 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[10px] uppercase tracking-wider border border-white/10 rounded transition-colors"
                        title="Interroger l'agent Gemini"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. PLANETARY RADAR MAP VIEW */}
      {activeView === "radar" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* World Map SVG Radar Stage */}
          <div className="lg:col-span-8 bg-[#080B12] border border-white/10 p-4 space-y-3 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-red-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span>RADAR MONDIAL DES PICS DE POLLUTION, CHALEUR, PERMAFROST, OCÉANS & OZONE</span>
              </div>
              <span>15 SITES CONNECTÉS</span>
            </div>

            {/* World Map SVG Container */}
            <div className="relative w-full aspect-[16/9] bg-[#05070A] border border-white/10 rounded overflow-hidden flex items-center justify-center my-2">
              <svg className="w-full h-full opacity-35" viewBox="0 0 1000 500" preserveAspectRatio="none">
                <defs>
                  <pattern id="radar-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(34, 211, 238, 0.15)" strokeWidth="0.8" />
                  </pattern>
                </defs>
                <rect width="1000" height="500" fill="url(#radar-grid)" />

                {/* Equator & Tropics Lines */}
                <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(34, 211, 238, 0.3)" strokeDasharray="4 4" />
                <line x1="0" y1="185" x2="1000" y2="185" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="2 4" />
                <line x1="0" y1="315" x2="1000" y2="315" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="2 4" />

                {/* Simplified continents */}
                <path d="M 120 70 Q 180 80 220 120 Q 250 150 240 220 L 190 230 L 150 180 L 100 130 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 330 40 L 410 40 L 390 100 L 330 90 Z" fill="rgba(34,211,238,0.1)" stroke="rgba(34,211,238,0.3)" />
                <path d="M 270 240 Q 360 260 380 340 L 320 450 L 280 380 L 260 280 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 460 100 L 540 100 L 530 180 L 460 170 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 460 190 L 580 190 L 590 320 L 520 420 L 450 300 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 540 70 L 850 70 L 880 180 L 780 280 L 620 250 L 550 160 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 780 320 L 890 320 L 870 410 L 770 390 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
                <path d="M 300 460 L 700 460 L 650 490 L 350 490 Z" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" />
              </svg>

              {/* Peak Pins */}
              {peaks.map((peak) => {
                const pos = convertCoordsToSvg(peak.coordinates.lat, peak.coordinates.lng);
                const isSelected = selectedPeak?.id === peak.id;
                const isEmergency = peak.status === "emergency";
                const isRecovering = peak.status === "recovering";

                const pinBg =
                  peak.category === "pollution"
                    ? "bg-purple-600 border-purple-300"
                    : peak.category === "heat"
                    ? "bg-orange-600 border-orange-300"
                    : peak.category === "permafrost"
                    ? "bg-cyan-600 border-cyan-300"
                    : peak.category === "ocean"
                    ? "bg-blue-600 border-blue-300"
                    : "bg-emerald-600 border-emerald-300";

                return (
                  <button
                    key={peak.id}
                    onClick={() => {
                      setSelectedPeakId(peak.id);
                      telemetryAudio.playBeep(peak.status === "emergency" ? 950 : 720, "sine", 0.04);
                    }}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 focus:outline-none"
                  >
                    <span
                      className={`absolute -inset-2 rounded-full animate-ping opacity-60 ${
                        isEmergency ? "bg-red-500" : isRecovering ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                      style={{ animationDuration: isEmergency ? "1.8s" : "3.5s" }}
                    ></span>

                    <span
                      className={`relative flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full border text-[8px] sm:text-[9px] font-bold transition-transform shadow-lg ${
                        isSelected ? "scale-125 ring-2 ring-white z-30" : "group-hover:scale-110"
                      } ${pinBg} text-white`}
                    >
                      {peak.id.slice(-2)}
                    </span>

                    {/* Tooltip */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#080B12] text-white border border-white/20 px-2 py-1 rounded text-[9px] whitespace-nowrap z-40 shadow-xl font-mono pointer-events-none">
                      <strong className="text-cyan-400 block">{peak.title}</strong>
                      <span>{peak.hotspotLocation}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Radar Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-400 border-t border-white/10 pt-2 font-mono">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                  <span>Pollution</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
                  <span>Chaleur</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-600"></span>
                  <span>Permafrost</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <span>Océans</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                  <span>Ozone</span>
                </div>
              </div>
              <div>CLIQUEZ SUR UN POINT POUR INSPECTER</div>
            </div>
          </div>

          {/* Selected Hotspot Detailed Drawer */}
          <div className="lg:col-span-4 bg-[#080B12] border border-cyan-500/30 p-5 flex flex-col justify-between gap-4 shadow-xl">
            {selectedPeak ? (
              <div className="space-y-4">
                <div className="border-b border-white/10 pb-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase font-mono">
                      {selectedPeak.categoryName}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">[{selectedPeak.id.toUpperCase()}]</span>
                  </div>
                  <h3 className="text-sm font-bold text-white font-sans mt-1">
                    {selectedPeak.title}
                  </h3>
                  <div className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                    <Compass className="w-3 h-3 text-cyan-400" />
                    <span>
                      {selectedPeak.hotspotLocation} ({selectedPeak.coordinates.lat}°N, {selectedPeak.coordinates.lng}°E)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-2.5 bg-[#05070A] border border-white/10 rounded">
                    <span className="text-slate-500 block text-[9px]">Mesure Observée :</span>
                    <span className="font-bold text-red-400 font-sans">{selectedPeak.currentValue}</span>
                  </div>
                  <div className="p-2.5 bg-[#05070A] border border-white/10 rounded">
                    <span className="text-slate-500 block text-[9px]">Seuil/Norme Fixé :</span>
                    <span className="font-bold text-amber-400 font-sans">{selectedPeak.standardNormOrLimit}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-sans">
                  <p className="text-slate-300 leading-relaxed bg-[#05070A] p-3 border border-white/10 rounded">
                    {selectedPeak.impactNarrative}
                  </p>

                  <div className="p-2.5 bg-[#05070A] border border-white/10 rounded text-[11px] space-y-1 text-slate-400">
                    <div className="font-bold text-cyan-400 font-mono text-[10px] uppercase">
                      Mécanisme Biophysique :
                    </div>
                    <p className="text-slate-300">{selectedPeak.biophysicalMechanism}</p>
                  </div>

                  <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1 pt-1">
                    <Radio className="w-3 h-3 text-cyan-400" />
                    <span className="truncate">Source : {selectedPeak.satelliteOrSensorOrigin}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="text-[10px] text-slate-400 font-sans">
                    <strong className="text-cyan-400 font-mono">{selectedPeak.prescribedDirective.code} :</strong>{" "}
                    {selectedPeak.prescribedDirective.action}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDeployDirective(selectedPeak)}
                      className="flex-1 py-2 px-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[10px] uppercase font-bold tracking-wider border border-cyan-400/40 rounded transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Activer Directive</span>
                    </button>

                    <button
                      onClick={() => {
                        onOpenChatWithPrompt(
                          `Analyse du pic planétaire "${selectedPeak.title}" (${selectedPeak.categoryName}) sur "${selectedPeak.hotspotLocation}". ` +
                            `Mesure : ${selectedPeak.currentValue}. Seuil : ${selectedPeak.standardNormOrLimit}. ` +
                            `Quelles sont les contre-mesures technologiques d'urgence pour stabiliser ce seuil ?`
                        );
                      }}
                      className="py-2 px-3 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-[10px] uppercase tracking-wider border border-white/10 rounded transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                Sélectionnez un point d&apos;alerte sur le radar pour afficher le diagnostic.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
