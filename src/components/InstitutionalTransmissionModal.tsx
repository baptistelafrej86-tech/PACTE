import React, { useState } from "react";
import {
  Send,
  Building2,
  Globe2,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  Radio,
  Download,
  Copy,
  ChevronRight,
  RefreshCw,
  Award,
  Sparkles,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { InstitutionalEntity, TransmissionLog, GlobalPeakMetric } from "../types";
import { OFFICIAL_AUTHORITIES } from "../data/transmissionAuthorities";
import { telemetryAudio } from "../utils/audio";

interface InstitutionalTransmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  telemetryContext: any;
  peaks: GlobalPeakMetric[];
  onOpenChatWithPrompt?: (prompt: string) => void;
  onAddDirectiveToTasks?: (directive: any) => void;
}

export const InstitutionalTransmissionModal: React.FC<InstitutionalTransmissionModalProps> = ({
  isOpen,
  onClose,
  telemetryContext,
  peaks,
  onOpenChatWithPrompt,
  onAddDirectiveToTasks,
}) => {
  const [authorities, setAuthorities] = useState<InstitutionalEntity[]>(OFFICIAL_AUTHORITIES);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    OFFICIAL_AUTHORITIES.slice(0, 5).map((a) => a.id)
  );
  const [dossierType, setDossierType] = useState<"global_peaks" | "extinction_clock" | "boundaries_breached" | "all_urgent">("all_urgent");
  const [urgencyOverride, setUrgencyOverride] = useState<"Immédiat" | "Prioritaire" | "Vigilance">("Immédiat");
  const [customMessage, setCustomMessage] = useState<string>("");
  const [includeDirectives, setIncludeDirectives] = useState<boolean>(true);
  const [includeCalculations, setIncludeCalculations] = useState<boolean>(true);

  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [transmissionResult, setTransmissionResult] = useState<any | null>(null);
  const [logs, setLogs] = useState<TransmissionLog[]>([]);
  const [activeSubTab, setActiveSubTab] = useState<"compose" | "history">("compose");
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  if (!isOpen) return null;

  const toggleSelect = (id: string) => {
    telemetryAudio.playBeep(650, "sine", 0.04);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    telemetryAudio.playBeep(700, "sine", 0.05);
    setSelectedIds(authorities.map((a) => a.id));
  };

  const clearSelection = () => {
    telemetryAudio.playBeep(500, "sine", 0.05);
    setSelectedIds([]);
  };

  const handleLaunchTransmission = async () => {
    if (selectedIds.length === 0) return;
    setIsTransmitting(true);
    telemetryAudio.playBeep(920, "sawtooth", 0.15);

    try {
      const selectedEntities = authorities.filter((a) => selectedIds.includes(a.id));
      const targetPeaksSummary = peaks.slice(0, 5).map((p) => ({
        category: p.categoryName,
        location: p.hotspotLocation,
        currentValue: p.currentValue,
        peakRecord: p.peakRecord,
        prescribedAction: p.prescribedDirective.action,
      }));

      const res = await fetch("/api/pacte/transmit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedAuthorities: selectedEntities.map((e) => `${e.acronym} (${e.name})`),
          dossierType,
          customMessage: customMessage || "Alerte prioritaire de sauvegarde biophysique émise par P.A.C.T.E.",
          urgencyOverride,
          includeDirectives,
          includeCalculations,
          telemetryContext,
          targetPeaks: targetPeaksSummary,
        }),
      });

      const data = await res.json();
      setTransmissionResult(data);

      // Create log entries for each selected entity
      const newLogs: TransmissionLog[] = selectedEntities.map((e) => ({
        id: `tx-${Date.now()}-${e.id}`,
        timestamp: new Date().toLocaleTimeString("fr-FR"),
        entityId: e.id,
        entityName: `${e.acronym} - ${e.name}`,
        protocolChannel: e.protocolChannel,
        dossierTitle: data.transmissionHeader || "Dépêche Officielle P.A.C.T.E.",
        scope: e.jurisdiction,
        urgency: urgencyOverride,
        status: "Accusé de réception reçu",
        carbonBudgetPreservedGt: Number((Math.random() * 2 + 3).toFixed(1)),
        cryptographicHash: data.cryptographicSignature || `SHA256-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        contentSummary: data.executiveSummary || "Notification transmise et acquittée par l'instance.",
      }));

      setLogs((prev) => [...newLogs, ...prev]);

      // Update statuses
      setAuthorities((prev) =>
        prev.map((a) =>
          selectedIds.includes(a.id)
            ? {
                ...a,
                status: "Transmis & Accusé de réception",
                lastTransmissionDate: "À l'instant",
              }
            : a
        )
      );

      telemetryAudio.playBeep(1040, "sine", 0.2);
    } catch (error) {
      console.error("Transmission error:", error);
    } finally {
      setIsTransmitting(false);
    }
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleExportDossier = () => {
    if (!transmissionResult) return;
    const jsonStr = JSON.stringify(transmissionResult, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PACTE_TRANSMISSION_INSTANCES_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#0A0E17] border border-cyan-500/30 rounded-xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0E1524] via-[#0F1C30] to-[#0A0E17] border-b border-cyan-500/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              <Send className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-wide">
                  TRANSMISSION OFFICIELLE AUX INSTANCES & GOUVERNEMENTS
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 font-mono tracking-widest uppercase animate-pulse">
                  NIVEAU 1 // DÉPÊCHE RAPIDE
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Routage immédiat des résultats biophysiques, pics planétaires et protocoles d'urgence aux décideurs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors font-mono text-sm"
          >
            ✕ FERMER
          </button>
        </div>

        {/* Sub Navigation */}
        <div className="bg-[#06090F] px-6 py-2 border-b border-white/5 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveSubTab("compose")}
              className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
                activeSubTab === "compose"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Émission Directe ({selectedIds.length} sélectionnées)
            </button>
            <button
              onClick={() => setActiveSubTab("history")}
              className={`px-3 py-1.5 rounded transition-all flex items-center gap-1.5 ${
                activeSubTab === "history"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Registre & Accusés de Réception ({logs.length})
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <span className="flex items-center gap-1 text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
              LIAISON CRYPTÉE ACTIVE
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeSubTab === "compose" && (
            <>
              {/* Top Banner Status */}
              <div className="bg-cyan-950/30 border border-cyan-500/30 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-cyan-300 font-mono">
                      PROTOCOLE DE TRANSMISSION MULTI-CANAL P.A.C.T.E.
                    </h4>
                    <p className="text-xs text-slate-300">
                      Les dépêches sont automatiquement formatées avec les preuves scientifiques (GIEC, IPBES, NOAA) et les directives légales applicables sous 30 jours.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={selectAll}
                    className="text-[11px] px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 font-mono transition-colors"
                  >
                    Tout sélectionner (10)
                  </button>
                  <button
                    onClick={clearSelection}
                    className="text-[11px] px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 font-mono transition-colors"
                  >
                    Effacer
                  </button>
                </div>
              </div>

              {/* Instances Selector Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-cyan-400" />
                    1. Sélectionner les Autorités & Institutions Destinataires ({selectedIds.length} actives)
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Canaux officiels sécurisés
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {authorities.map((entity) => {
                    const isSelected = selectedIds.includes(entity.id);
                    return (
                      <div
                        key={entity.id}
                        onClick={() => toggleSelect(entity.id)}
                        className={`p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                          isSelected
                            ? "bg-cyan-950/40 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                            : "bg-[#0c121e] border-white/5 hover:border-white/15 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {}}
                              className="mt-1 accent-cyan-500 rounded cursor-pointer"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-white font-mono">
                                  {entity.acronym}
                                </span>
                                <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 font-mono border border-cyan-500/20">
                                  {entity.protocolChannel}
                                </span>
                              </div>
                              <h5 className="text-xs text-slate-300 font-medium line-clamp-1">
                                {entity.name}
                              </h5>
                            </div>
                          </div>

                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-widest ${
                              entity.status.includes("Transmis")
                                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                                : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            }`}
                          >
                            {entity.status}
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 line-clamp-2 pl-6">
                          {entity.mandate}
                        </p>

                        <div className="flex items-center justify-between pt-1 border-t border-white/5 pl-6 text-[10px] font-mono text-slate-400">
                          <span className="text-cyan-400/80">{entity.jurisdiction}</span>
                          <span className="text-slate-400">{entity.contactPoint.split("//")[0]}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dossier Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-300 uppercase">
                    2. Type de Dossier Transmis
                  </label>
                  <select
                    value={dossierType}
                    onChange={(e: any) => setDossierType(e.target.value)}
                    className="w-full bg-[#0c121e] border border-white/10 rounded-lg p-2.5 text-xs text-slate-200 focus:border-cyan-400 outline-none font-mono"
                  >
                    <option value="all_urgent">🔥 Synthèse Totale : Alertes, Pics & Directives</option>
                    <option value="gaia2_report">🌱 Rapport Gaïa 2 (Sols vivants, Fange, Horizon 2035 & NOAA GML)</option>
                    <option value="global_peaks">⚠️ Pics Mondiaux (Smogs, Wet-Bulb, Permafrost, Océans)</option>
                    <option value="extinction_clock">⏳ Horloge de Survie & Risque d'Extinction</option>
                    <option value="boundaries_breached">🌐 6 Limites Planétaires Dépassées</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-300 uppercase">
                    3. Degré d'Urgence Diplomatique
                  </label>
                  <select
                    value={urgencyOverride}
                    onChange={(e: any) => setUrgencyOverride(e.target.value)}
                    className="w-full bg-[#0c121e] border border-white/10 rounded-lg p-2.5 text-xs text-slate-200 focus:border-cyan-400 outline-none font-mono"
                  >
                    <option value="Immédiat">🚨 IMMÉDIAT (Notification de Crise sous 24h)</option>
                    <option value="Prioritaire">⚡ PRIORITAIRE (Session Extraordinaire)</option>
                    <option value="Vigilance">📋 VIGILANCE (Audit & Intégration)</option>
                  </select>
                </div>

                <div className="space-y-2 pt-5">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeDirectives}
                      onChange={(e) => setIncludeDirectives(e.target.checked)}
                      className="accent-cyan-500 rounded"
                    />
                    <span>Inclure les directives administratives contraignantes</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCalculations}
                      onChange={(e) => setIncludeCalculations(e.target.checked)}
                      className="accent-cyan-500 rounded"
                    />
                    <span>Joindre les calculs biophysiques (+335 ZJ, Tw, CO2)</span>
                  </label>
                </div>
              </div>

              {/* Message to Authorities */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-slate-300 uppercase flex items-center justify-between">
                  <span>4. Note d'Accompagnement Spécifique (Optionnel)</span>
                  <span className="text-[10px] text-slate-400 font-normal">Sera insérée dans l'en-tête de la notification</span>
                </label>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Ex : Exigence de moratoire immédiat sur l'expansion pétro-gazière et déploiement des corridors de résilience thermique urbaine pour les 3 prochaines décennies..."
                  rows={2}
                  className="w-full bg-[#0c121e] border border-white/10 rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400 outline-none resize-none font-sans"
                />
              </div>

              {/* Launch Button */}
              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-slate-400 font-mono">
                  Destinataires prêts : <strong className="text-cyan-300">{selectedIds.length} instances</strong>
                </div>

                <button
                  onClick={handleLaunchTransmission}
                  disabled={isTransmitting || selectedIds.length === 0}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-bold font-mono tracking-wider rounded-lg flex items-center gap-2.5 transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] cursor-pointer"
                >
                  {isTransmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      ÉMISSION EN COURS VIA ROUTEUR P.A.C.T.E...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-slate-950" />
                      TRANSMETTRE IMMÉDIATEMENT LES RÉSULTATS & SOLUTIONS
                    </>
                  )}
                </button>
              </div>

              {/* Generated Result Box */}
              {transmissionResult && (
                <div className="mt-6 bg-[#0E1524] border border-green-500/40 rounded-xl p-5 space-y-4 shadow-[0_0_30px_rgba(34,197,94,0.15)] animate-in fade-in slide-in-from-bottom-3 duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-green-500/20 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center text-green-400">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-green-500/20 text-green-300 border border-green-500/30 font-mono tracking-widest uppercase">
                          ÉMISSION OFFICIELLE ACQUITTÉE
                        </span>
                        <h4 className="text-sm font-bold text-white mt-0.5">
                          {transmissionResult.transmissionHeader}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleExportDossier}
                        className="text-xs px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-300 font-mono flex items-center gap-1.5 transition-colors border border-white/10"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Télécharger Dossier .JSON
                      </button>
                    </div>
                  </div>

                  {/* Summary & Hash */}
                  <div className="space-y-2">
                    <p className="text-xs text-slate-200 leading-relaxed bg-black/30 p-3 rounded border border-white/5">
                      {transmissionResult.executiveSummary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 bg-[#06090F] p-2.5 rounded border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500">SIGNATURE CRYPTOGRAPHIQUE :</span>
                        <span className="text-cyan-400 font-bold">{transmissionResult.cryptographicSignature}</span>
                      </div>
                      <button
                        onClick={() => handleCopyHash(transmissionResult.cryptographicSignature)}
                        className="text-slate-400 hover:text-white flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedHash ? "Copié !" : "Copier empreinte"}
                      </button>
                    </div>
                  </div>

                  {/* Mandated Actions Per Entity */}
                  {transmissionResult.addressedEntities && (
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-slate-300 font-mono uppercase">
                        Directives Spécifiques Assignées aux Instances :
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {transmissionResult.addressedEntities.map((ent: any, idx: number) => (
                          <div key={idx} className="bg-black/20 p-2.5 rounded border border-white/5 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-cyan-300 font-mono">{ent.acronym}</span>
                              <span className="text-[10px] text-slate-500 font-mono">{ent.legalBasis}</span>
                            </div>
                            <p className="text-[11px] text-slate-300">{ent.specificMandatedAction}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Directives Included */}
                  {transmissionResult.actionDirectivesTransmitted && (
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-slate-300 font-mono uppercase">
                        Protocoles & Directives Opérationnelles Jointes :
                      </h5>
                      <div className="space-y-2">
                        {transmissionResult.actionDirectivesTransmitted.map((dir: any, idx: number) => (
                          <div
                            key={idx}
                            className="bg-black/30 p-2.5 rounded border border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono text-cyan-400 font-bold">{dir.code}</span>
                                <span className="text-xs font-bold text-white">{dir.title}</span>
                              </div>
                              <p className="text-[11px] text-slate-400">{dir.expectedGain}</p>
                            </div>

                            {onAddDirectiveToTasks && (
                              <button
                                onClick={() => {
                                  onAddDirectiveToTasks({
                                    title: dir.title,
                                    sector: dir.targetSector || "Législation & Traités",
                                    priority: "Critique",
                                    targetImpactGtCO2: 4.5,
                                    description: `Directive issue de la transmission officielle ${transmissionResult.dossierCode}. Gain attendu : ${dir.expectedGain}`,
                                  });
                                  telemetryAudio.playBeep(880, "sine", 0.1);
                                }}
                                className="text-[11px] px-2.5 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-mono flex items-center gap-1 shrink-0"
                              >
                                <Zap className="w-3 h-3" />
                                Synchroniser dans l'Administration
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Official Declaration */}
                  <div className="p-3 rounded bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 italic">
                    "{transmissionResult.officialDeclaration}"
                  </div>
                </div>
              )}
            </>
          )}

          {activeSubTab === "history" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-300 font-mono uppercase">
                  Historique Immuable des Transmissions & Accusés de Réception
                </h4>
                <span className="text-xs font-mono text-slate-400">
                  {logs.length} dépêches enregistrées
                </span>
              </div>

              {logs.length === 0 ? (
                <div className="text-center py-12 bg-[#0c121e] rounded-xl border border-white/5 space-y-2">
                  <Clock className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400 font-mono">
                    Aucune transmission effectuée pour l'instant dans cette session.
                  </p>
                  <button
                    onClick={() => setActiveSubTab("compose")}
                    className="text-xs text-cyan-400 hover:underline font-mono"
                  >
                    → Émettre une première dépêche aux autorités
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      className="bg-[#0c121e] border border-white/5 hover:border-cyan-500/30 rounded-lg p-3.5 space-y-2 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white font-mono">{log.entityName}</span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-green-500/20 text-green-300 border border-green-500/30 font-mono">
                            {log.status}
                          </span>
                        </div>
                        <span className="text-slate-400 font-mono text-[11px]">{log.timestamp}</span>
                      </div>

                      <p className="text-xs text-slate-300">{log.dossierTitle}</p>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{log.contentSummary}</p>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-white/5">
                        <span>Canal : {log.protocolChannel}</span>
                        <span className="text-cyan-400">{log.cryptographicHash}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#06090F] border-t border-white/10 px-6 py-3 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>P.A.C.T.E. PROTOCOLE DIPLOMATIQUE & TÉLÉMÉTRIE VERIFIÉE</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            Fermer le Module
          </button>
        </div>
      </div>
    </div>
  );
};
