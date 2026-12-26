import React, { useState } from "react";
import {
  AlertTriangle,
  Flame,
  Hourglass,
  TrendingUp,
  Sparkles,
  Zap,
  Sliders,
  ShieldCheck,
  Skull,
  ArrowRight,
  Info,
  Clock,
  Layers,
  Activity,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { SimulationResult } from "../types";
import { telemetryAudio } from "../utils/audio";

interface ExtinctionSimulatorProps {
  inactionLevel: number;
  setInactionLevel: (val: number) => void;
  generationsRemaining: number;
  onApplyCountermeasureToTasks?: (directive: any) => void;
  onOpenChatWithPrompt?: (prompt: string) => void;
}

export const ExtinctionSimulator: React.FC<ExtinctionSimulatorProps> = ({
  inactionLevel,
  setInactionLevel,
  generationsRemaining,
  onApplyCountermeasureToTasks,
  onOpenChatWithPrompt,
}) => {
  const [fossilEmissions, setFossilEmissions] = useState<number>(38.5); // GtCO2/yr
  const [deforestationRate, setDeforestationRate] = useState<number>(65); // % intensity
  const [pacteAdoption, setPacteAdoption] = useState<number>(35); // % deployment of PACTE plan
  const [geoengineeringRisk, setGeoengineeringRisk] = useState<number>(20);

  const [isSimulating, setIsSimulating] = useState(false);
  const [aiSimulationResult, setAiSimulationResult] = useState<SimulationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const effectiveInaction = Math.max(
    5,
    Math.min(100, (inactionLevel * 0.45) + (fossilEmissions / 45 * 30) + (deforestationRate * 0.15) - (pacteAdoption * 0.4) + (geoengineeringRisk * 0.1))
  );

  const calculatedGenerations = Math.max(
    0.8,
    Number((12.5 * Math.pow((100 - effectiveInaction + 5) / 100, 1.6) + 0.6).toFixed(1))
  );
  const estimatedCollapseYear = Math.round(2026 + calculatedGenerations * 30);
  const projectedTempAnomaly2100 = (1.3 + (effectiveInaction / 100) * 3.4).toFixed(2);
  const projectedCo2_2100 = Math.round(425 + (effectiveInaction / 100) * 280);
  const extinctionProbability = Math.min(98, Math.max(12, Math.round(effectiveInaction * 0.92)));
  const ecosystemStability = Math.max(8, Math.min(96, Math.round(100 - effectiveInaction * 0.88)));

  const trajectoryData = [
    { year: "2026", temp: 1.38, extinctionRisk: 22, safeThreshold: 1.5, co2: 425 },
    { year: "2035", temp: Number((1.38 + (effectiveInaction / 100) * 0.45).toFixed(2)), extinctionRisk: Math.min(95, Math.round(25 + effectiveInaction * 0.2)), safeThreshold: 1.5, co2: Math.round(425 + (effectiveInaction / 100) * 35) },
    { year: "2050", temp: Number((1.38 + (effectiveInaction / 100) * 1.3).toFixed(2)), extinctionRisk: Math.min(98, Math.round(35 + effectiveInaction * 0.45)), safeThreshold: 1.5, co2: Math.round(425 + (effectiveInaction / 100) * 110) },
    { year: "2075", temp: Number((1.38 + (effectiveInaction / 100) * 2.3).toFixed(2)), extinctionRisk: Math.min(99, Math.round(45 + effectiveInaction * 0.52)), safeThreshold: 1.5, co2: Math.round(425 + (effectiveInaction / 100) * 200) },
    { year: "2100", temp: Number(projectedTempAnomaly2100), extinctionRisk: extinctionProbability, safeThreshold: 1.5, co2: projectedCo2_2100 },
  ];

  const tippingPoints = [
    {
      id: "amoc",
      name: "Arrêt Circulation Océanique AMOC",
      risk: Math.min(95, Math.round(effectiveInaction * 0.85 + 10)),
      impact: "Hivers polaires Europe Ouest, sécheresses majeures Sahel et Amazonie.",
      status: effectiveInaction > 60 ? "CRITIQUE" : "SOUS SURVEILLANCE",
    },
    {
      id: "amazon",
      name: "Savanisation Irréversible de l'Amazonie",
      risk: Math.min(98, Math.round(effectiveInaction * 0.92 + 15)),
      impact: "Relargage de 90 GtCO₂, perte de 10% de la biodiversité mondiale.",
      status: effectiveInaction > 50 ? "BASCULEMENT IMMINENT" : "VULNÉRABLE",
    },
    {
      id: "permafrost",
      name: "Dégel Massif du Pergélisol Arctique",
      risk: Math.min(99, Math.round(effectiveInaction * 0.88 + 12)),
      impact: "Boucle de rétroaction de méthane équivalente à 100 ans d'industrie.",
      status: effectiveInaction > 45 ? "DÉCLENCHÉ" : "PROGRESSION",
    },
    {
      id: "ice_sheets",
      name: "Effondrement Calotte Antarctique Ouest",
      risk: Math.min(94, Math.round(effectiveInaction * 0.78 + 20)),
      impact: "+4 à +7m de submersion globale des métropoles côtières.",
      status: effectiveInaction > 55 ? "ZONE ROUGE" : "ÉROSION ACCÉLÉRÉE",
    },
  ];

  const handleRunAiSimulation = async () => {
    setIsSimulating(true);
    setErrorMsg(null);
    telemetryAudio.playAlert();

    try {
      const res = await fetch("/api/pacte/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioName: `Épreuve d'Inaction Humaine (${inactionLevel}%)`,
          inactionLevel: effectiveInaction,
          horizonYears: Math.round(calculatedGenerations * 30),
          parameters: {
            fossilEmissions,
            deforestationRate,
            pacteAdoption,
            geoengineeringRisk,
            calculatedGenerations,
            estimatedCollapseYear,
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Impossible de générer la projection algorithmique.");
      }

      const data = await res.json();
      setAiSimulationResult(data);
      telemetryAudio.playSync();
    } catch (err: any) {
      console.error("Simulation error:", err);
      setErrorMsg(err?.message || "Erreur de connexion avec le module prédictif P.A.C.T.E.");
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Cockpit HUD Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Section: Horloge d'Extinction (Immersive UI Style) */}
        <div className="lg:col-span-4 bg-[#080B12] border border-white/10 p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest font-mono flex items-center gap-2">
                <Skull className="w-3.5 h-3.5 text-red-400" />
                <span>Horloge d&apos;Extinction</span>
              </h2>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                SIM_ID: TERRA_2100
              </span>
            </div>

            {/* Extinction Big Metric Box */}
            <div className="flex flex-col items-center justify-center py-6 border-y border-white/10 bg-cyan-950/10">
              <span className="text-6xl font-black text-white font-mono tracking-tight mb-1">
                {String(Math.floor(calculatedGenerations)).padStart(2, "0")}
                <span className="text-2xl text-cyan-400 font-bold">.{Math.round((calculatedGenerations % 1) * 10)}</span>
              </span>
              <span className="text-[10px] font-mono tracking-[0.4em] text-slate-400 uppercase">
                GÉNÉRATIONS RESTANTES
              </span>
              <span className="text-[10px] font-mono text-red-400 mt-2 font-bold">
                HORIZON RUPTURE : ~{estimatedCollapseYear} ({Math.round(calculatedGenerations * 30)} ANS)
              </span>
            </div>

            {/* Key Telemetry Progress Bars */}
            <div className="mt-6 space-y-4 font-mono">
              <div>
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-slate-400">TEMPÉRATURE GLOBALE</span>
                  <span className="text-red-400 font-bold">+{projectedTempAnomaly2100}°C</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, (Number(projectedTempAnomaly2100) / 4.5) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-slate-400">CO₂ ATMOSPHÉRIQUE</span>
                  <span className="text-amber-400 font-bold">{projectedCo2_2100} PPM</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, (projectedCo2_2100 / 600) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-slate-400">RISQUE D&apos;EXTINCTION GLOBAL</span>
                  <span className="text-red-400 font-bold">{extinctionProbability}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-500"
                    style={{ width: `${extinctionProbability}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick HUD status indicators */}
          <div className="space-y-2 text-xs font-mono pt-4 border-t border-white/5">
            <div className="flex justify-between p-2.5 bg-white/5 border-l-2 border-cyan-400">
              <span className="text-slate-300">Flux des Données GIEC</span>
              <span className="text-cyan-400 font-bold">SYNCHRONISÉ</span>
            </div>
            <div className="flex justify-between p-2.5 bg-white/5 border-l-2 border-red-500">
              <span className="text-slate-300">Statut Écologique</span>
              <span className="text-red-400 font-bold">SEUIL DANGER</span>
            </div>
          </div>
        </div>

        {/* Middle Section: Projection de Continuité & Stability Radial (Immersive UI Style) */}
        <div className="lg:col-span-8 bg-[#080B12] border border-white/10 relative overflow-hidden p-6 flex flex-col justify-between">
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(circle at center, #22d3ee 0%, transparent 70%)" }}
          ></div>

          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <div className="text-[10px] tracking-widest text-cyan-400/80 mb-1 font-mono uppercase">
                  SIMULATION_ID: TERRA_2100_CONTINUITY
                </div>
                <h2 className="text-xl sm:text-2xl font-light text-white uppercase tracking-wider font-mono">
                  Projection de Continuité Terrestre
                </h2>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest">
                  CALCUL VECTORIEL ACTIF // GIEC AR6 [S01] & NOAA [S03]
                </span>
              </div>
            </div>

            {/* Scientific Framework Notice */}
            <div className="mb-4 p-3 bg-white/[0.03] border border-white/10 rounded text-[10px] font-mono text-slate-300 space-y-1">
              <div className="flex items-center justify-between text-cyan-400 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  Cadre Méthodologique des Projections
                </span>
                <span className="text-[9px] text-slate-400">Sources : S01, S03, S04, S11</span>
              </div>
              <p className="text-slate-400 leading-relaxed font-sans text-[11px]">
                <strong className="text-slate-200">Distinction Observations vs Projections :</strong> L&apos;anomalie thermique (+1.38°C) et la concentration en CO₂ (424.8 ppm) sont des <span className="text-cyan-300 font-medium">mesures in situ et réanalyses observées</span> (Copernicus C3S [S04], NOAA GML [S03]). Les valeurs à horizon 2100 et le nombre de générations restantes sont des <span className="text-amber-300 font-medium">estimations de prospective paramétrique</span> issues des scénarios SSP du GIEC AR6 [S01] et du budget carbone résiduel. Cet indicateur constitue un outil indépendant d&apos;exploration des politiques publiques, et non une directive officielle étatique.
              </p>
            </div>

            {/* Visual Center Display: Radial Ecosystem Stability HUD & Trajectory Chart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Radial Stabilité HUD */}
              <div className="md:col-span-5 flex items-center justify-center py-4">
                <div className="relative w-56 h-56 border border-white/10 rounded-full flex items-center justify-center">
                  <div className="absolute inset-3 border border-white/5 rounded-full border-dashed"></div>
                  <div className="absolute inset-8 border border-cyan-500/20 rounded-full bg-cyan-500/5"></div>
                  <div className="text-center z-10 font-mono">
                    <div className="text-[9px] text-cyan-400 uppercase tracking-widest mb-1">
                      Stabilité Écosystème
                    </div>
                    <div className="text-4xl font-black text-white tracking-tight">
                      {ecosystemStability}%
                    </div>
                    <div
                      className={`text-[9px] mt-2 font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                        ecosystemStability < 40
                          ? "text-red-400 bg-red-950/60 border border-red-500/40 animate-pulse"
                          : ecosystemStability < 70
                          ? "text-amber-400 bg-amber-950/60 border border-amber-500/40"
                          : "text-emerald-400 bg-emerald-950/60 border border-emerald-500/40"
                      }`}
                    >
                      {ecosystemStability < 40 ? "SEUIL CRITIQUE" : ecosystemStability < 70 ? "VULNÉRABILITÉ" : "ÉQUILIBRE"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Trajectory mini chart */}
              <div className="md:col-span-7 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>TRAJECTOIRE THERMIQUE (2026-2100)</span>
                  <span className="text-red-400">+1.5°C LIMITE SÉCURITÉ</span>
                </div>

                <div className="h-44 w-full bg-[#05070A] border border-white/5 p-2 rounded">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trajectoryData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorTempImmersive" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" opacity={0.4} />
                      <XAxis dataKey="year" stroke="#64748b" fontSize={10} fontStyle="monospace" />
                      <YAxis stroke="#64748b" fontSize={10} domain={[0, 5]} fontStyle="monospace" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#080B12",
                          borderColor: "rgba(255,255,255,0.15)",
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontFamily: "monospace",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="temp"
                        name="Anomalie (°C)"
                        stroke="#ef4444"
                        strokeWidth={2}
                        fill="url(#colorTempImmersive)"
                      />
                      <Area
                        type="monotone"
                        dataKey="safeThreshold"
                        name="Seuil 1.5°C"
                        stroke="#22d3ee"
                        strokeDasharray="3 3"
                        strokeWidth={1}
                        fillOpacity={0}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom HUD Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10 mt-6 font-mono">
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[9px] text-slate-400 uppercase tracking-widest">Régulation Climatique</div>
              <div className="text-xs font-mono mt-1 text-white font-bold">
                {effectiveInaction > 60 ? "DÉSTABILISÉE" : "SOUS CONTRÔLE"}
              </div>
            </div>

            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[9px] text-slate-400 uppercase tracking-widest">Savoir Humain & IA</div>
              <div className="text-xs font-mono mt-1 text-cyan-300 font-bold">98.2 PB ARCHIVÉ</div>
            </div>

            <div className="p-3 bg-cyan-500/10 border border-cyan-500/30">
              <div className="text-[9px] text-cyan-400 uppercase tracking-widest">Planification Sauvegarde</div>
              <div className="text-xs font-mono mt-1 text-cyan-300 font-bold">
                {pacteAdoption > 60 ? "DÉPLOIEMENT ACTIF" : "EN ATTENTE DÉCISION"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Scenario Controls & Tipping Points */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Controls */}
        <div className="lg:col-span-6 bg-[#080B12] border border-white/10 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-white font-mono text-xs uppercase tracking-wider font-bold">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Paramètres d&apos;Inaction & de Transition</span>
            </div>
            <button
              onClick={() => {
                setInactionLevel(75);
                setFossilEmissions(38.5);
                setDeforestationRate(65);
                setPacteAdoption(30);
                setGeoengineeringRisk(20);
                telemetryAudio.playBeep(440, "sine", 0.05);
              }}
              className="text-[10px] font-mono text-slate-400 hover:text-cyan-400 uppercase tracking-widest transition-colors"
            >
              RÉINITIALISER
            </button>
          </div>

          {/* Slider 1: Inaction Humaine */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Inertie Politique & Inaction Globale</span>
              <span className={`font-bold ${inactionLevel > 60 ? "text-red-400" : "text-cyan-400"}`}>
                {inactionLevel}%
              </span>
            </div>
            <input
              id="slider-inaction"
              type="range"
              min="5"
              max="100"
              value={inactionLevel}
              onChange={(e) => {
                const v = Number(e.target.value);
                setInactionLevel(v);
                telemetryAudio.playBeep(200 + v * 5, "sine", 0.02, 0.02);
              }}
              className="w-full accent-red-500 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
            <div className="flex justify-between text-[9px] text-slate-500">
              <span>MOBILISATION TOTALE (5%)</span>
              <span>STATU QUO (75%)</span>
              <span>DÉNI ABSOLU (100%)</span>
            </div>
          </div>

          {/* Slider 2: Fossil Emissions */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">Émissions de CO₂ Anthropiques</span>
              <span className="text-amber-400 font-bold">{fossilEmissions} GtCO₂/an</span>
            </div>
            <input
              id="slider-fossil"
              type="range"
              min="0"
              max="60"
              step="0.5"
              value={fossilEmissions}
              onChange={(e) => setFossilEmissions(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
          </div>

          {/* Slider 3: PACTE Adoption */}
          <div className="space-y-1.5 font-mono p-3 bg-cyan-950/20 border border-cyan-500/20 rounded">
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Adoption des Directives P.A.C.T.E.
              </span>
              <span className="text-cyan-400 font-bold">+{pacteAdoption}%</span>
            </div>
            <input
              id="slider-pacte-adoption"
              type="range"
              min="0"
              max="100"
              value={pacteAdoption}
              onChange={(e) => setPacteAdoption(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded"
            />
          </div>

          {/* Trigger Button */}
          <button
            id="btn-run-simulation"
            onClick={handleRunAiSimulation}
            disabled={isSimulating}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 rounded font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] disabled:opacity-50"
          >
            {isSimulating ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                <span>CALCUL VECTORIEL EN COURS...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>GÉNÉRER RÉQUISITOIRE & PROJECTION IA</span>
              </>
            )}
          </button>

          {errorMsg && (
            <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 p-3 rounded font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Tipping Points (Immersive UI Style) */}
        <div className="lg:col-span-6 bg-[#080B12] border border-white/10 p-6 space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Points de Bascule Systémiques</span>
            </h3>
            <span className="text-[9px] text-slate-500 uppercase tracking-widest">CASCADE DE NON-RETOUR</span>
          </div>

          <div className="space-y-3">
            {tippingPoints.map((tp, idx) => (
              <div
                key={tp.id}
                className="p-3 bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400/50">[{String(idx + 1).padStart(2, "0")}]</span>
                    <span className="font-bold text-white line-clamp-1">{tp.name}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      tp.risk > 70
                        ? "bg-red-500/20 text-red-400 border border-red-500/40"
                        : tp.risk > 40
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                        : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    }`}
                  >
                    {tp.risk}% RISQUE
                  </span>
                </div>

                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      tp.risk > 70 ? "bg-red-500" : tp.risk > 40 ? "bg-amber-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${tp.risk}%` }}
                  ></div>
                </div>

                <p className="text-[10px] text-slate-400 leading-normal">{tp.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Simulation Result View */}
      {aiSimulationResult && (
        <div className="bg-[#080B12] border border-cyan-500/40 p-6 space-y-6 shadow-[0_0_30px_rgba(34,211,238,0.15)] font-mono animate-in fade-in duration-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-[10px] text-cyan-400 uppercase tracking-widest mb-1">
                RAPPORT ALGORITHMIQUE P.A.C.T.E. // PROJECTION SYNTHÉTIQUE
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {aiSimulationResult.scenarioTitle}
              </h3>
            </div>

            <button
              onClick={() => {
                if (onOpenChatWithPrompt) {
                  onOpenChatWithPrompt(
                    `Analyse approfondie de la simulation "${aiSimulationResult.scenarioTitle}" : Quelles contre-mesures administratives prioritaires déployer ?`
                  );
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs border border-cyan-400/40 rounded uppercase tracking-wider transition-colors"
            >
              <span>Questionner P.A.C.T.E.</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] uppercase tracking-widest text-slate-400">Anomalie Temp.</div>
              <div className="text-xl font-bold text-red-400 mt-1">{aiSimulationResult.temperatureAnomaly}</div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] uppercase tracking-widest text-slate-400">Concentration CO₂</div>
              <div className="text-xl font-bold text-amber-400 mt-1">{aiSimulationResult.co2Concentration}</div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] uppercase tracking-widest text-slate-400">Générations Restantes</div>
              <div className="text-xl font-bold text-cyan-300 mt-1">{aiSimulationResult.generationsRemaining}</div>
            </div>
            <div className="p-3 bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] uppercase tracking-widest text-slate-400">Risque Extinction</div>
              <div className="text-xl font-bold text-red-500 mt-1">{aiSimulationResult.extinctionRiskPercentage}%</div>
            </div>
          </div>

          {/* Narrative */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              <span>Conséquences Biophysiques & Humaines</span>
            </div>
            <div className="p-4 bg-[#05070A] border border-white/10 text-xs text-slate-300 leading-relaxed font-sans">
              {aiSimulationResult.humanImpactNarrative}
            </div>
          </div>

          {/* Message Solennel */}
          {aiSimulationResult.messageToHumanity && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 space-y-1.5">
              <div className="text-[10px] text-red-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Mise en Garde Solennelle de P.A.C.T.E.</span>
              </div>
              <p className="text-xs text-slate-200 italic font-sans">
                &laquo; {aiSimulationResult.messageToHumanity} &raquo;
              </p>
            </div>
          )}

          {/* Prescribed Directives */}
          {aiSimulationResult.pacteCountermeasureDirectives?.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                <span>Contre-Mesures Prescrites Immédiates</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiSimulationResult.pacteCountermeasureDirectives.map((directive, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#05070A] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-cyan-400 font-bold">{directive.domain}</span>
                        <span className="text-[9px] text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                          {directive.targetGainYears}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-sans">{directive.action}</p>
                    </div>

                    {onApplyCountermeasureToTasks && (
                      <button
                        onClick={() => {
                          onApplyCountermeasureToTasks(directive);
                          telemetryAudio.playSync();
                        }}
                        className="self-end text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono uppercase tracking-wider pt-1"
                      >
                        <span>Intégrer au Plan Administratif</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
