import React, { useState } from "react";
import {
  Globe2,
  Shield,
  Layers,
  Droplets,
  Mountain,
  Zap,
  TrendingDown,
  Plus,
  Send,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sparkles,
  Calendar,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  MapPin,
  Compass,
  Check,
  X,
  FileCheck,
  Activity,
  ArrowRight,
} from "lucide-react";
import {
  SWISS_ALLIED_NATIONS,
  INITIAL_TRANSBOUNDARY_DIRECTIVES,
  SHARED_BASINS_STATUS,
  TransboundaryDirective,
  SwissAlliedCountry,
} from "../data/swissAlliesData";
import { telemetryAudio } from "../utils/audio";

interface SwissAlliesCoordinationViewProps {
  onAddDirectiveToTasks: (directive: {
    title: string;
    sector: string;
    priority: "Critique" | "Élevé" | "Modéré";
    targetImpactGtCO2: number;
    description: string;
    subtasks?: string[];
  }) => void;
  onOpenChatWithPrompt?: (prompt: string) => void;
  onOpenTransmissionModal?: () => void;
}

export const SwissAlliesCoordinationView: React.FC<SwissAlliesCoordinationViewProps> = ({
  onAddDirectiveToTasks,
  onOpenChatWithPrompt,
  onOpenTransmissionModal,
}) => {
  const [directives, setDirectives] = useState<TransboundaryDirective[]>(
    INITIAL_TRANSBOUNDARY_DIRECTIVES
  );
  const [selectedPartnerFilter, setSelectedPartnerFilter] = useState<string>("all");
  const [expandedDirectiveId, setExpandedDirectiveId] = useState<string | null>(
    "dir-ch-trans-01"
  );
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [recentlyDeployedId, setRecentlyDeployedId] = useState<string | null>(null);

  // New Transboundary Directive Form State
  const [newTitle, setNewTitle] = useState("");
  const [newPartners, setNewPartners] = useState<string[]>(["Suisse", "France"]);
  const [newBasin, setNewBasin] = useState<TransboundaryDirective["transboundaryBasin"]>(
    "Bassin du Rhône (Léman/Méditerranée)"
  );
  const [newSector, setNewSector] = useState<TransboundaryDirective["sector"]>(
    "Agro-Écologie & Eau"
  );
  const [newPriority, setNewPriority] = useState<"Critique" | "Élevé" | "Modéré">("Critique");
  const [newImpact, setNewImpact] = useState<number>(3.5);
  const [newDeadline, setNewDeadline] = useState<number>(2028);
  const [newLegalBasis, setNewLegalBasis] = useState("Convention Alpine & Accords Bilatéraux");
  const [newDescription, setNewDescription] = useState("");
  const [newSteps, setNewSteps] = useState<string[]>([
    "Ratification par la commission mixte transfrontalière",
    "Déploiement des stations de contrôle hydrologique et qualité de l'air",
    "Vérification satellitaire et audits indépendants",
  ]);
  const [newStepInput, setNewStepInput] = useState("");

  const filteredDirectives = directives.filter((dir) => {
    if (selectedPartnerFilter === "all") return true;
    return dir.partnerCountries.includes(selectedPartnerFilter);
  });

  const handleTogglePartnerInForm = (countryName: string) => {
    if (newPartners.includes(countryName)) {
      if (newPartners.length > 1) {
        setNewPartners(newPartners.filter((c) => c !== countryName));
      }
    } else {
      setNewPartners([...newPartners, countryName]);
    }
  };

  const handleDeployTransboundaryDirective = (dir: TransboundaryDirective) => {
    telemetryAudio.playSync();
    onAddDirectiveToTasks({
      title: `[Coop. ${dir.partnerCountries.join("-")}] ${dir.title}`,
      sector: dir.sector,
      priority: dir.priority,
      targetImpactGtCO2: dir.targetImpactGtCO2,
      description: `${dir.description} (Cadre : ${dir.legalBasis}. Bassin : ${dir.transboundaryBasin}).`,
      subtasks: dir.actionSteps,
    });
    setRecentlyDeployedId(dir.id);
    setTimeout(() => setRecentlyDeployedId(null), 3000);
  };

  const handleCreateDirectiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newDirectiveItem: TransboundaryDirective = {
      id: `dir-custom-trans-${Date.now()}`,
      code: `DIR-CH-COOP-${String(directives.length + 1).padStart(2, "0")}`,
      title: newTitle.trim(),
      leadCountry: "Suisse",
      partnerCountries: newPartners,
      transboundaryBasin: newBasin,
      sector: newSector,
      priority: newPriority,
      targetImpactGtCO2: Number(newImpact) || 3.5,
      deadlineYear: Number(newDeadline) || 2028,
      legalBasis: newLegalBasis.trim() || "Accord Transfrontalier Bilatéral",
      description:
        newDescription.trim() ||
        `Protocole de coopération transfrontalière établi entre ${newPartners.join(
          ", "
        )} pour la résilience du ${newBasin}.`,
      actionSteps:
        newSteps.length > 0
          ? newSteps
          : [
              "Accord de gouvernance partagée et comités de bassin",
              "Harmonisation des normes environnementales et des seuils d'alerte",
            ],
    };

    setDirectives([newDirectiveItem, ...directives]);
    handleDeployTransboundaryDirective(newDirectiveItem);
    setShowCreateModal(false);

    // Reset Form
    setNewTitle("");
    setNewDescription("");
  };

  const handleAddStepToForm = () => {
    if (!newStepInput.trim()) return;
    setNewSteps([...newSteps, newStepInput.trim()]);
    setNewStepInput("");
  };

  const handleRemoveStepFromForm = (index: number) => {
    setNewSteps(newSteps.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-6 font-mono text-slate-300 animate-in fade-in duration-300">
      {/* Top Banner (Immersive Sci-Fi UI Style) */}
      <div className="bg-[#080B12] border-2 border-cyan-500/40 p-6 rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.15)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-red-500/20 text-red-300 border border-red-500/40 text-[11px] font-bold tracking-wider uppercase flex items-center gap-1.5 font-mono">
                <span>🇨🇭</span>
                <span>PÔLE ALPIN TRANSFRONTALIER</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono">
                CONVENTION ALPINE & CIPR / CIPEL
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 text-[10px]">
                6 NATIONS PARTENAIRES
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide uppercase font-mono">
              Coordination des Alliés & Coopération Transfrontalière
            </h2>
            <p className="text-xs sm:text-sm text-cyan-200/90 font-mono">
              Suisse, France, Allemagne, Italie, Autriche & Liechtenstein
            </p>

            <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
              Les Alpes constituent le principal château d&apos;eau d&apos;Europe occidentale. Face à la perte de 24 % du volume des glaciers suisses (GLAMOS 2015-2025) et aux tensions hydriques sur le Rhône, le Rhin, le Pô et l&apos;Inn, ce module orchestre les directives bilatérales et multilatérales de résilience écologique, de ferroutage transalpin et de sanctuarisation de la cryosphère.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                telemetryAudio.playBeep(780, "sine", 0.04);
                setShowCreateModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-400/50 rounded text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)] cursor-pointer"
            >
              <Plus className="w-4 h-4 text-cyan-400" />
              <span>Nouvelle Directive d&apos;Alliance</span>
            </button>

            {onOpenChatWithPrompt && (
              <button
                onClick={() => {
                  onOpenChatWithPrompt(
                    "Audite la coopération climatique entre la Suisse et ses 5 pays voisins (France, Allemagne, Italie, Autriche, Liechtenstein) : quels sont les 3 risques hydriques majeurs sur le Rhin, le Rhône et le Pô face à la fonte des glaciers suisses ?"
                  );
                }}
                className="flex items-center gap-2 px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 rounded text-xs uppercase tracking-wider transition-colors cursor-pointer"
                title="Consulter l'Agent Gemini sur les traités transfrontaliers"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Auditer par l&apos;Agent Gemini</span>
              </button>
            )}
          </div>
        </div>

        {/* Flag Bar & Nations Overview */}
        <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {SWISS_ALLIED_NATIONS.map((nation) => (
            <div
              key={nation.code}
              className={`p-2.5 rounded border text-left transition-all ${
                nation.code === "CH"
                  ? "bg-red-950/20 border-red-500/40 text-red-200"
                  : "bg-[#05070A] border-white/10 text-slate-300 hover:border-cyan-500/30"
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold font-mono">
                <span className="text-base">{nation.flag}</span>
                <span className="truncate">{nation.name.split(" ")[0]}</span>
              </div>
              <div className="text-[10px] text-slate-400 font-sans truncate mt-0.5">
                {nation.sharedBordersKm} km de frontière
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 1: INTERACTIVE BASINS STATUS (Les 4 Châteaux d'Eau Partagés) */}
      <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-wider font-mono">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span>Matrice des 4 Bassins Hydrologiques Transfrontaliers Issus des Glaciers Suisses</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            Source : GLAMOS / OMM / CIPEL / CIPR
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {SHARED_BASINS_STATUS.map((basin) => (
            <div
              key={basin.id}
              className="p-4 bg-[#05070A] border border-white/10 hover:border-cyan-500/30 rounded space-y-2 transition-all flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white font-mono">{basin.name}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-bold font-mono ${
                      basin.currentStressLevel === "Critique"
                        ? "bg-red-500/20 text-red-400 border border-red-500/40"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    }`}
                  >
                    {basin.currentStressLevel}
                  </span>
                </div>

                <div className="text-[11px] text-cyan-300 font-mono flex items-center gap-1">
                  <Mountain className="w-3 h-3 text-slate-500" />
                  <span className="truncate">{basin.originGlaciers}</span>
                </div>

                <div className="text-[10px] text-slate-400 font-sans">
                  <strong>Nations :</strong> {basin.involvedNations.join(", ")}
                </div>

                <div className="text-[11px] text-slate-300 font-sans bg-black/30 p-2 rounded border border-white/5 leading-relaxed">
                  {basin.flowTrend}
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 text-[10px] text-slate-400 font-sans">
                <span className="text-amber-300 font-mono font-bold block mb-0.5">Enjeu clé :</span>
                {basin.keyChallenge}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: TRANSBOUNDARY DIRECTIVES REGISTRY */}
      <div className="space-y-4">
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#080B12] border border-white/10 p-4 rounded-lg">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400 uppercase tracking-wider text-[11px]">Filtrer par Allié :</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "Toutes les Alliances" },
                { id: "France", label: "🇫🇷 France" },
                { id: "Allemagne", label: "🇩🇪 Allemagne" },
                { id: "Italie", label: "🇮🇹 Italie" },
                { id: "Autriche", label: "🇦🇹 Autriche" },
                { id: "Liechtenstein", label: "🇱🇮 Liechtenstein" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setSelectedPartnerFilter(opt.id);
                    telemetryAudio.playBeep(650, "sine", 0.02);
                  }}
                  className={`px-2.5 py-1 rounded text-[11px] uppercase tracking-wider font-mono transition-all cursor-pointer ${
                    selectedPartnerFilter === opt.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                      : "bg-[#05070A] text-slate-400 border border-white/10 hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-400 shrink-0">
            {filteredDirectives.length} directive(s) de coopération
          </div>
        </div>

        {/* Directives Accordion Grid */}
        <div className="space-y-3">
          {filteredDirectives.map((dir) => {
            const isExpanded = expandedDirectiveId === dir.id;
            const isJustDeployed = recentlyDeployedId === dir.id;

            return (
              <div
                key={dir.id}
                className="bg-[#080B12] border border-white/10 hover:border-cyan-500/30 rounded-lg p-5 transition-all space-y-4 shadow-lg"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                      <span className="text-cyan-400 font-bold">[{dir.code}]</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                        {dir.transboundaryBasin}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-cyan-950/40 text-cyan-300 border border-cyan-500/30">
                        {dir.sector}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-bold ${
                          dir.priority === "Critique"
                            ? "bg-red-500/20 text-red-400 border border-red-500/40"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        }`}
                      >
                        {dir.priority}
                      </span>
                      <span className="text-slate-400">Échéance: {dir.deadlineYear}</span>
                      <span className="text-cyan-300 font-bold">
                        Impact : +{dir.targetImpactGtCO2} GtCO₂/an
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white font-mono">
                      {dir.title}
                    </h3>

                    {/* Partners flags badge */}
                    <div className="flex items-center gap-2 text-xs font-sans text-slate-300">
                      <span className="text-slate-500 text-[11px] font-mono uppercase">Partenaires :</span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {dir.partnerCountries.map((country, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-xs font-mono text-slate-200"
                          >
                            {country === "Suisse" && "🇨🇭 Suisse"}
                            {country === "France" && "🇫🇷 France"}
                            {country === "Allemagne" && "🇩🇪 Allemagne"}
                            {country === "Italie" && "🇮🇹 Italie"}
                            {country === "Autriche" && "🇦🇹 Autriche"}
                            {country === "Liechtenstein" && "🇱🇮 Liechtenstein"}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {dir.description}
                    </p>
                  </div>

                  {/* Actions Right */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDeployTransboundaryDirective(dir)}
                      disabled={isJustDeployed}
                      className={`px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                        isJustDeployed
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                          : "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                      }`}
                    >
                      {isJustDeployed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Directive Déployée</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 text-cyan-400" />
                          <span>Déployer dans P.A.C.T.E.</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() =>
                        setExpandedDirectiveId(isExpanded ? null : dir.id)
                      }
                      className="p-2.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded border border-white/10 transition-colors flex items-center justify-center"
                      title={isExpanded ? "Replier les étapes" : "Déplier les étapes"}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Action Steps and Legal Basis */}
                {isExpanded && (
                  <div className="pt-4 border-t border-white/10 space-y-3 animate-in fade-in duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="text-slate-400 font-sans">
                        <strong className="text-cyan-400 font-mono uppercase text-[10px]">
                          Cadre Juridique Partagé :
                        </strong>{" "}
                        {dir.legalBasis}
                      </div>

                      {dir.glamosReference && (
                        <span className="text-[10px] text-amber-300 bg-amber-950/30 px-2 py-0.5 rounded border border-amber-500/30 font-mono">
                          {dir.glamosReference}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">
                        Étapes Conjointes d&apos;Application ({dir.actionSteps.length}) :
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {dir.actionSteps.map((step, idx) => (
                          <div
                            key={idx}
                            className="p-3 bg-[#05070A] border border-white/10 rounded text-xs font-sans text-slate-300 flex items-start gap-2"
                          >
                            <span className="text-cyan-400 font-mono text-[10px] font-bold shrink-0 mt-0.5">
                              #{idx + 1}
                            </span>
                            <span className="leading-snug">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CREATE TRANSBOUNDARY DIRECTIVE MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto font-mono">
          <div className="bg-[#080B12] border-2 border-cyan-500/50 w-full max-w-2xl p-6 rounded-lg space-y-4 shadow-[0_0_40px_rgba(34,211,238,0.25)] my-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                  <Globe2 className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Nouvelle Directive de Coopération Suisse & Alliés
                  </h3>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Formulez une directive bilatérale ou multilatérale transfrontalière.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDirectiveSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                  Titre du Protocole Conjoint *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Plan d'urgence hydro-écologique franco-suisse sur les étiages du Doubs et de l'Arve"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Partners selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                  Nations Partenaires Associées (au moins 2)
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Suisse", flag: "🇨🇭" },
                    { name: "France", flag: "🇫🇷" },
                    { name: "Allemagne", flag: "🇩🇪" },
                    { name: "Italie", flag: "🇮🇹" },
                    { name: "Autriche", flag: "🇦🇹" },
                    { name: "Liechtenstein", flag: "🇱🇮" },
                  ].map((nation) => {
                    const isSelected = newPartners.includes(nation.name);
                    return (
                      <button
                        key={nation.name}
                        type="button"
                        onClick={() => handleTogglePartnerInForm(nation.name)}
                        className={`px-3 py-1.5 rounded text-xs font-mono flex items-center gap-1.5 border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/60 shadow-[0_0_10px_rgba(34,211,238,0.2)] font-bold"
                            : "bg-[#05070A] text-slate-400 border-white/10 hover:border-white/20"
                        }`}
                      >
                        <span>{nation.flag}</span>
                        <span>{nation.name}</span>
                        {isSelected && <Check className="w-3 h-3 text-cyan-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Basin and Sector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Bassin Transfrontalier
                  </label>
                  <select
                    value={newBasin}
                    onChange={(e: any) => setNewBasin(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Bassin du Rhône (Léman/Méditerranée)">
                      Bassin du Rhône (Léman / Méditerranée)
                    </option>
                    <option value="Bassin du Rhin (Nord/Rotterdam)">
                      Bassin du Rhin (Nord / Rotterdam)
                    </option>
                    <option value="Bassin du Tessin/Pô (Adriatique)">
                      Bassin du Tessin / Pô (Adriatique)
                    </option>
                    <option value="Bassin de l'Inn (Danube/Mer Noire)">
                      Bassin de l&apos;Inn (Danube / Mer Noire)
                    </option>
                    <option value="Arc Alpin Global">Arc Alpin Global</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Secteur d&apos;Intervention
                  </label>
                  <select
                    value={newSector}
                    onChange={(e: any) => setNewSector(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Agro-Écologie & Eau">Agro-Écologie & Eau</option>
                    <option value="Énergie & Décarbonation">Énergie & Décarbonation</option>
                    <option value="Bio-Restauration">Bio-Restauration</option>
                    <option value="Infrastructures & Résilience">Infrastructures & Résilience</option>
                    <option value="Législation & Traités">Législation & Traités</option>
                  </select>
                </div>
              </div>

              {/* Priority, Impact and Deadline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Priorité
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e: any) => setNewPriority(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Critique">Critique (Immédiat)</option>
                    <option value="Élevé">Élevé (&lt; 6 mois)</option>
                    <option value="Modéré">Modéré (&lt; 12 mois)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Gain Estimé (GtCO₂/an)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="30"
                    value={newImpact}
                    onChange={(e) => setNewImpact(Number(e.target.value))}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-cyan-300 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Échéance Cible
                  </label>
                  <select
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(Number(e.target.value))}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    <option value={2026}>2026</option>
                    <option value={2027}>2027</option>
                    <option value={2028}>2028</option>
                    <option value={2030}>2030</option>
                    <option value={2035}>2035</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                  Description & Objectif Opérationnel
                </label>
                <textarea
                  rows={2}
                  placeholder="Détaillez le mécanisme de régulation conjointe, la gestion des barrages ou la protection des sols..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                />
              </div>

              {/* Steps */}
              <div className="space-y-2 border-t border-white/10 pt-3">
                <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold flex items-center justify-between">
                  <span>Étapes Conjointes d&apos;Application ({newSteps.length})</span>
                  <span className="text-slate-500 font-normal">Checklist d&apos;exécution</span>
                </label>

                <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                  {newSteps.map((st, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2 bg-[#05070A] border border-white/10 rounded text-xs font-sans text-slate-300"
                    >
                      <span className="truncate">#{idx + 1} {st}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveStepFromForm(idx)}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ajouter une étape conjointe (ex: Réunion de crise annuelle des préfets et conseillers d'État)..."
                    value={newStepInput}
                    onChange={(e) => setNewStepInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddStepToForm();
                      }
                    }}
                    className="flex-1 bg-[#05070A] border border-white/15 rounded px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                  <button
                    type="button"
                    onClick={handleAddStepToForm}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-bold uppercase transition-colors"
                  >
                    Ajouter
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded bg-white/5 text-slate-400 text-xs hover:bg-white/10 transition-colors"
                >
                  ANNULER
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-400/50 rounded text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>DÉPLOYER LA DIRECTIVE CONJOINTE</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
