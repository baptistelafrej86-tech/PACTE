import React from "react";
import { ShieldAlert, Volume2, VolumeX, Activity, Globe2, Sparkles, RefreshCw, BrainCircuit, Radio, Send, Database, BookOpen } from "lucide-react";
import { telemetryAudio } from "../utils/audio";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  generationsRemaining: number;
  inactionLevel: number;
  breachedBoundariesCount: number;
  alertsCount?: number;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onQuickSync: () => void;
  isSyncing: boolean;
  onOpenTransmissionModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  generationsRemaining,
  inactionLevel,
  breachedBoundariesCount,
  alertsCount = 8,
  soundEnabled,
  setSoundEnabled,
  onQuickSync,
  isSyncing,
  onOpenTransmissionModal,
}) => {
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    telemetryAudio.enabled = next;
    if (next) telemetryAudio.playBeep(880, "sine", 0.1);
  };

  const navItems = [
    { id: "gaia2", label: "Rapport Gaïa 2", icon: BookOpen, badge: "HORIZON 2035" },
    { id: "agent", label: "Agent Gemini P.A.C.T.E.", icon: BrainCircuit, badge: "BILATÉRAL" },
    { id: "chat", label: "Intelligence Centrale", icon: Sparkles, badge: "CORE" },
    { id: "peaks", label: "Pics & Alertes Mondiales", icon: Radio, badge: "PICS 5x" },
    { id: "simulator", label: "Horloge & Épreuve d'Extinction", icon: ShieldAlert, badge: `${generationsRemaining.toFixed(1)} Gén.` },
    { id: "tasks", label: "Administration & Directives", icon: Activity, badge: "DIRECTIVES" },
    { id: "boundaries", label: "Seuils & Zones Critiques", icon: Globe2, badge: `${alertsCount} ZONES` },
    { id: "sources", label: "Sources & Métrologie", icon: Database, badge: "S01-S20" },
    { id: "knowledge", label: "Savoirs & Astronomie", icon: Globe2, badge: "ARCHIVE" },
  ];

  return (
    <header className="border-b border-white/10 bg-[#080B12] sticky top-0 z-40 backdrop-blur-md">
      {/* Top Telemetry Ticker (Immersive UI Style) */}
      <div className="bg-[#05070A] border-b border-white/10 px-4 sm:px-8 py-2 text-[10px] flex flex-wrap items-center justify-between gap-3 text-slate-400 font-mono">
        <div className="flex items-center gap-6 uppercase tracking-[0.2em] font-medium">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>SYNC: TEMPS RÉEL</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span>IA: HUMANITY_ARCHIVE_CORE</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-cyan-400">
            <span>P.A.C.T.E OS // CONTINUITÉ TERRESTRE</span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-[10px] uppercase tracking-wider font-mono flex-wrap">
          <div className="flex items-center gap-1.5 text-amber-400">
            <span className="text-slate-500">INACTION:</span>
            <span className="font-bold">{inactionLevel}%</span>
          </div>

          <div className="flex items-center gap-1.5 text-red-400">
            <span className="text-slate-500">ÉCHÉANCE:</span>
            <span className="font-bold text-red-300 bg-red-950/40 px-1.5 py-0.5 rounded border border-red-500/30">
              {generationsRemaining.toFixed(1)} GÉN. ({Math.round(generationsRemaining * 30)} ANS)
            </span>
          </div>

          {/* Quick Institutional Transmission Action in Ticker */}
          <button
            id="btn-fast-transmit"
            onClick={() => {
              telemetryAudio.playBeep(900, "sine", 0.08);
              onOpenTransmissionModal();
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-2.5 py-0.5 rounded shadow-[0_0_12px_rgba(251,191,36,0.4)] transition-all cursor-pointer"
            title="Transmettre d'urgence les résultats et solutions aux instances internationales"
          >
            <Send className="w-3 h-3" />
            <span className="font-mono">TRANSMETTRE AUX INSTANCES</span>
          </button>

          <button
            id="btn-quick-sync"
            onClick={onQuickSync}
            disabled={isSyncing}
            className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors p-1 rounded hover:bg-white/5 disabled:opacity-50"
            title="Forcer la resynchronisation des capteurs terrestres"
          >
            <RefreshCw className={`w-3 h-3 ${isSyncing ? "animate-spin text-cyan-400" : ""}`} />
            <span className="hidden sm:inline">SYNC</span>
          </button>

          <button
            id="btn-sound-toggle"
            onClick={toggleSound}
            className="flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors p-1 rounded hover:bg-white/5"
            title={soundEnabled ? "Couper le retour sonore" : "Activer le retour sonore"}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-600" />}
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-cyan-500/20 border border-cyan-400/50 rounded flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.25)]">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-widest text-white">
                P.A.C.T.E.
                <span className="text-xs font-normal text-cyan-400 ml-2.5 opacity-80 font-mono tracking-[0.2em] hidden sm:inline">
                  PROJECTION ALGORITHMIQUE
                </span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-400 tracking-wide font-mono line-clamp-1">
              Projection Algorithmique pour la Continuité Terrestre et Écologique
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                onClick={() => {
                  telemetryAudio.playBeep(isActive ? 600 : 750, "sine", 0.05);
                  setActiveTab(item.id);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap border ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/40 shadow-[0_0_12px_rgba(34,211,238,0.15)]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border-transparent"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded font-mono tracking-widest ${
                      isActive ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30" : "bg-white/5 text-slate-500"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
