import React, { useState, useRef, useEffect } from "react";
import Markdown from "react-markdown";
import {
  BrainCircuit,
  Send,
  Sparkles,
  MapPin,
  FileSpreadsheet,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Volume2,
  VolumeX,
  FileText,
  Activity,
  PlusCircle,
  Layers,
  Cpu,
  Globe2,
} from "lucide-react";
import { AdministrativeTask, UserReportSubmission } from "../types";
import { telemetryAudio } from "../utils/audio";
import { SwissAlliesCoordinationView } from "./SwissAlliesCoordinationView";

interface AgentExchangeHubProps {
  onAddDirectiveToTasks: (directive: {
    title: string;
    sector: string;
    priority: "Critique" | "Élevé" | "Modéré";
    targetImpactGtCO2: number;
    description: string;
    subtasks?: string[];
  }) => void;
  telemetryContext: any;
  onUpdateInactionLevel: (newLevel: number) => void;
  onOpenTransmissionModal?: () => void;
  onOpenChatWithPrompt?: (prompt: string) => void;
}

interface ExchangeMessage {
  id: string;
  sender: "user" | "agent";
  text: string;
  timestamp: string;
  analysis?: {
    keyInsight?: string;
    followUpQuestion?: string;
    recommendedAction?: string;
    planetaryImpactRating?: string;
  };
}

export const AgentExchangeHub: React.FC<AgentExchangeHubProps> = ({
  onAddDirectiveToTasks,
  telemetryContext,
  onUpdateInactionLevel,
  onOpenTransmissionModal,
  onOpenChatWithPrompt,
}) => {
  const [activeSubMode, setActiveSubMode] = useState<
    "dialogue" | "report" | "diagnostic" | "allies"
  >("dialogue");

  // Territory / Profile config
  const [userTerritory, setUserTerritory] = useState<string>("Collectivité / Entreprise / Territoire Européen");

  // Dialogue state
  const [messages, setMessages] = useState<ExchangeMessage[]>([
    {
      id: "init-agent",
      sender: "agent",
      text: "Salutations. Je suis l'**Agent Gemini P.A.C.T.E.**, le canal d'échange cognitif direct entre l'humanité et le plan de sauvegarde planétaire.\n\nJe suis programmé pour recueillir vos informations de terrain, auditer vos contraintes locales, débloquer les verrous administratifs et vous prescrire des contre-mesures chirurgicales.\n\nQuel domaine ou situation territoriale souhaitez-vous me transmettre ?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      analysis: {
        keyInsight: "Canal d'échange bidirectionnel ouvert avec l'Agent Gemini 3.7 Flash.",
        followUpQuestion: "De quelle région, collectivité ou secteur d'activité êtes-vous le relais ?",
        recommendedAction: "Renseignez votre territoire pour calibrer la précision des contre-mesures.",
        planetaryImpactRating: "Systémique",
      },
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Field Report State
  const [reportTitle, setReportTitle] = useState("");
  const [reportLocation, setReportLocation] = useState("");
  const [reportCategory, setReportCategory] = useState<UserReportSubmission["category"]>("Énergie");
  const [reportObservation, setReportObservation] = useState("");
  const [reportUrgency, setReportUrgency] = useState<UserReportSubmission["urgencyLevel"]>("Élevé");
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportSuccessFeedback, setReportSuccessFeedback] = useState<any | null>(null);
  const [submittedReportsList, setSubmittedReportsList] = useState<UserReportSubmission[]>([
    {
      id: "rep-01",
      title: "Surconsommation d'énergie fossile dans la flotte municipale",
      location: "Bassin Industriel Nord",
      category: "Énergie",
      observation: "Absence de plan d'électrification des transports lourds, inertie budgétaire.",
      urgencyLevel: "Élevé",
      status: "Analysé par P.A.C.T.E.",
      submittedAt: "Hier, 14:32",
      aiFeedback: "Directive PACTE-DIR-04 générée pour imposer le rétrofit immédiat.",
      generatedDirectiveCode: "PACTE-DIR-04",
    },
  ]);

  // Diagnostic State
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<{ [key: string]: number }>({});
  const [diagnosticCompleted, setDiagnosticCompleted] = useState(false);

  const DIAGNOSTIC_QUESTIONS = [
    {
      id: "q1",
      title: "1. Mix Énergétique & Décarbonation",
      subtitle: "Quelle est la part des énergies fossiles dans votre structure / territoire ?",
      options: [
        { label: "< 20% (Fortement renouvelable / décarboné)", score: 15, comment: "Excellente trajectoire de résilience" },
        { label: "20% à 50% (Transition amorcée mais lente)", score: 45, comment: "Vulnérabilité moyenne face aux chocs d'approvisionnement" },
        { label: "> 50% (Dépendance critique aux hydrocarbures)", score: 85, comment: "Urgence vitale de sevrage énergétique" },
      ],
    },
    {
      id: "q2",
      title: "2. Inertie Administrative & Décisionnelle",
      subtitle: "Quel est le délai moyen pour valider un projet écologique majeur ?",
      options: [
        { label: "< 6 mois (Gouvernance agile et prioritaire)", score: 10, comment: "Alignement optimal avec les exigences P.A.C.T.E." },
        { label: "6 mois à 2 ans (Lourdeurs procédurales)", score: 50, comment: "Inertie administrative consommant des années de répit" },
        { label: "> 2 ans ou blocages récurrents", score: 90, comment: "Point de blocage systémique nécessitant une directive d'urgence" },
      ],
    },
    {
      id: "q3",
      title: "3. Gestion de l'Eau & Bio-Restauration",
      subtitle: "Existe-t-il un plan de sanctuarisation hydrique et de restauration des sols ?",
      options: [
        { label: "Oui, sanctuarisation stricte et végétalisation active", score: 20, comment: "Préservation des puits de carbone locaux" },
        { label: "Partiel, quelques mesures sans contrainte légale", score: 55, comment: "Risque élevé d'assèchement et d'érosion" },
        { label: "Aucun plan ou artificialisation continue des sols", score: 95, comment: "Accélération locale de l'effondrement biotique" },
      ],
    },
    {
      id: "q4",
      title: "4. Préparation aux Chocs Climatiques Extrêmes",
      subtitle: "Quel est le niveau de résilience face aux canicules > 45°C ou inondations centennales ?",
      options: [
        { label: "Infrastructures adaptées, plans d'évacuation et stocks stratégiques", score: 15, comment: "Protection élevée des populations" },
        { label: "Systèmes d'alerte existants mais infrastructures vulnérables", score: 50, comment: "Dégâts matériels et sanitaires probables" },
        { label: "Impréparation totale, aucune marge de sécurité", score: 90, comment: "Rupture de continuité territoriale imminente" },
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle Exchange Submit
  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ExchangeMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);
    telemetryAudio.playBeep(640, "sine", 0.05);

    try {
      const res = await fetch("/api/pacte/agent/exchange", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: textToSend.trim(),
          territoryContext: userTerritory,
          currentMetrics: telemetryContext,
          exchangeMode: "Dialogue & Audit Collaboratif",
          dialogueHistory: messages.slice(-4).map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      if (!res.ok) throw new Error("Échec de la réponse de l'Agent Gemini.");

      const data = await res.json();

      const agentMsg: ExchangeMessage = {
        id: `agent-${Date.now()}`,
        sender: "agent",
        text: data.reply || "Transmission P.A.C.T.E. traitée avec succès.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        analysis: {
          keyInsight: data.keyInsight,
          followUpQuestion: data.followUpQuestion,
          recommendedAction: data.recommendedAction,
          planetaryImpactRating: data.planetaryImpactRating || "Modéré",
        },
      };

      setMessages((prev) => [...prev, agentMsg]);
      telemetryAudio.playBeep(880, "sine", 0.08);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "agent",
          text: "⚠️ **Interférence Télémétrique** : Le modèle Gemini 3.7 Flash recalibre ses vecteurs de dialogue. Réitérez votre transmission.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Field Report Submission
  const handleSubmitFieldReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim() || !reportObservation.trim() || isSubmittingReport) return;

    setIsSubmittingReport(true);
    setReportSuccessFeedback(null);
    telemetryAudio.playBeep(520, "sine", 0.06);

    try {
      const payload = {
        report: {
          title: reportTitle,
          location: reportLocation || userTerritory,
          category: reportCategory,
          observation: reportObservation,
          urgencyLevel: reportUrgency,
        },
      };

      const res = await fetch("/api/pacte/agent/ingest-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Échec du dépôt du rapport.");

      const data = await res.json();
      setReportSuccessFeedback(data);

      const newSubmission: UserReportSubmission = {
        id: `rep-${Date.now()}`,
        title: reportTitle,
        location: reportLocation || userTerritory,
        category: reportCategory,
        observation: reportObservation,
        urgencyLevel: reportUrgency,
        status: "Directive Générée",
        submittedAt: "À l'instant",
        aiFeedback: data.feedbackToUser || data.diagnostic,
        generatedDirectiveCode: `PACTE-${Math.floor(100 + Math.random() * 900)}`,
      };

      setSubmittedReportsList((prev) => [newSubmission, ...prev]);

      // If directive generated, offer to add to task manager
      if (data.generatedDirective) {
        onAddDirectiveToTasks({
          title: data.generatedDirective.title || reportTitle,
          sector: data.generatedDirective.sector || "Infrastructures & Résilience",
          priority: data.generatedDirective.priority === "Critique" ? "Critique" : "Élevé",
          targetImpactGtCO2: data.generatedDirective.targetImpactGtCO2 || 3.8,
          description: data.generatedDirective.description || reportObservation,
          subtasks: data.generatedDirective.subtasks,
        });
      }

      telemetryAudio.playSync();
      // Reset form
      setReportTitle("");
      setReportObservation("");
    } catch (err: any) {
      console.error(err);
      alert("Erreur lors de la transmission du rapport : " + err?.message);
    } finally {
      setIsSubmittingReport(false);
    }
  };

  // Handle Diagnostic Calculation
  const handleSelectDiagnosticOption = (questionId: string, score: number) => {
    telemetryAudio.playBeep(700, "sine", 0.03);
    const updated = { ...diagnosticAnswers, [questionId]: score };
    setDiagnosticAnswers(updated);

    if (Object.keys(updated).length === DIAGNOSTIC_QUESTIONS.length) {
      const values: number[] = Object.values(updated);
      const avg = Math.round(
        values.reduce((a: number, b: number) => a + b, 0) / DIAGNOSTIC_QUESTIONS.length
      );
      setDiagnosticCompleted(true);
      onUpdateInactionLevel(avg);
      telemetryAudio.playSync();
    }
  };

  const speakText = (id: string, text: string) => {
    if (!("speechSynthesis" in window)) return;

    if (speakingMessageId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "fr-FR";
    utterance.rate = 1.05;

    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    setSpeakingMessageId(id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Top Banner (Immersive UI Style) */}
      <div className="bg-[#080B12] border border-white/10 p-5 space-y-4 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.3)]">
                <BrainCircuit className="w-4 h-4" />
              </span>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-widest uppercase flex items-center gap-2">
                Agent Gemini P.A.C.T.E. // Hub d&apos;Échange & Transmission
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Plateforme bilatérale propulsée par <span className="text-cyan-300 font-mono font-bold">Gemini 3.7 Flash</span>. Échangez en temps réel, transmettez vos alertes territoriales et recevez des directives stratégiques calibrées.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Territory input */}
            <div className="flex items-center gap-1.5 bg-[#05070A] border border-white/10 px-3 py-1.5 rounded text-xs">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="text-[10px] text-slate-500 uppercase">Territoire :</span>
              <input
                type="text"
                value={userTerritory}
                onChange={(e) => setUserTerritory(e.target.value)}
                placeholder="Ex: Île-de-France, Lyon Métropole, Entreprise X..."
                className="bg-transparent text-white text-xs focus:outline-none w-44 sm:w-56 font-sans"
              />
            </div>

            {/* Neural State Badge */}
            <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 px-3 py-1.5 rounded text-[10px] uppercase tracking-wider text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span>LIAISON GEMINI ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Sub-mode Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            <button
              id="agent-tab-dialogue"
              onClick={() => {
                telemetryAudio.playBeep(700, "sine", 0.04);
                setActiveSubMode("dialogue");
              }}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] font-bold transition-all flex items-center gap-2 border ${
                activeSubMode === "dialogue"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Dialogue & Conseils Stratégiques</span>
            </button>

            <button
              id="agent-tab-report"
              onClick={() => {
                telemetryAudio.playBeep(700, "sine", 0.04);
                setActiveSubMode("report");
              }}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] font-bold transition-all flex items-center gap-2 border ${
                activeSubMode === "report"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Transmission de Rapport & Télémesure</span>
            </button>

            <button
              id="agent-tab-diagnostic"
              onClick={() => {
                telemetryAudio.playBeep(700, "sine", 0.04);
                setActiveSubMode("diagnostic");
              }}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] font-bold transition-all flex items-center gap-2 border ${
                activeSubMode === "diagnostic"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5"
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Audit & Diagnostic d&apos;Inaction</span>
            </button>

            <button
              id="agent-tab-allies"
              onClick={() => {
                telemetryAudio.playBeep(780, "sine", 0.04);
                setActiveSubMode("allies");
              }}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] font-bold transition-all flex items-center gap-2 border ${
                activeSubMode === "allies"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5"
              }`}
            >
              <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Coordination des Alliés (Suisse & Voisins)</span>
            </button>
          </div>

          {onOpenTransmissionModal && (
            <button
              id="agent-btn-transmit-instances"
              onClick={() => {
                telemetryAudio.playBeep(920, "sine", 0.08);
                onOpenTransmissionModal();
              }}
              className="px-3.5 py-1.5 rounded bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-[11px] font-mono tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.3)] transition-all shrink-0 cursor-pointer"
              title="Transmettre d'urgence ces rapports et solutions aux autorités décisionnaires"
            >
              <Send className="w-3.5 h-3.5 text-slate-950" />
              <span>Routage Direct aux Instances</span>
            </button>
          )}
        </div>
      </div>

      {/* SUBMODE 1: DIALOGUE & INVESTIGATION */}
      {activeSubMode === "dialogue" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Chat Stream */}
          <div className="lg:col-span-3 bg-[#080B12] border border-white/10 rounded flex flex-col h-[600px] overflow-hidden shadow-2xl">
            {/* Message History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs scrollbar-thin">
              {messages.map((msg) => {
                const isAgent = msg.sender === "agent";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isAgent ? "items-start" : "items-end"} space-y-1.5`}
                  >
                    <div className="flex items-center gap-2 px-1 text-[10px] font-mono text-slate-500">
                      <span>{isAgent ? "AGENT GEMINI P.A.C.T.E." : "HUMAIN / DÉLÉGUÉ"}</span>
                      <span>&bull;</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div
                      className={`p-4 rounded-lg max-w-[92%] leading-relaxed ${
                        isAgent
                          ? "bg-[#05070A] border border-cyan-500/30 text-slate-200 shadow-[0_0_15px_rgba(34,211,238,0.05)]"
                          : "bg-cyan-500/20 border border-cyan-400/40 text-cyan-100"
                      }`}
                    >
                      <div className="markdown-body space-y-2 prose prose-invert max-w-none text-xs sm:text-sm">
                        <Markdown>{msg.text}</Markdown>
                      </div>

                      {/* Structured Analysis Cards if present */}
                      {isAgent && msg.analysis && (
                        <div className="mt-3.5 pt-3 border-t border-white/10 space-y-2.5 font-mono text-[11px]">
                          {msg.analysis.keyInsight && (
                            <div className="p-2 bg-cyan-950/30 border border-cyan-500/30 rounded text-cyan-300 flex items-start gap-2">
                              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold text-[9px] uppercase tracking-wider block text-cyan-400">
                                  Synthèse Cognitive :
                                </span>
                                <span className="font-sans text-slate-300">{msg.analysis.keyInsight}</span>
                              </div>
                            </div>
                          )}

                          {msg.analysis.recommendedAction && (
                            <div className="p-2.5 bg-emerald-950/20 border border-emerald-500/30 rounded text-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <span className="font-bold text-[9px] uppercase tracking-wider block text-emerald-400">
                                  Contre-Mesure Immédiate Prescrite :
                                </span>
                                <span className="font-sans text-slate-300 text-xs">{msg.analysis.recommendedAction}</span>
                              </div>
                              <button
                                onClick={() => {
                                  onAddDirectiveToTasks({
                                    title: msg.analysis?.recommendedAction || "Action issue du dialogue",
                                    sector: "Infrastructures & Résilience",
                                    priority: "Critique",
                                    targetImpactGtCO2: 3.5,
                                    description: `Prescrite par l'Agent Gemini lors du dialogue. Territoire : ${userTerritory}.`,
                                  });
                                  telemetryAudio.playSync();
                                }}
                                className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 rounded text-[10px] uppercase font-bold tracking-wider shrink-0 flex items-center gap-1 transition-colors"
                              >
                                <PlusCircle className="w-3 h-3" />
                                <span>Ajouter Directive</span>
                              </button>
                            </div>
                          )}

                          {msg.analysis.followUpQuestion && (
                            <div className="p-2 bg-amber-950/20 border border-amber-500/30 rounded text-amber-300 flex items-start gap-2">
                              <HelpCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <span className="font-bold text-[9px] uppercase tracking-wider block text-amber-400">
                                  Question d&apos;Investigation P.A.C.T.E. :
                                </span>
                                <span className="font-sans text-slate-300">{msg.analysis.followUpQuestion}</span>
                                <button
                                  onClick={() => handleSendMessage(undefined, msg.analysis?.followUpQuestion || "")}
                                  className="mt-1.5 text-[9px] uppercase tracking-wider text-cyan-400 hover:text-cyan-300 underline font-mono flex items-center gap-1"
                                >
                                  <span>Répondre à cette question</span>
                                  <ArrowRight className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* TTS speaker button */}
                      {isAgent && (
                        <div className="mt-2 flex justify-end">
                          <button
                            onClick={() => speakText(msg.id, msg.text)}
                            className="p-1 rounded text-slate-500 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                            title="Synthèse vocale"
                          >
                            {speakingMessageId === msg.id ? (
                              <VolumeX className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-3 p-3 bg-[#05070A] border border-cyan-500/30 rounded text-cyan-300 font-mono text-xs w-fit">
                  <div className="w-3.5 h-3.5 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                  <span>GEMINI 3.7 FLASH // TRAITEMENT ALGORITHMIQUE DES DONNÉES...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => handleSendMessage(e)}
              className="p-3 bg-[#05070A] border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ex: Nous constatons une résistance politique au plan de décarbonation de notre réseau de chaleur..."
                className="flex-1 bg-[#080B12] border border-white/10 rounded px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
              />

              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-4 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 rounded text-xs font-bold tracking-widest uppercase flex items-center gap-1.5 disabled:opacity-50 transition-all shadow-[0_0_12px_rgba(34,211,238,0.2)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">TRANSMETTRE</span>
              </button>
            </form>
          </div>

          {/* Side Investigation Prompts & Matrix */}
          <div className="space-y-4">
            <div className="bg-[#080B12] border border-white/10 p-4 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                Protocoles d&apos;Investigation Rapides
              </h3>
              <p className="text-[11px] text-slate-400 font-sans">
                Activez ces requêtes d&apos;échange standardisées pour interroger l&apos;Agent Gemini :
              </p>

              <div className="space-y-2">
                {[
                  {
                    title: "Bilan Énergétique Territorial",
                    prompt: "Évalue notre mix énergétique territorial et liste les 3 mesures prioritaires à déployer en moins de 12 mois.",
                  },
                  {
                    title: "Désamorçage de l'Inertie Administrative",
                    prompt: "Quels mécanismes juridiques et administratifs permettent de contourner les blocages pour accélérer la transition écologique ?",
                  },
                  {
                    title: "Audit de Résilience Hydrique",
                    prompt: "Comment sanctuariser les réserves en eau potable et l'irrigation agricole face aux sécheresses à répétition ?",
                  },
                  {
                    title: "Arguments pour Décideurs Sceptiques",
                    prompt: "Donne-moi les 4 équations économiques et données du GIEC pour convaincre un conseil d'administration ou une assemblée d'agir immédiatement.",
                  },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(undefined, item.prompt)}
                    className="w-full text-left p-2.5 bg-[#05070A] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 rounded text-xs transition-all group"
                  >
                    <div className="font-bold text-slate-200 group-hover:text-cyan-300 flex items-center justify-between">
                      <span>{item.title}</span>
                      <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#080B12] border border-white/10 space-y-2 text-[11px] text-slate-400">
              <div className="font-bold text-cyan-400 flex items-center gap-1.5 uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Garantie de Traitement P.A.C.T.E.
              </div>
              <p className="font-sans leading-relaxed">
                Toutes les informations transmises à l&apos;Agent Gemini sont croisées avec les 9 limites planétaires et réinjectées dans l&apos;estimation mathématique du temps de survie humain restant.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBMODE 2: REPORT SUBMISSION & FIELD TELEMETRY */}
      {activeSubMode === "report" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Submission Form */}
          <div className="bg-[#080B12] border border-white/10 p-5 space-y-4 shadow-2xl">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
                Déposer un Rapport de Terrain ou une Télémesure
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Transmettez une anomalie environnementale, un projet écocide ou un gisement de décarbonation. L&apos;Agent Gemini P.A.C.T.E. générera automatiquement la directive administrative correspondante.
              </p>
            </div>

            <form onSubmit={handleSubmitFieldReport} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] uppercase text-slate-400 font-bold">Titre de l&apos;Observation / Rapport :</label>
                <input
                  type="text"
                  required
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder="Ex: Artificialisation de 40 hectares de zones humides pour zone logistique"
                  className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-slate-400 font-bold">Localisation :</label>
                  <input
                    type="text"
                    value={reportLocation}
                    onChange={(e) => setReportLocation(e.target.value)}
                    placeholder={userTerritory}
                    className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-sans"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-slate-400 font-bold">Catégorie :</label>
                  <select
                    value={reportCategory}
                    onChange={(e: any) => setReportCategory(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Énergie">Énergie & Carbone</option>
                    <option value="Biodiversité">Biodiversité & Sols</option>
                    <option value="Eau">Ressources en Eau</option>
                    <option value="Pollution">Pollution & Plastiques</option>
                    <option value="Inertie Administrative">Inertie Administrative</option>
                    <option value="Initiative Citoyenne">Initiative Citoyenne</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-slate-400 font-bold">Niveau d&apos;Urgence :</label>
                  <select
                    value={reportUrgency}
                    onChange={(e: any) => setReportUrgency(e.target.value)}
                    className="w-full bg-[#05070A] border border-white/10 rounded px-3 py-2 text-xs text-amber-400 font-bold focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Critique">Critique (Immédiat)</option>
                    <option value="Élevé">Élevé (&lt; 3 mois)</option>
                    <option value="Modéré">Modéré</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase text-slate-400 font-bold">
                  Observation Détaillée, Données Chiffrées ou Bloquages :
                </label>
                <textarea
                  rows={4}
                  required
                  value={reportObservation}
                  onChange={(e) => setReportObservation(e.target.value)}
                  placeholder="Décrivez précisément les faits, les acteurs impliqués, les volumes d'émissions ou les atteintes aux écosystèmes..."
                  className="w-full bg-[#05070A] border border-white/10 rounded p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingReport || !reportTitle.trim() || !reportObservation.trim()}
                className="w-full py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 rounded text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]"
              >
                {isSubmittingReport ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                    <span>INGESTION ET CALCUL PAR L&apos;AGENT GEMINI...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SOUMETTRE ET GÉNÉRER DIRECTIVE P.A.C.T.E.</span>
                  </>
                )}
              </button>
            </form>

            {/* Success Feedback Display */}
            {reportSuccessFeedback && (
              <div className="p-4 bg-[#05070A] border border-emerald-500/40 rounded space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Rapport Ingesté avec Succès // Directive Émise</span>
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {reportSuccessFeedback.feedbackToUser || reportSuccessFeedback.diagnostic}
                </p>
                {reportSuccessFeedback.generatedDirective && (
                  <div className="p-2.5 bg-emerald-950/30 border border-emerald-500/30 rounded text-xs space-y-1">
                    <span className="text-[10px] text-emerald-400 uppercase font-bold block">
                      Directive Déployée dans le Gestionnaire Administratif :
                    </span>
                    <div className="font-bold text-white">{reportSuccessFeedback.generatedDirective.title}</div>
                    <div className="text-[11px] text-slate-300">
                      Impact prévisionnel : {reportSuccessFeedback.generatedDirective.targetImpactGtCO2} GtCO2/an
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* List of Ingested Reports */}
          <div className="bg-[#080B12] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest">
                Archives des Rapports Utilisateurs Ingestés ({submittedReportsList.length})
              </h3>
              <span className="text-[10px] text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-500/30">
                BASE SYNCHRONISÉE
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {submittedReportsList.map((rep) => (
                <div
                  key={rep.id}
                  className="p-3.5 bg-[#05070A] border border-white/10 hover:border-cyan-500/40 rounded space-y-2 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] px-1.5 py-0.5 bg-white/5 text-cyan-300 rounded border border-white/10 uppercase tracking-widest">
                      {rep.category}
                    </span>
                    <span className="text-[9px] text-slate-500">{rep.submittedAt}</span>
                  </div>

                  <h4 className="text-xs font-bold text-white font-sans">{rep.title}</h4>
                  <p className="text-xs text-slate-400 font-sans line-clamp-2">{rep.observation}</p>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px]">
                    <span className="text-cyan-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {rep.status}
                    </span>
                    {rep.generatedDirectiveCode && (
                      <span className="text-emerald-400 font-mono font-bold">
                        {rep.generatedDirectiveCode}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBMODE 3: INACTION AUDIT & DIAGNOSTIC */}
      {activeSubMode === "diagnostic" && (
        <div className="bg-[#080B12] border border-white/10 p-6 space-y-6 shadow-2xl">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              Audit d&apos;Inaction & Diagnostic Territorial P.A.C.T.E.
            </h3>
            <p className="text-xs text-slate-400 font-sans">
              Répondez à ces 4 questions fondamentales. L&apos;Agent P.A.C.T.E. recalculera en direct votre indice d&apos;inaction et l&apos;impact sur le nombre de générations humaines restantes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DIAGNOSTIC_QUESTIONS.map((q) => {
              const selectedScore = diagnosticAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 bg-[#05070A] border border-white/10 rounded space-y-3"
                >
                  <div>
                    <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">{q.title}</h4>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">{q.subtitle}</p>
                  </div>

                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = selectedScore === opt.score;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelectDiagnosticOption(q.id, opt.score)}
                          className={`w-full text-left p-2.5 rounded text-xs transition-all flex items-start gap-2 border font-sans ${
                            isSelected
                              ? "bg-cyan-500/20 text-cyan-100 border-cyan-400/60 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                              : "bg-[#080B12] text-slate-300 border-white/10 hover:border-white/20 hover:bg-white/5"
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full border shrink-0 mt-0.5 flex items-center justify-center text-[9px] ${
                              isSelected
                                ? "border-cyan-400 bg-cyan-400 text-slate-950 font-bold"
                                : "border-slate-600 text-transparent"
                            }`}
                          >
                            ✓
                          </span>
                          <div>
                            <div className="font-medium">{opt.label}</div>
                            {isSelected && (
                              <div className="text-[10px] text-cyan-300 mt-1 font-mono">
                                Impact : {opt.comment} (Facteur : {opt.score}%)
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {diagnosticCompleted && (
            <div className="p-5 bg-gradient-to-r from-cyan-950/30 to-blue-950/30 border border-cyan-500/40 rounded space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-cyan-300 font-bold uppercase tracking-wider text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Audit Complété & Synchronisé avec l&apos;Horloge d&apos;Extinction</span>
                </div>
                <button
                  onClick={() => {
                    setActiveSubMode("dialogue");
                    handleSendMessage(
                      undefined,
                      `J'ai complété l'audit territorial pour ${userTerritory}. Quelles sont les 3 directives d'urgence pour faire chuter notre facteur d'inaction sous les 20% ?`
                    );
                  }}
                  className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 rounded text-xs uppercase font-bold tracking-wider flex items-center gap-1.5"
                >
                  <span>Demander Plan de Déploiement à l&apos;Agent</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Les métriques de votre territoire ont été injectées dans le simulateur global. L&apos;inaction globale a été recalculée et le compteur de générations humaines restantes a été ajusté en temps réel.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUBMODE 4: SWISS & ALLIES TRANSBOUNDARY COORDINATION */}
      {activeSubMode === "allies" && (
        <SwissAlliesCoordinationView
          onAddDirectiveToTasks={onAddDirectiveToTasks}
          onOpenChatWithPrompt={onOpenChatWithPrompt}
          onOpenTransmissionModal={onOpenTransmissionModal}
        />
      )}
    </div>
  );
};
