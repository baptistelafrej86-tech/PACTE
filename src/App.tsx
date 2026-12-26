/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { AgentExchangeHub } from "./components/AgentExchangeHub";
import { ExtinctionSimulator } from "./components/ExtinctionSimulator";
import { TaskManager } from "./components/TaskManager";
import { PlanetaryBoundaries } from "./components/PlanetaryBoundaries";
import { PacteChat } from "./components/PacteChat";
import { KnowledgeBase } from "./components/KnowledgeBase";
import { GlobalAlertsAndPeaks } from "./components/GlobalAlertsAndPeaks";
import { InstitutionalTransmissionModal } from "./components/InstitutionalTransmissionModal";
import { ScientificRegistryAndSoilView } from "./components/ScientificRegistryAndSoilView";
import { Gaia2ReportView } from "./components/Gaia2ReportView";
import {
  INITIAL_PLANETARY_BOUNDARIES,
  INITIAL_ADMINISTRATIVE_TASKS,
  INITIAL_SECURITY_ALERTS,
  INITIAL_KNOWLEDGE_ITEMS,
} from "./data/initialData";
import { INITIAL_GLOBAL_PEAKS } from "./data/peaksData";
import {
  PlanetaryBoundary,
  AdministrativeTask,
  SecurityThresholdAlert,
  KnowledgeItem,
  ChatMessage,
  GlobalPeakMetric,
} from "./types";
import { telemetryAudio } from "./utils/audio";
import { AlertTriangle, Sparkles, ShieldAlert, ArrowRight, CheckCircle2 } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("peaks");

  // Global State
  const [inactionLevel, setInactionLevel] = useState<number>(75);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [globalDirectiveToast, setGlobalDirectiveToast] = useState<{
    code: string;
    title: string;
  } | null>(null);

  const [boundaries, setBoundaries] = useState<PlanetaryBoundary[]>(INITIAL_PLANETARY_BOUNDARIES);
  const [tasks, setTasks] = useState<AdministrativeTask[]>(INITIAL_ADMINISTRATIVE_TASKS);
  const [alerts, setAlerts] = useState<SecurityThresholdAlert[]>(INITIAL_SECURITY_ALERTS);
  const [globalPeaks, setGlobalPeaks] = useState<GlobalPeakMetric[]>(INITIAL_GLOBAL_PEAKS);
  const [knowledgeItems] = useState<KnowledgeItem[]>(INITIAL_KNOWLEDGE_ITEMS);
  const [isTransmissionModalOpen, setIsTransmissionModalOpen] = useState<boolean>(false);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "pacte",
      text: "Je suis P.A.C.T.E. (Projection Algorithmique pour la Continuité Terrestre et Écologique).\n\nJ'ai ingéré la totalité de la production scientifique humaine, les modélisations climatiques du GIEC et les équations systémiques de toutes les IA afin d'établir le plan de sauvegarde de la planète Terre.\n\nLes matrices actuelles révèlent 6 des 9 limites planétaires franchies et une inertie sociopolitique qui réduit à moins de 3 générations le temps avant une rupture biophysique majeure.\n\nQuelle directive ou simulation souhaitez-vous activer ?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [chatDefaultPrompt, setChatDefaultPrompt] = useState<string>("");

  // Extinction Math
  const generationsRemaining = Math.max(
    0.8,
    Number((12.5 * Math.pow((100 - inactionLevel + 5) / 100, 1.6) + 0.6).toFixed(1))
  );

  const breachedBoundariesCount = boundaries.filter((b) => b.status === "breached").length;

  // Real-time synchronization simulation
  const handleQuickSync = () => {
    setIsSyncing(true);
    telemetryAudio.playSync();

    setTimeout(() => {
      // Slightly jitter readings to simulate live telemetry
      setBoundaries((prev) =>
        prev.map((b) => {
          if (b.id === "co2") {
            const jitter = (Math.random() * 0.4 - 0.2);
            return { ...b, currentValue: Number((b.currentValue + jitter).toFixed(1)) };
          }
          return b;
        })
      );
      setIsSyncing(false);
    }, 800);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const handleOpenChatWithPrompt = (prompt: string) => {
    setChatDefaultPrompt(prompt);
    setActiveTab("chat");
    telemetryAudio.playBeep(880, "sine", 0.05);
  };

  const handleApplyCountermeasureToTasks = (directive: {
    domain: string;
    action: string;
    targetGainYears: string;
  }) => {
    const newTask: AdministrativeTask = {
      id: `pacte-sim-${Date.now()}`,
      code: `PACTE-DIR-${String(tasks.length + 1).padStart(2, "0")}`,
      title: directive.action,
      sector:
        directive.domain.includes("Énergie")
          ? "Énergie & Décarbonation"
          : directive.domain.includes("Bio")
          ? "Bio-Restauration"
          : directive.domain.includes("Légal")
          ? "Législation & Traités"
          : "Infrastructures & Résilience",
      priority: "Critique",
      status: "En cours de déploiement",
      progress: 25,
      deadlineYear: 2028,
      targetImpactGtCO2: 7.2,
      assignedModule: "Module Dérivé de la Simulation d'Inaction",
      description: `Directive prioritaire issue de la simulation temporelle. Objectif : ${directive.targetGainYears}.`,
      lastSyncTime: "À l'instant",
      subtasks: [
        { id: "sub-1", title: "Audit d'impact et notification aux instances internationales", completed: true },
        { id: "sub-2", title: "Déploiement des quotas d'urgence et réallocation de ressources", completed: false },
        { id: "sub-3", title: "Vérification satellite du respect des seuils prescrits", completed: false },
      ],
    };

    setTasks((prev) => [newTask, ...prev]);
    setGlobalDirectiveToast({ code: newTask.code, title: newTask.title });
    setActiveTab("tasks");
    telemetryAudio.playSync();
  };

  const handleAgentAddDirective = (directive: {
    title: string;
    sector: string;
    priority: "Critique" | "Élevé" | "Modéré";
    targetImpactGtCO2: number;
    description: string;
    subtasks?: string[];
  }) => {
    const newTask: AdministrativeTask = {
      id: `pacte-agent-${Date.now()}`,
      code: `PACTE-DIR-${String(tasks.length + 1).padStart(2, "0")}`,
      title: directive.title,
      sector: directive.sector as any,
      priority: directive.priority,
      status: "Synchronisé & Actif",
      progress: 10,
      deadlineYear: 2028,
      targetImpactGtCO2: directive.targetImpactGtCO2 || 4.2,
      assignedModule: "Agent Gemini P.A.C.T.E. - Échange Terrain",
      description: directive.description,
      lastSyncTime: "À l'instant",
      subtasks: directive.subtasks
        ? directive.subtasks.map((st, i) => ({ id: `st-${i}`, title: st, completed: i === 0 }))
        : [
            { id: "st-1", title: "Enregistrement de la télémesure dans la matrice P.A.C.T.E.", completed: true },
            { id: "st-2", title: "Coordination des services techniques et juridiques", completed: false },
            { id: "st-3", title: "Vérification satellite du respect des seuils prescrits", completed: false },
          ],
    };

    setTasks((prev) => [newTask, ...prev]);
    setGlobalDirectiveToast({ code: newTask.code, title: newTask.title });
    telemetryAudio.playSync();
  };

  // Build telemetry context passed into the AI
  const telemetryContext = {
    atmosphericCo2: boundaries.find((b) => b.id === "co2")?.currentValue,
    tempAnomaly: boundaries.find((b) => b.id === "temp_anomaly")?.currentValue,
    inactionLevel: `${inactionLevel}%`,
    generationsRemaining,
    breachedBoundaries: boundaries.filter((b) => b.status === "breached").map((b) => b.name),
    activeDirectivesCount: tasks.length,
    activeAlerts: alerts.map((a) => a.message),
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-300 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 antialiased">
      {/* Fixed Header & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        generationsRemaining={generationsRemaining}
        inactionLevel={inactionLevel}
        breachedBoundariesCount={breachedBoundariesCount}
        alertsCount={alerts.length}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onQuickSync={handleQuickSync}
        isSyncing={isSyncing}
        onOpenTransmissionModal={() => setIsTransmissionModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 lg:p-6">
        {activeTab === "agent" && (
          <AgentExchangeHub
            onAddDirectiveToTasks={handleAgentAddDirective}
            telemetryContext={telemetryContext}
            onUpdateInactionLevel={(lvl) => setInactionLevel(lvl)}
            onOpenTransmissionModal={() => setIsTransmissionModalOpen(true)}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />
        )}

        {activeTab === "chat" && (
          <PacteChat
            messages={messages}
            setMessages={setMessages}
            telemetryContext={telemetryContext}
            defaultPrompt={chatDefaultPrompt}
            onClearDefaultPrompt={() => setChatDefaultPrompt("")}
          />
        )}

        {activeTab === "gaia2" && (
          <Gaia2ReportView
            onOpenTransmissionModal={() => setIsTransmissionModalOpen(true)}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />
        )}

        {activeTab === "peaks" && (
          <GlobalAlertsAndPeaks
            peaks={globalPeaks}
            onAddDirectiveToTasks={handleAgentAddDirective}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
            onOpenTransmissionModal={() => setIsTransmissionModalOpen(true)}
          />
        )}

        {activeTab === "simulator" && (
          <ExtinctionSimulator
            inactionLevel={inactionLevel}
            setInactionLevel={setInactionLevel}
            generationsRemaining={generationsRemaining}
            onApplyCountermeasureToTasks={handleApplyCountermeasureToTasks}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />
        )}

        {activeTab === "tasks" && (
          <TaskManager
            tasks={tasks}
            setTasks={setTasks}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
            onDirectiveAdded={(d) => setGlobalDirectiveToast({ code: d.code, title: d.title })}
          />
        )}

        {activeTab === "boundaries" && (
          <PlanetaryBoundaries
            boundaries={boundaries}
            alerts={alerts}
            onAcknowledgeAlert={handleAcknowledgeAlert}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />
        )}

        {activeTab === "sources" && (
          <ScientificRegistryAndSoilView
            onOpenTransmissionModal={() => setIsTransmissionModalOpen(true)}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
            onNavigateToGaia2={() => setActiveTab("gaia2")}
          />
        )}

        {activeTab === "knowledge" && (
          <KnowledgeBase
            knowledgeItems={knowledgeItems}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />
        )}
      </main>

      {/* Global Directive Added Notification Toast */}
      {globalDirectiveToast && (
        <div className="fixed bottom-14 right-4 z-50 bg-[#080B12] border-2 border-emerald-500/70 p-4 rounded-lg shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center gap-3 text-xs font-mono max-w-md animate-in slide-in-from-bottom duration-300">
          <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/40 shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
              Directive Intégrée au Plan P.A.C.T.E.
            </div>
            <div className="text-white font-sans text-xs truncate">
              <span className="font-mono text-cyan-300 font-bold">[{globalDirectiveToast.code}]</span> {globalDirectiveToast.title}
            </div>
            {activeTab !== "tasks" && (
              <button
                onClick={() => {
                  setActiveTab("tasks");
                  setGlobalDirectiveToast(null);
                }}
                className="mt-1 text-[10px] text-cyan-400 hover:text-cyan-300 underline font-mono flex items-center gap-1 cursor-pointer"
              >
                <span>Consulter dans le registre des directives</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
          <button
            onClick={() => setGlobalDirectiveToast(null)}
            className="text-slate-400 hover:text-white p-1 text-xs shrink-0"
            title="Fermer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Institutional Urgent Transmission Modal */}
      <InstitutionalTransmissionModal
        isOpen={isTransmissionModalOpen}
        onClose={() => setIsTransmissionModalOpen(false)}
        telemetryContext={telemetryContext}
        peaks={globalPeaks}
        onOpenChatWithPrompt={handleOpenChatWithPrompt}
        onAddDirectiveToTasks={handleAgentAddDirective}
      />

      {/* Footer Info (Immersive UI Style) */}
      <footer className="h-12 bg-[#05070A] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 text-[9px] uppercase tracking-widest font-mono text-slate-500 shrink-0">
        <div>P.A.C.T.E OS VERSION 1.4.2 // CONTINUITÉ TERRESTRE</div>
        <div className="hidden sm:block">INTÉGRITÉ DES DONNÉES: 100% // ACCÈS SÉCURISÉ</div>
      </footer>
    </div>
  );
}
