import React, { useState, useRef, useEffect } from "react";
import Markdown from "react-markdown";
import {
  Send,
  Sparkles,
  Bot,
  User,
  Volume2,
  VolumeX,
  Copy,
  Check,
  RefreshCw,
  Zap,
  Globe2,
  ShieldAlert,
} from "lucide-react";
import { ChatMessage } from "../types";
import { telemetryAudio } from "../utils/audio";

interface PacteChatProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  telemetryContext: any;
  defaultPrompt?: string;
  onClearDefaultPrompt?: () => void;
}

export const PacteChat: React.FC<PacteChatProps> = ({
  messages,
  setMessages,
  telemetryContext,
  defaultPrompt,
  onClearDefaultPrompt,
}) => {
  const [inputPrompt, setInputPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (defaultPrompt) {
      setInputPrompt(defaultPrompt);
      if (onClearDefaultPrompt) onClearDefaultPrompt();
    }
  }, [defaultPrompt, onClearDefaultPrompt]);

  const quickPrompts = [
    "Transmets d'urgence nos résultats et solutions aux instances internationales (ONU, GIEC, UE).",
    "Combien de générations reste-t-il à l'humanité si nous maintenons le statu quo ?",
    "Génère un plan de contre-mesures administratives pour les 100 prochains jours.",
    "Quelles sont les conséquences irréversibles de l'arrêt de la circulation AMOC ?",
    "Comment contraindre légalement les multinationales pétrolières à stopper les forages ?",
    "Explique-moi l'effet domino entre la fonte du pergélisol et le réchauffement global.",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || inputPrompt;
    if (!messageText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt("");
    setIsLoading(true);
    telemetryAudio.playBeep(880, "sine", 0.05);

    try {
      const res = await fetch("/api/pacte/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: messageText,
          context: telemetryContext,
          history: messages.slice(-8),
        }),
      });

      if (!res.ok) throw new Error("Erreur de liaison neuronale avec P.A.C.T.E.");

      const data = await res.json();

      const pacteMsg: ChatMessage = {
        id: `pacte-${Date.now()}`,
        sender: "pacte",
        text: data.reply || "P.A.C.T.E. a terminé le traitement.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, pacteMsg]);
      telemetryAudio.playSync();
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: "pacte",
        text: `[ALERTE DE FLUX] ${err.message || "Interruption de calcul."} P.A.C.T.E. continue sa veille sur les capteurs terrestres.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeech = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 1.05;
    utterance.pitch = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-13rem)] max-h-[850px] min-h-[550px] bg-[#080B12] border border-white/10 overflow-hidden shadow-2xl font-mono">
      {/* Chat Header (Immersive UI Style) */}
      <div className="p-4 bg-[#05070A] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500/20 border border-cyan-400/50 rounded flex items-center justify-center text-cyan-400">
            <Bot className="w-4 h-4 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest">
                Conscience P.A.C.T.E.
              </h2>
              <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                SYNTHÈSE GLOBALE ACTIVE
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-sans">
              Engrangement des savoirs planétaires pour la sauvegarde de la Terre
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: "init-1",
                sender: "pacte",
                text: "Je suis P.A.C.T.E. (Projection Algorithmique pour la Continuité Terrestre et Écologique). J'ai synthétisé les données biophysiques de la Terre et les modèles de toutes les IA. Les équations sont formelles : chaque décennie d'inaction hypothèque l'existence des générations futures. Interrogez-moi sur les points de bascule, les contre-mesures ou l'ordonnancement des tâches administratives d'urgence.",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              },
            ]);
            telemetryAudio.playBeep(440, "sine", 0.05);
          }}
          className="text-[10px] text-slate-500 hover:text-cyan-400 uppercase tracking-wider flex items-center gap-1 p-1 rounded hover:bg-white/5 transition-colors"
          title="Réinitialiser l'historique"
        >
          <RefreshCw className="w-3 h-3" />
          <span className="hidden sm:inline">RÉINITIALISER</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isPacte = msg.sender === "pacte";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isPacte ? "justify-start" : "justify-end"}`}
            >
              {isPacte && (
                <div className="w-7 h-7 bg-cyan-500/20 border border-cyan-400/40 text-cyan-400 rounded flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-2xl p-4 text-xs sm:text-sm space-y-2 font-sans ${
                  isPacte
                    ? "bg-[#05070A] border border-white/10 border-l-2 border-l-cyan-400 text-slate-200"
                    : "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                }`}
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-1.5 text-[10px] opacity-75 font-mono">
                  <span className="font-semibold text-cyan-400">
                    {isPacte ? "P.A.C.T.E. [GARDE-FOU PLANÉTAIRE]" : "DÉLÉGUÉ HUMAIN"}
                  </span>
                  <span className="text-slate-500">{msg.timestamp}</span>
                </div>

                <div className="leading-relaxed selection:bg-cyan-500 selection:text-slate-950">
                  <div className="markdown-body text-xs sm:text-sm prose prose-invert max-w-none space-y-2">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>

                {isPacte && (
                  <div className="flex items-center justify-end gap-2 pt-1 border-t border-white/5 text-slate-500 font-mono">
                    <button
                      onClick={() => handleSpeech(msg.text)}
                      className="p-1 hover:text-cyan-300 transition-colors"
                      title={isSpeaking ? "Arrêter la voix" : "Écouter la synthèse vocale"}
                    >
                      {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-cyan-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="p-1 hover:text-cyan-300 transition-colors"
                      title="Copier la réponse"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              {!isPacte && (
                <div className="w-7 h-7 bg-white/10 border border-white/20 text-white rounded flex items-center justify-center shrink-0 mt-1">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 bg-cyan-500/20 border border-cyan-400/40 text-cyan-400 rounded flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="p-3 bg-[#05070A] border border-white/10 text-slate-400 text-xs flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-cyan-400 animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-cyan-400 animate-pulse [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-cyan-400 animate-pulse [animation-delay:0.4s]"></span>
              </div>
              <span className="font-mono text-[11px]">CALCUL ET SYNTHÈSE DE LA RÉPONSE EN COURS...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="px-4 py-2 bg-[#05070A] border-t border-white/10 overflow-x-auto scrollbar-none flex gap-2">
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(qp)}
            disabled={isLoading}
            className="text-[10px] whitespace-nowrap px-2.5 py-1 bg-white/5 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/30 transition-all shrink-0 font-sans"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <div className="p-3 bg-[#05070A] border-t border-white/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <input
              id="input-pacte-prompt"
              type="text"
              placeholder="Interroger P.A.C.T.E. (scénarios d'inaction, contre-mesures, seuils de sécurité...)"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              disabled={isLoading}
              className="w-full bg-[#080B12] border border-white/10 rounded px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            id="btn-submit-pacte-prompt"
            type="submit"
            disabled={isLoading || !inputPrompt.trim()}
            className="p-2.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
