import React, { useState } from "react";
import {
  Globe2,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ShieldAlert,
  Flame,
  Droplets,
  Trees,
  Fish,
  Sparkles,
  Zap,
  BellRing,
  Info,
  MapPin,
  Compass,
  Radio,
  Eye,
  ArrowRight,
  ExternalLink,
  Users,
  Activity,
  Layers,
  Check,
} from "lucide-react";
import { PlanetaryBoundary, SecurityThresholdAlert } from "../types";
import { telemetryAudio } from "../utils/audio";

interface PlanetaryBoundariesProps {
  boundaries: PlanetaryBoundary[];
  alerts: SecurityThresholdAlert[];
  onAcknowledgeAlert: (alertId: string) => void;
  onOpenChatWithPrompt: (prompt: string) => void;
}

export const PlanetaryBoundaries: React.FC<PlanetaryBoundariesProps> = ({
  boundaries,
  alerts,
  onAcknowledgeAlert,
  onOpenChatWithPrompt,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"map" | "alerts_feed" | "matrix">("map");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(alerts[0]?.id || null);

  const breachedCount = boundaries.filter((b) => b.status === "breached").length;
  const warningCount = boundaries.filter((b) => b.status === "warning").length;
  const safeCount = boundaries.filter((b) => b.status === "safe").length;

  const regions = [
    { id: "all", label: "Toutes les Zones" },
    { id: "Arctique", label: "Arctique & Boréal" },
    { id: "Atlantique", label: "Océan Atlantique" },
    { id: "Amérique du Sud", label: "Amazonie & Am. Sud" },
    { id: "Asie", label: "Asie & Himalaya" },
    { id: "Afrique", label: "Afrique & Sahel" },
    { id: "Moyen-Orient", label: "Moyen-Orient & Golfe" },
    { id: "Océanie", label: "Océanie & Récifs" },
  ];

  const filteredAlerts = alerts.filter((alert) => {
    const matchesRegion =
      selectedRegion === "all" ||
      alert.region.toLowerCase().includes(selectedRegion.toLowerCase()) ||
      alert.geographicZone.toLowerCase().includes(selectedRegion.toLowerCase());
    const matchesSeverity = selectedSeverity === "all" || alert.severity === selectedSeverity;
    return matchesRegion && matchesSeverity;
  });

  const selectedAlert = alerts.find((a) => a.id === selectedAlertId) || filteredAlerts[0] || alerts[0];

  const getBoundaryIcon = (id: string) => {
    switch (id) {
      case "co2":
      case "temp_anomaly":
        return <Flame className="w-4 h-4 text-red-400" />;
      case "freshwater":
        return <Droplets className="w-4 h-4 text-cyan-400" />;
      case "land_system":
        return <Trees className="w-4 h-4 text-emerald-400" />;
      case "ocean_acidification":
        return <Fish className="w-4 h-4 text-teal-400" />;
      case "biosphere":
        return <ShieldAlert className="w-4 h-4 text-red-500" />;
      default:
        return <Globe2 className="w-4 h-4 text-amber-400" />;
    }
  };

  // Convert lat/lng coordinates to SVG map percentage
  const convertCoordsToSvg = (lat: number, lng: number) => {
    // Equirectangular projection mapping to 0 - 100%
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: Math.max(3, Math.min(97, x)), y: Math.max(8, Math.min(92, y)) };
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
                Télémétrie des Seuils Critiques & Zones de Bascule
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Cartographie en direct des 8 zones planétaires de rupture de seuils biophysiques, points de non-retour et monitoring satellitaire.
            </p>
          </div>

          {/* Sub-Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#05070A] p-1 border border-white/10 text-xs">
            <button
              onClick={() => {
                setActiveSubTab("map");
                telemetryAudio.playBeep(660, "sine", 0.03);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubTab === "map"
                  ? "bg-red-500/20 text-red-300 border border-red-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <MapPin className="w-3 h-3 text-red-400" />
              <span>Carte des Zones Critiques</span>
            </button>

            <button
              onClick={() => {
                setActiveSubTab("alerts_feed");
                telemetryAudio.playBeep(660, "sine", 0.03);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubTab === "alerts_feed"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <ShieldAlert className="w-3 h-3 text-cyan-400" />
              <span>Journal des Alertes ({alerts.length})</span>
            </button>

            <button
              onClick={() => {
                setActiveSubTab("matrix");
                telemetryAudio.playBeep(660, "sine", 0.03);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubTab === "matrix"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Globe2 className="w-3 h-3 text-amber-400" />
              <span>9 Limites Planétaires ({breachedCount}/9)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. MAP & GEOGRAPHIC HOTSPOTS RADAR VIEW */}
      {activeSubTab === "map" && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#080B12] p-3 border border-white/10">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-[10px]">
              <span className="text-slate-500 uppercase mr-1">Région :</span>
              {regions.map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => {
                    setSelectedRegion(reg.id);
                    telemetryAudio.playBeep(880, "sine", 0.02);
                  }}
                  className={`px-2.5 py-1 rounded whitespace-nowrap uppercase tracking-wider transition-colors ${
                    selectedRegion === reg.id
                      ? "bg-red-500/20 text-red-300 border border-red-500/40 font-bold"
                      : "bg-[#05070A] text-slate-400 hover:text-slate-200 border border-white/10"
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-slate-500 uppercase">Sévérité :</span>
              <button
                onClick={() => setSelectedSeverity("all")}
                className={`px-2 py-1 rounded uppercase ${
                  selectedSeverity === "all" ? "bg-white/10 text-white font-bold" : "text-slate-500 hover:text-white"
                }`}
              >
                Tous ({alerts.length})
              </button>
              <button
                onClick={() => setSelectedSeverity("emergency")}
                className={`px-2 py-1 rounded uppercase flex items-center gap-1 ${
                  selectedSeverity === "emergency"
                    ? "bg-red-500/20 text-red-300 border border-red-500/40 font-bold"
                    : "text-red-400/70 hover:text-red-300"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Urgence
              </button>
              <button
                onClick={() => setSelectedSeverity("critical")}
                className={`px-2 py-1 rounded uppercase flex items-center gap-1 ${
                  selectedSeverity === "critical"
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"
                    : "text-amber-400/70 hover:text-amber-300"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Critique
              </button>
            </div>
          </div>

          {/* Interactive World Map Canvas + Hotspot Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* World Map SVG Radar Stage */}
            <div className="lg:col-span-8 bg-[#080B12] border border-white/10 p-4 space-y-3 relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest border-b border-white/10 pb-2">
                <div className="flex items-center gap-2 text-red-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                  <span>RADAR PLANÉTAIRE DES POINTS DE BASCULE // GÉO-LOCALISATION</span>
                </div>
                <span>PROJECTION CYLINDRIQUE ÉQUIDISTANTE</span>
              </div>

              {/* World Map SVG Container */}
              <div className="relative w-full aspect-[16/9] bg-[#05070A] border border-white/10 rounded overflow-hidden flex items-center justify-center my-2">
                {/* SVG Earth Grid Background */}
                <svg className="w-full h-full opacity-35" viewBox="0 0 1000 500" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(34, 211, 238, 0.15)" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="1000" height="500" fill="url(#grid)" />

                  {/* Equator & Tropics Lines */}
                  <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(34, 211, 238, 0.3)" strokeDasharray="4 4" />
                  <line x1="0" y1="185" x2="1000" y2="185" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="2 4" />
                  <line x1="0" y1="315" x2="1000" y2="315" stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="2 4" />

                  {/* Stylized Continents Outlines */}
                  {/* North America */}
                  <path
                    d="M 120 70 Q 180 80 220 120 Q 250 150 240 220 L 190 230 L 150 180 L 100 130 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                  {/* Greenland */}
                  <path
                    d="M 330 40 L 410 40 L 390 100 L 330 90 Z"
                    fill="rgba(34,211,238,0.1)"
                    stroke="rgba(34,211,238,0.3)"
                  />
                  {/* South America */}
                  <path
                    d="M 270 240 Q 360 260 380 340 L 320 450 L 280 380 L 260 280 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                  {/* Europe */}
                  <path
                    d="M 460 100 L 540 100 L 530 180 L 460 170 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                  {/* Africa */}
                  <path
                    d="M 460 190 L 580 190 L 590 320 L 520 420 L 450 300 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                  {/* Asia & Siberia */}
                  <path
                    d="M 540 70 L 850 70 L 880 180 L 780 280 L 620 250 L 550 160 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                  {/* Australia & Oceania */}
                  <path
                    d="M 780 320 L 890 320 L 870 410 L 770 390 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.18)"
                  />
                </svg>

                {/* Hotspot Pulsing Markers */}
                {alerts.map((alert) => {
                  const pos = convertCoordsToSvg(alert.coordinates.lat, alert.coordinates.lng);
                  const isSelected = selectedAlert?.id === alert.id;
                  const isEmergency = alert.severity === "emergency";

                  return (
                    <button
                      key={alert.id}
                      onClick={() => {
                        setSelectedAlertId(alert.id);
                        telemetryAudio.playBeep(alert.severity === "emergency" ? 950 : 700, "sine", 0.05);
                      }}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 focus:outline-none"
                    >
                      {/* Radar ripple rings */}
                      <span
                        className={`absolute -inset-2.5 rounded-full animate-ping opacity-60 ${
                          isEmergency ? "bg-red-500" : "bg-amber-400"
                        }`}
                        style={{ animationDuration: isEmergency ? "1.8s" : "3s" }}
                      ></span>

                      {/* Core marker */}
                      <span
                        className={`relative flex items-center justify-center w-5 h-5 rounded-full border text-[9px] font-bold transition-transform shadow-lg ${
                          isSelected
                            ? "scale-125 ring-2 ring-white z-30"
                            : "group-hover:scale-110"
                        } ${
                          isEmergency
                            ? "bg-red-600 border-red-300 text-white shadow-red-500/50"
                            : "bg-amber-500 border-amber-200 text-slate-950 shadow-amber-500/50"
                        }`}
                      >
                        {alert.id.replace("alert-0", "")}
                      </span>

                      {/* Tooltip on hover */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#080B12] text-white border border-white/20 px-2 py-1 rounded text-[9px] whitespace-nowrap z-40 shadow-xl font-mono pointer-events-none">
                        <strong className="text-red-400 block">{alert.geographicZone}</strong>
                        <span>{alert.boundaryName}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Map Legend */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-400 border-t border-white/10 pt-2 font-mono">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 border border-red-300"></span>
                    <span>Urgence Absolue (Seuil de rupture actif)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-amber-200"></span>
                    <span>Critique (Point de bascule imminent)</span>
                  </div>
                </div>
                <div>{alerts.length} ZONES DE BASCULE PLANÉTAIRE CONNECTÉES</div>
              </div>
            </div>

            {/* Selected Hotspot Detailed Drawer (Cockpit Inspector) */}
            <div className="lg:col-span-4 bg-[#080B12] border border-red-500/30 p-5 flex flex-col justify-between gap-4 shadow-xl">
              {selectedAlert ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                            selectedAlert.severity === "emergency"
                              ? "bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse"
                              : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          }`}
                        >
                          {selectedAlert.severity === "emergency" ? "URGENCE ABSOLUE" : "ZONE CRITIQUE"}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">[{selectedAlert.id.toUpperCase()}]</span>
                      </div>
                      <h3 className="text-sm font-bold text-white font-sans mt-1">
                        {selectedAlert.geographicZone}
                      </h3>
                      <div className="text-[10px] text-cyan-400 font-mono flex items-center gap-1 mt-0.5">
                        <Compass className="w-3 h-3 text-cyan-400" />
                        <span>
                          {selectedAlert.region} ({selectedAlert.coordinates.lat}°N, {selectedAlert.coordinates.lng}°E)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Biophysical Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded">
                      <span className="text-slate-500 uppercase block text-[9px]">Seuil Critique Fixé :</span>
                      <span className="font-bold text-amber-400 font-sans">{selectedAlert.criticalThreshold}</span>
                    </div>
                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded">
                      <span className="text-slate-500 uppercase block text-[9px]">Observation Réelle :</span>
                      <span className="font-bold text-red-400 font-sans">{selectedAlert.currentObservedValue}</span>
                    </div>
                  </div>

                  {/* Summary & Impact */}
                  <div className="space-y-2 text-xs font-sans">
                    <p className="text-slate-300 leading-relaxed bg-[#05070A] p-3 border border-white/10 rounded">
                      {selectedAlert.message}
                    </p>

                    <div className="p-2.5 bg-red-950/20 border border-red-500/30 rounded text-red-300 text-[11px] space-y-1">
                      <div className="font-bold font-mono uppercase tracking-wider flex items-center gap-1 text-red-400">
                        <Users className="w-3 h-3 text-red-400" />
                        <span>Population & Écosystèmes Exposés :</span>
                      </div>
                      <p className="text-slate-300">{selectedAlert.populationAtRisk}</p>
                    </div>

                    <div className="p-2.5 bg-cyan-950/20 border border-cyan-500/30 rounded text-cyan-300 text-[11px] space-y-1">
                      <div className="font-bold font-mono uppercase tracking-wider flex items-center gap-1 text-cyan-400">
                        <Activity className="w-3 h-3 text-cyan-400" />
                        <span>Effet Domino / Point de Bascule :</span>
                      </div>
                      <p className="text-slate-300">{selectedAlert.tippingPointCascade}</p>
                    </div>

                    <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1 pt-1">
                      <Radio className="w-3 h-3 text-cyan-400" />
                      <span>Source : {selectedAlert.satelliteDataSource}</span>
                    </div>
                  </div>

                  {/* Action Prescrite */}
                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <div className="text-[10px] text-slate-400 font-mono">
                      <strong className="text-cyan-400 uppercase">Directive P.A.C.T.E. :</strong>{" "}
                      {selectedAlert.prescribedAction}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          onOpenChatWithPrompt(
                            `Alerte critique sur la zone "${selectedAlert.geographicZone}" (${selectedAlert.boundaryName}). ` +
                              `Seuil dépassé : ${selectedAlert.currentObservedValue}. ` +
                              `Comment déployer immédiatement la directive P.A.C.T.E. : "${selectedAlert.prescribedAction}" ?`
                          );
                        }}
                        className="flex-1 py-2 px-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[10px] uppercase font-bold tracking-wider border border-cyan-400/40 rounded transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Activer Directive</span>
                      </button>

                      <button
                        onClick={() => {
                          onAcknowledgeAlert(selectedAlert.id);
                          telemetryAudio.playBeep(500, "sine", 0.04);
                        }}
                        className="py-2 px-3 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-[10px] uppercase tracking-wider border border-white/10 rounded transition-colors"
                        title="Archiver l'alerte"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Sélectionnez un point d&apos;alerte sur la carte radar pour afficher le diagnostic biophysique.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. DETAILED ALERTS FEED VIEW */}
      {activeSubTab === "alerts_feed" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAlerts.map((alert) => {
              const isEmergency = alert.severity === "emergency";
              return (
                <div
                  key={alert.id}
                  className={`p-5 rounded border transition-all flex flex-col justify-between gap-4 ${
                    isEmergency
                      ? "bg-red-500/10 border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                      : "bg-[#080B12] border-amber-500/40"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isEmergency ? "bg-red-500 animate-ping" : "bg-amber-400"
                          }`}
                        ></span>
                        <span className="font-bold text-xs text-white font-sans">{alert.geographicZone}</span>
                      </div>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded font-mono uppercase tracking-wider ${
                          isEmergency
                            ? "bg-red-500/20 text-red-300 border border-red-500/40 font-bold"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        }`}
                      >
                        {isEmergency ? "URGENCE ABSOLUE" : "CRITIQUE"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span className="text-cyan-400">{alert.boundaryName}</span>
                      <span>[{alert.region}]</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      <div className="p-2 bg-[#05070A] border border-white/10 rounded">
                        <span className="text-slate-500 block text-[9px]">Seuil Toléré :</span>
                        <span className="text-amber-400 font-sans">{alert.criticalThreshold}</span>
                      </div>
                      <div className="p-2 bg-[#05070A] border border-white/10 rounded">
                        <span className="text-slate-500 block text-[9px]">Mesure Observée :</span>
                        <span className="text-red-400 font-sans font-bold">{alert.currentObservedValue}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-sans leading-relaxed">{alert.message}</p>

                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded text-[11px] font-sans space-y-1">
                      <div className="font-bold text-red-400 font-mono text-[10px] uppercase flex items-center gap-1">
                        <Users className="w-3 h-3 text-red-400" />
                        <span>Population en Danger :</span>
                      </div>
                      <p className="text-slate-300">{alert.populationAtRisk}</p>
                    </div>

                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded text-[11px] font-sans space-y-1">
                      <div className="font-bold text-cyan-400 font-mono text-[10px] uppercase flex items-center gap-1">
                        <Activity className="w-3 h-3 text-cyan-400" />
                        <span>Effet Cascade :</span>
                      </div>
                      <p className="text-slate-300">{alert.tippingPointCascade}</p>
                    </div>

                    <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Radio className="w-3 h-3 text-cyan-400" />
                      <span>Télédétection : {alert.satelliteDataSource}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <div className="text-[10px] text-slate-400 font-mono">
                      <strong className="text-cyan-400">Directive :</strong> {alert.prescribedAction}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          onOpenChatWithPrompt(
                            `Déploiement d'urgence sur la zone "${alert.geographicZone}" (${alert.boundaryName}). ` +
                              `Directive associée : "${alert.prescribedAction}". ` +
                              `Quelles sont les étapes administratives et industrielles pour bloquer la bascule ?`
                          );
                        }}
                        className="flex-1 py-2 px-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[10px] uppercase font-bold tracking-wider border border-cyan-400/40 rounded transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Activer Directive P.A.C.T.E.</span>
                      </button>

                      <button
                        onClick={() => {
                          onAcknowledgeAlert(alert.id);
                          telemetryAudio.playBeep(500, "sine", 0.04);
                        }}
                        className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-[10px] uppercase tracking-wider border border-white/10 rounded transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. 9 PLANETARY BOUNDARIES MATRIX */}
      {activeSubTab === "matrix" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {boundaries.map((boundary) => {
              const isBreached = boundary.status === "breached";
              const isWarning = boundary.status === "warning";

              const pctOfDanger = Math.min(100, Math.round((boundary.currentValue / boundary.dangerLimit) * 100));

              return (
                <div
                  key={boundary.id}
                  className={`p-5 bg-[#080B12] border transition-all flex flex-col justify-between gap-4 ${
                    isBreached
                      ? "border-red-500/40 border-l-4 border-l-red-500 shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                      : isWarning
                      ? "border-amber-500/40 border-l-4 border-l-amber-500"
                      : "border-emerald-500/40 border-l-4 border-l-emerald-500"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="p-1 rounded bg-white/5">{getBoundaryIcon(boundary.id)}</span>
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                          {boundary.category}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                          isBreached
                            ? "bg-red-500/20 text-red-300 border border-red-500/40"
                            : isWarning
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        }`}
                      >
                        {isBreached ? "DÉPASSÉE" : isWarning ? "ZONE DANGER" : "SÉCURISÉE"}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-white font-sans">{boundary.name}</h3>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xl font-bold font-mono text-white">{boundary.currentValue}</span>
                        <span className="text-[10px] text-slate-400 font-sans">{boundary.unit}</span>
                      </div>
                    </div>

                    {/* Gauge Bar */}
                    <div className="space-y-1 font-mono">
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isBreached ? "bg-red-500" : isWarning ? "bg-amber-400" : "bg-emerald-400"
                          }`}
                          style={{ width: `${pctOfDanger}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span>Sécurité : {boundary.safeLimit}</span>
                        <span>Danger : {boundary.dangerLimit}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-sans leading-relaxed">{boundary.description}</p>

                    <div className="p-2.5 bg-[#05070A] border border-white/10 rounded text-[11px] space-y-1">
                      <div className="font-bold text-red-400 font-mono text-[10px] uppercase">
                        Risque Point de Bascule :
                      </div>
                      <p className="text-slate-300 font-sans">{boundary.tippingPointRisk}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <button
                      onClick={() => {
                        onOpenChatWithPrompt(
                          `Analyse la limite planétaire "${boundary.name}" (valeur actuelle : ${boundary.currentValue} ${boundary.unit}). ` +
                            `Quelles sont les contre-mesures technologiques et législatives d'urgence pour la ramener en zone sécurisée ?`
                        );
                      }}
                      className="w-full py-2 px-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-[10px] uppercase tracking-wider font-bold border border-cyan-400/30 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Consulter P.A.C.T.E.</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
