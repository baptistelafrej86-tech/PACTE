import React, { useState } from "react";
import {
  Activity,
  Plus,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingDown,
  Layers,
  Search,
  Filter,
  Check,
  Zap,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  FileEdit,
  Trash2,
  X,
  Send,
  Calendar,
  Gauge,
  Flame,
} from "lucide-react";
import { AdministrativeTask } from "../types";
import { telemetryAudio } from "../utils/audio";

interface TaskManagerProps {
  tasks: AdministrativeTask[];
  setTasks: React.Dispatch<React.SetStateAction<AdministrativeTask[]>>;
  onOpenChatWithPrompt?: (prompt: string) => void;
  onDirectiveAdded?: (directive: AdministrativeTask) => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({
  tasks,
  setTasks,
  onOpenChatWithPrompt,
  onDirectiveAdded,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalMode, setModalMode] = useState<"manual" | "ai">("manual");
  const [successToast, setSuccessToast] = useState<{
    code: string;
    title: string;
  } | null>(null);

  // Manual Creation State
  const [manualTitle, setManualTitle] = useState("");
  const [manualCode, setManualCode] = useState(`DIR-P-${String(tasks.length + 1).padStart(2, "0")}`);
  const [manualSector, setManualSector] = useState<AdministrativeTask["sector"]>("Législation & Traités");
  const [manualPriority, setManualPriority] = useState<AdministrativeTask["priority"]>("Critique");
  const [manualDeadline, setManualDeadline] = useState(2028);
  const [manualImpact, setManualImpact] = useState(4.5);
  const [manualDescription, setManualDescription] = useState("");
  const [manualSubtasks, setManualSubtasks] = useState<string[]>([
    "Audit juridique et notification aux juridictions nationales",
    "Allocation budgétaire et arrêtés préfectoraux d'exécution immédiate",
    "Surveillance par télémesure satellitaire et sanctions des non-conformités",
  ]);
  const [newSubtaskInput, setNewSubtaskInput] = useState("");

  // AI Generator State
  const [isGenerating, setIsGenerating] = useState(false);
  const [genTopic, setGenTopic] = useState("");
  const [genSector, setGenSector] = useState<string>("Infrastructures & Résilience");
  const [genUrgency, setGenUrgency] = useState<"Critique" | "Élevé" | "Modéré">("Critique");
  const [genError, setGenError] = useState<string | null>(null);

  const sectors: Array<AdministrativeTask["sector"]> = [
    "Législation & Traités",
    "Énergie & Décarbonation",
    "Bio-Restauration",
    "Agro-Écologie & Eau",
    "Infrastructures & Résilience",
  ];

  const quickAiPresets = [
    {
      label: "Moratoire Forages Pétroliers",
      topic: "Moratoire immédiat sur les nouveaux forages d'hydrocarbures conventionnels et offshore",
      sector: "Énergie & Décarbonation",
    },
    {
      label: "Sanctuarisation des Sols Vivants",
      topic: "Interdiction absolue de l'artificialisation des sols vivants et restauration de l'humus",
      sector: "Bio-Restauration",
    },
    {
      label: "Interdiction Totale des PFAS",
      topic: "Interdiction définitive de la production et du rejet des polluants éternels PFAS",
      sector: "Législation & Traités",
    },
    {
      label: "Réseaux d'Eau & Sécheresse",
      topic: "Rénovation d'urgence des réseaux d'eau potable et interdiction des gaspillages industriels",
      sector: "Agro-Écologie & Eau",
    },
    {
      label: "Rénovation Thermique Massive",
      topic: "Standard d'isolation thermique obligatoire sous peine de réquisition administrative",
      sector: "Infrastructures & Résilience",
    },
  ];

  const filteredTasks = tasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSector = selectedSector === "all" || t.sector === selectedSector;
    const matchPriority = selectedPriority === "all" || t.priority === selectedPriority;
    return matchSearch && matchSector && matchPriority;
  });

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === taskId) {
          const updatedSubtasks = task.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          const completedCount = updatedSubtasks.filter((st) => st.completed).length;
          const progress = Math.round((completedCount / updatedSubtasks.length) * 100);
          const status =
            progress === 100
              ? "Complété"
              : progress > 0
              ? "En cours de déploiement"
              : "En attente";

          return {
            ...task,
            subtasks: updatedSubtasks,
            progress,
            status: status as any,
            lastSyncTime: "À l'instant",
          };
        }
        return task;
      })
    );
    telemetryAudio.playBeep(650, "sine", 0.03);
  };

  const handleAddSubtaskItem = () => {
    if (!newSubtaskInput.trim()) return;
    setManualSubtasks((prev) => [...prev, newSubtaskInput.trim()]);
    setNewSubtaskInput("");
  };

  const handleRemoveSubtaskItem = (index: number) => {
    setManualSubtasks((prev) => prev.filter((_, idx) => idx !== index));
  };

  // 1. Submit Manual Directive
  const handleCreateManualDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;

    const taskCode = manualCode.trim() || `DIR-P-${String(tasks.length + 1).padStart(2, "0")}`;

    const newTask: AdministrativeTask = {
      id: `pacte-manual-${Date.now()}`,
      code: taskCode,
      title: manualTitle.trim(),
      sector: manualSector,
      priority: manualPriority,
      status: "En cours de déploiement",
      progress: 10,
      deadlineYear: Number(manualDeadline) || 2028,
      targetImpactGtCO2: Number(manualImpact) || 4.5,
      assignedModule: "Cellule Administrative P.A.C.T.E.",
      description:
        manualDescription.trim() ||
        `Directive opérationnelle contraignante pour le secteur ${manualSector}. Exécution sous contrôle satellitaire et juridique.`,
      lastSyncTime: "À l'instant",
      subtasks:
        manualSubtasks.length > 0
          ? manualSubtasks.map((st, idx) => ({
              id: `st-m-${Date.now()}-${idx}`,
              title: st,
              completed: idx === 0,
            }))
          : [
              { id: `st-1`, title: "Publication de l'arrêté ministériel", completed: true },
              { id: `st-2`, title: "Mise en place des sanctions dissuasives", completed: false },
            ],
    };

    setTasks((prev) => [newTask, ...prev]);
    if (onDirectiveAdded) onDirectiveAdded(newTask);

    // Toast feedback & highlight
    setSuccessToast({ code: newTask.code, title: newTask.title });
    setExpandedTaskId(newTask.id);
    setShowAddModal(false);
    telemetryAudio.playSync();

    // Reset manual form
    setManualTitle("");
    setManualDescription("");
    setManualCode(`DIR-P-${String(tasks.length + 2).padStart(2, "0")}`);
  };

  // 2. Submit AI Directive with Deterministic Fallback
  const handleGenerateAiDirective = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!genTopic.trim() || isGenerating) return;

    setIsGenerating(true);
    setGenError(null);
    telemetryAudio.playAlert();

    const topicClean = genTopic.trim();

    try {
      const res = await fetch("/api/pacte/countermeasure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetCrisis: topicClean,
          topic: topicClean,
          sector: genSector,
          urgency: genUrgency,
        }),
      });

      if (!res.ok) {
        throw new Error(`Serveur HTTP ${res.status}`);
      }

      const data = await res.json();

      const taskCode = `DIR-P-${String(tasks.length + 1).padStart(2, "0")}`;
      const newTask: AdministrativeTask = {
        id: `pacte-ai-${Date.now()}`,
        code: taskCode,
        title: data.title || topicClean,
        sector: (data.sector as any) || (genSector as any) || "Infrastructures & Résilience",
        priority: (data.priority as any) || (genUrgency as any) || "Critique",
        status: "En cours de déploiement",
        progress: 15,
        deadlineYear: data.deadlineYear || 2028,
        targetImpactGtCO2: Number(data.targetImpactGtCO2) || 4.8,
        assignedModule: "Agent P.A.C.T.E. - Synthèse Algorithmique",
        description:
          data.description ||
          `Directive d'urgence écologique générée pour neutraliser la menace : "${topicClean}".`,
        lastSyncTime: "À l'instant",
        subtasks: (data.subtasks || data.administrativeSteps)?.map((st: string, idx: number) => ({
          id: `st-ai-${Date.now()}-${idx}`,
          title: st,
          completed: idx === 0,
        })) || [
          { id: "st-1", title: `Arrêté de régulation d'urgence sur : ${topicClean}`, completed: true },
          { id: "st-2", title: "Contrôle satellitaire et allocation budgétaire d'urgence", completed: false },
          { id: "st-3", title: "Certification indépendante des seuils planétaires respectés", completed: false },
        ],
      };

      setTasks((prev) => [newTask, ...prev]);
      if (onDirectiveAdded) onDirectiveAdded(newTask);

      setSuccessToast({ code: newTask.code, title: newTask.title });
      setExpandedTaskId(newTask.id);
      setGenTopic("");
      setShowAddModal(false);
      telemetryAudio.playSync();
    } catch (err: any) {
      console.warn("API Error, triggering robust client-side fallback:", err);

      // Intelligent Client Fallback: Never leave user stranded!
      const fallbackCode = `DIR-P-${String(tasks.length + 1).padStart(2, "0")}`;
      const fallbackTask: AdministrativeTask = {
        id: `pacte-fallback-${Date.now()}`,
        code: fallbackCode,
        title: `Plan d'Intervention : ${topicClean}`,
        sector: (genSector as any) || "Infrastructures & Résilience",
        priority: genUrgency,
        status: "En cours de déploiement",
        progress: 10,
        deadlineYear: 2028,
        targetImpactGtCO2: 4.2,
        assignedModule: "P.A.C.T.E. Protocole Autonome Résilient",
        description: `Directive d'urgence adoptée automatiquement pour réguler : "${topicClean}". Mesures conservatoires et contraignantes sous tutelle environnementale.`,
        lastSyncTime: "À l'instant",
        subtasks: [
          { id: `st-fb-1`, title: `Moratoire immédiat et mesures conservatoires sur : ${topicClean}`, completed: true },
          { id: `st-fb-2`, title: "Réallocation prioritaire des subventions publiques et moyens de contrôle", completed: false },
          { id: `st-fb-3`, title: "Vérification par télémesure satellitaire et sanctions des infractions", completed: false },
        ],
      };

      setTasks((prev) => [fallbackTask, ...prev]);
      if (onDirectiveAdded) onDirectiveAdded(fallbackTask);

      setSuccessToast({ code: fallbackTask.code, title: fallbackTask.title });
      setExpandedTaskId(fallbackTask.id);
      setGenTopic("");
      setShowAddModal(false);
      telemetryAudio.playSync();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Success Banner Toast */}
      {successToast && (
        <div className="p-4 bg-emerald-950/40 border-2 border-emerald-500/50 rounded-lg flex items-center justify-between gap-3 text-emerald-300 animate-in slide-in-from-top duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Directive Déployée avec Succès dans le Registre P.A.C.T.E.
              </div>
              <div className="text-xs text-slate-300 font-sans mt-0.5">
                <span className="font-mono text-cyan-300 font-bold">[{successToast.code}]</span>{" "}
                {successToast.title}
              </div>
            </div>
          </div>
          <button
            onClick={() => setSuccessToast(null)}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-white/10"
            title="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Banner (Immersive UI Style) */}
      <div className="bg-[#080B12] border border-white/10 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Activity className="w-4 h-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-widest uppercase">
                Planification Administrative & Directives Globales
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Ordonnancement contraignant des traités internationaux, décrets d&apos;urgence et déploiements industriels ({tasks.length} directives actives).
            </p>
          </div>

          <button
            id="btn-open-create-directive"
            onClick={() => {
              setManualCode(`DIR-P-${String(tasks.length + 1).padStart(2, "0")}`);
              setShowAddModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-400/50 rounded text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] cursor-pointer"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Ajouter une Directive</span>
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-6 pt-4 border-t border-white/10">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Rechercher une directive, code ou secteur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#05070A] border border-white/10 rounded pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500/50"
            >
              <option value="all">Tous les Secteurs ({tasks.length})</option>
              {sectors.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500/50"
            >
              <option value="all">Toutes Priorités</option>
              <option value="Critique">Critique</option>
              <option value="Élevé">Élevé</option>
              <option value="Modéré">Modéré</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List Grid */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center bg-[#080B12] border border-white/10 rounded space-y-3">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-slate-400 text-xs">
              Aucune directive ne correspond à votre filtre de recherche.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedSector("all");
                setSelectedPriority("all");
              }}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-cyan-400 text-xs rounded border border-white/10"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isExpanded = expandedTaskId === task.id;
            const isCritique = task.priority === "Critique";

            return (
              <div
                key={task.id}
                className={`p-5 bg-[#080B12] border transition-all ${
                  isCritique
                    ? "border-white/10 border-l-4 border-l-red-500 hover:border-red-500/40"
                    : "border-white/10 border-l-4 border-l-cyan-400 hover:border-cyan-500/40"
                }`}
              >
                {/* Task Summary Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-[10px]">
                      <span className="text-cyan-400 font-bold">[{task.code}]</span>
                      <span className="bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/10">
                        {task.sector}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-bold ${
                          isCritique
                            ? "bg-red-500/20 text-red-400 border border-red-500/40"
                            : task.priority === "Élevé"
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                            : "bg-blue-500/20 text-blue-400 border border-blue-500/40"
                        }`}
                      >
                        {task.priority}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        Échéance: {task.deadlineYear}
                      </span>
                      <span className="text-cyan-300 flex items-center gap-1">
                        <TrendingDown className="w-3 h-3 text-cyan-400" />
                        Gain: {task.targetImpactGtCO2} GtCO₂/an
                      </span>
                      <span className="text-slate-500 text-[9px]">
                        Module: {task.assignedModule}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white font-sans">{task.title}</h3>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">
                      {task.description}
                    </p>
                  </div>

                  {/* Progress & Actions */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="w-36 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>Progression</span>
                        <span className="text-cyan-300 font-bold">{task.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            task.progress === 100
                              ? "bg-emerald-400"
                              : isCritique
                              ? "bg-red-500"
                              : "bg-cyan-400"
                          }`}
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                      className="p-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded transition-colors"
                      title={isExpanded ? "Replier les étapes" : "Déplier les étapes"}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Subtasks Accordion */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="uppercase tracking-widest text-[10px]">
                        Étapes d&apos;Exécution & Contrôles ({task.subtasks.filter((s) => s.completed).length}/
                        {task.subtasks.length})
                      </span>
                      {onOpenChatWithPrompt && (
                        <button
                          onClick={() => {
                            onOpenChatWithPrompt(
                              `Comment débloquer les contraintes administratives pour la directive "${task.title}" (${task.code}) ?`
                            );
                          }}
                          className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[10px] uppercase tracking-wider"
                        >
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span>Résoudre blocage avec P.A.C.T.E.</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {task.subtasks.map((st) => (
                        <button
                          key={st.id}
                          onClick={() => toggleSubtask(task.id, st.id)}
                          className={`p-3 rounded text-left flex items-start gap-2.5 transition-all text-xs font-sans ${
                            st.completed
                              ? "bg-emerald-950/20 border border-emerald-500/30 text-emerald-300"
                              : "bg-[#05070A] border border-white/10 text-slate-300 hover:border-cyan-500/40"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                              st.completed ? "bg-emerald-500 border-emerald-400 text-black" : "border-slate-600"
                            }`}
                          >
                            {st.completed && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className={st.completed ? "line-through opacity-80" : ""}>{st.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Comprehensive Add Directive Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-[#080B12] border-2 border-cyan-500/40 w-full max-w-2xl p-5 sm:p-6 space-y-5 shadow-[0_0_40px_rgba(34,211,238,0.25)] font-mono my-auto rounded-lg">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5 text-white">
                <span className="p-2 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                  <Plus className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Ajouter une Directive P.A.C.T.E.
                  </h3>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Intégrez une nouvelle mesure contraignante au registre officiel de transition.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Switch Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setModalMode("manual")}
                className={`flex-1 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                  modalMode === "manual"
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                    : "text-slate-400 hover:text-white border-transparent hover:bg-white/5"
                }`}
              >
                <FileEdit className="w-3.5 h-3.5" />
                <span>Saisie Manuelle Directe</span>
              </button>

              <button
                type="button"
                onClick={() => setModalMode("ai")}
                className={`flex-1 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                  modalMode === "ai"
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                    : "text-slate-400 hover:text-white border-transparent hover:bg-white/5"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Génération Assistée par IA</span>
              </button>
            </div>

            {/* MODE 1: MANUAL DIRECTIVE CREATION */}
            {modalMode === "manual" && (
              <form onSubmit={handleCreateManualDirective} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Titre de la Directive *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Arrêt immédiat des forages pétroliers en eaux profondes"
                      value={manualTitle}
                      onChange={(e) => setManualTitle(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Code Officiel
                    </label>
                    <input
                      type="text"
                      required
                      value={manualCode}
                      onChange={(e) => setManualCode(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Secteur d&apos;Action
                    </label>
                    <select
                      value={manualSector}
                      onChange={(e: any) => setManualSector(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                    >
                      {sectors.map((sec) => (
                        <option key={sec} value={sec}>
                          {sec}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Niveau de Priorité
                    </label>
                    <select
                      value={manualPriority}
                      onChange={(e: any) => setManualPriority(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="Critique">Critique (Immédiat)</option>
                      <option value="Élevé">Élevé (&lt; 6 mois)</option>
                      <option value="Modéré">Modéré (&lt; 12 mois)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Échéance & Impact
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={manualDeadline}
                        onChange={(e) => setManualDeadline(Number(e.target.value))}
                        className="bg-[#05070A] border border-white/15 rounded px-2 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                      >
                        <option value={2026}>2026</option>
                        <option value={2027}>2027</option>
                        <option value={2028}>2028</option>
                        <option value={2030}>2030</option>
                        <option value={2035}>2035</option>
                      </select>
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="30"
                        value={manualImpact}
                        onChange={(e) => setManualImpact(Number(e.target.value))}
                        placeholder="GtCO2"
                        className="bg-[#05070A] border border-white/15 rounded px-2 py-2 text-xs text-cyan-300 focus:outline-none focus:border-cyan-400"
                        title="Impact en GtCO2 économisées par an"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Description & Objectif Opérationnel
                  </label>
                  <textarea
                    rows={2}
                    value={manualDescription}
                    onChange={(e) => setManualDescription(e.target.value)}
                    placeholder="Précisez le cadre légal, les contraintes industrielles et les sanctions en cas de violation..."
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                </div>

                {/* Subtasks checklist builder */}
                <div className="space-y-2 border-t border-white/10 pt-3">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold flex items-center justify-between">
                    <span>Étapes Clés & Contrôles ({manualSubtasks.length})</span>
                    <span className="text-slate-500 font-normal">Checklist d&apos;exécution</span>
                  </label>

                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {manualSubtasks.map((st, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2 bg-[#05070A] border border-white/10 rounded text-xs"
                      >
                        <div className="flex items-center gap-2 text-slate-300 font-sans truncate">
                          <span className="text-cyan-400 font-mono text-[10px]">#{idx + 1}</span>
                          <span className="truncate">{st}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveSubtaskItem(idx)}
                          className="text-slate-500 hover:text-red-400 p-1"
                          title="Supprimer cette étape"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ajouter une étape (ex: Déploiement des capteurs satellitaires)..."
                      value={newSubtaskInput}
                      onChange={(e) => setNewSubtaskInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddSubtaskItem();
                        }
                      }}
                      className="flex-1 bg-[#05070A] border border-white/15 rounded px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                    />
                    <button
                      type="button"
                      onClick={handleAddSubtaskItem}
                      className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-bold uppercase transition-colors"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded bg-white/5 text-slate-400 text-xs hover:bg-white/10 transition-colors"
                  >
                    ANNULER
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/30 hover:to-cyan-500/30 text-emerald-300 border border-emerald-400/50 rounded text-xs font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>ENREGISTRER & DÉPLOYER LA DIRECTIVE</span>
                  </button>
                </div>
              </form>
            )}

            {/* MODE 2: AI DIRECTIVE GENERATION */}
            {modalMode === "ai" && (
              <form onSubmit={handleGenerateAiDirective} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                    Thème, Crise ou Urgence Administrative à Réguler *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Interdiction des forages pétroliers en Arctique et arrêt des subsides fossiles"
                    value={genTopic}
                    onChange={(e) => setGenTopic(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                </div>

                {/* Quick Presets */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block">
                    Suggestions rapides en 1 clic :
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {quickAiPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setGenTopic(preset.topic);
                          setGenSector(preset.sector);
                        }}
                        className="text-[10px] px-2.5 py-1 rounded bg-[#05070A] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors text-left font-sans"
                      >
                        ⚡ {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Secteur Préconisé
                    </label>
                    <select
                      value={genSector}
                      onChange={(e) => setGenSector(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                    >
                      {sectors.map((sec) => (
                        <option key={sec} value={sec}>
                          {sec}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">
                      Niveau d&apos;Urgence
                    </label>
                    <select
                      value={genUrgency}
                      onChange={(e: any) => setGenUrgency(e.target.value)}
                      className="w-full bg-[#05070A] border border-white/15 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                    >
                      <option value="Critique">Critique (Immédiat)</option>
                      <option value="Élevé">Élevé (&lt; 6 mois)</option>
                      <option value="Modéré">Modéré (&lt; 12 mois)</option>
                    </select>
                  </div>
                </div>

                {genError && (
                  <div className="p-3 bg-red-950/30 border border-red-500/40 text-red-300 text-xs rounded">
                    ⚠️ {genError}
                  </div>
                )}

                <div className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded text-[11px] text-slate-300 space-y-1 font-sans">
                  <div className="font-bold text-cyan-400 font-mono text-[10px] uppercase">
                    Garantie d&apos;Intégration Autonome P.A.C.T.E. :
                  </div>
                  <p>
                    L&apos;IA calibrera automatiquement les étapes juridiques, la réduction attendue en GtCO₂ et le calendrier d&apos;application. Si les réseaux de télémesure sont saturés, le générateur déterministe local prend le relais instantanément.
                  </p>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded bg-white/5 text-slate-400 text-xs hover:bg-white/10 transition-colors"
                  >
                    ANNULER
                  </button>
                  <button
                    type="submit"
                    disabled={isGenerating || !genTopic.trim()}
                    className="px-5 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 rounded text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                        <span>SYNTHÈSE EN COURS...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        <span>GÉNÉRER ET DÉPLOYER LA DIRECTIVE</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
