import React, { useState } from "react";
import Markdown from "react-markdown";
import {
  BookOpen,
  Search,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  AlertCircle,
  FileCheck,
  BrainCircuit,
  ArrowRight,
  Orbit,
  Compass,
  Sun,
  Moon,
  Activity,
  Layers,
  RotateCw,
} from "lucide-react";
import { KnowledgeItem } from "../types";
import { telemetryAudio } from "../utils/audio";

interface KnowledgeBaseProps {
  knowledgeItems: KnowledgeItem[];
  onOpenChatWithPrompt: (prompt: string) => void;
}

export const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({
  knowledgeItems,
  onOpenChatWithPrompt,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"catalog" | "celestial_telemetry" | "synthesis">("catalog");

  const [customQuery, setCustomQuery] = useState("");
  const [isQuerying, setIsQuerying] = useState(false);
  const [queryResult, setQueryResult] = useState<any | null>(null);
  const [queryError, setQueryError] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "Tous les Savoirs" },
    { id: "Astronomie & Rotation Terrestre", label: "Astronomie & Rotation" },
    { id: "Astrophysique & Climat", label: "Astrophysique & Rayonnement" },
    { id: "Astronomie Céleste", label: "Mécanique Céleste & Milankovitch" },
    { id: "Cosmologie & Biosphère", label: "Cosmologie & Biosphère" },
    { id: "Sciences de la Terre", label: "Sciences de la Terre" },
    { id: "Dynamique du Climat", label: "Dynamique du Climat" },
  ];

  const filteredItems = knowledgeItems.filter((item) => {
    const matchesSearch =
      item.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleRunKnowledgeQuery = async (e?: React.FormEvent, presetQuery?: string) => {
    if (e) e.preventDefault();
    const queryToUse = presetQuery || customQuery;
    if (!queryToUse.trim() || isQuerying) return;

    if (presetQuery) setCustomQuery(presetQuery);
    setIsQuerying(true);
    setQueryError(null);
    telemetryAudio.playBeep(700, "sine", 0.05);

    try {
      const res = await fetch("/api/pacte/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryToUse }),
      });

      if (!res.ok) throw new Error("Échec de la synthèse des savoirs.");

      const data = await res.json();
      setQueryResult(data);
      setActiveTab("synthesis");
      telemetryAudio.playSync();
    } catch (err: any) {
      console.error(err);
      setQueryError(err?.message || "Erreur d'interrogation de la base de connaissances.");
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Top Banner */}
      <div className="bg-[#080B12] border border-white/10 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <BrainCircuit className="w-4 h-4" />
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-widest uppercase">
                Archives P.A.C.T.E. // Savoirs Universels & Astronomie
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Engrangement des connaissances humaines et algorithmiques : géophysique, rotation terrestre, mécanique céleste, astrophysique et limites biophysiques.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#05070A] p-1 border border-white/10 text-xs">
            <button
              onClick={() => setActiveTab("catalog")}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all ${
                activeTab === "catalog"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Archives Générales
            </button>

            <button
              onClick={() => setActiveTab("celestial_telemetry")}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeTab === "celestial_telemetry"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Orbit className="w-3 h-3 text-cyan-400" />
              <span>Astronomie & Rotation</span>
            </button>

            <button
              onClick={() => setActiveTab("synthesis")}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeTab === "synthesis"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Synthèse IA Directe</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. CATALOG TAB */}
      {activeTab === "catalog" && (
        <div className="space-y-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[11px]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  telemetryAudio.playBeep(880, "sine", 0.02);
                }}
                className={`px-3 py-1.5 rounded whitespace-nowrap transition-all uppercase tracking-wider ${
                  selectedCategory === cat.id
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                    : "bg-[#080B12] text-slate-400 border border-white/10 hover:text-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Rechercher dans les archives planétaires et astronomiques (Rotation, Coriolis, Milankovitch, TSI, GIEC...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080B12] border border-white/10 rounded pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="p-5 bg-[#080B12] border border-white/10 border-l-2 border-l-cyan-400 hover:border-cyan-500/40 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-cyan-400 border border-white/10 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30 uppercase tracking-wider">
                      Urgence : {item.urgency}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400/50 text-[10px]">[{String(idx + 1).padStart(2, "0")}]</span>
                    <h3 className="text-xs font-bold text-white font-sans">{item.topic}</h3>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">{item.summary}</p>

                  <div className="p-2.5 bg-[#05070A] border border-white/10 text-[10px] space-y-1 text-slate-400">
                    <div className="font-bold text-cyan-300 flex items-center gap-1 uppercase tracking-wider">
                      <FileCheck className="w-3 h-3 text-cyan-400" />
                      Consensus Scientifique & Données :
                    </div>
                    <p className="font-sans text-[11px] text-slate-300">{item.scientificConsensus}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-[10px] text-slate-400 font-sans">
                    <strong className="text-cyan-400 font-mono">Stratégie P.A.C.T.E. :</strong> {item.pacteStrategy}
                  </div>
                  <button
                    onClick={() => {
                      onOpenChatWithPrompt(
                        `Peux-tu approfondir le savoir astronomique et géophysique "${item.topic}" et m'expliquer la stratégie de P.A.C.T.E. : "${item.pacteStrategy}" ?`
                      );
                    }}
                    className="w-full py-2 px-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-[10px] uppercase tracking-wider font-bold border border-cyan-400/30 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Explorer avec P.A.C.T.E.</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. CELESTIAL TELEMETRY & EARTH ROTATION TAB */}
      {activeTab === "celestial_telemetry" && (
        <div className="space-y-5">
          {/* Main Cockpit HUD */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
            <div className="p-4 bg-[#080B12] border border-cyan-500/30 rounded space-y-1">
              <div className="text-[10px] uppercase text-slate-400 flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: "12s" }} />
                <span>Vitesse Rotation Équatoriale</span>
              </div>
              <div className="text-xl font-bold text-white font-mono">1 674,4 km/h</div>
              <div className="text-[10px] text-cyan-300 font-sans">465,1 m/s au niveau de l&apos;Équateur</div>
            </div>

            <div className="p-4 bg-[#080B12] border border-cyan-500/30 rounded space-y-1">
              <div className="text-[10px] uppercase text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>Période de Rotation Sidérale</span>
              </div>
              <div className="text-xl font-bold text-white font-mono">23h 56m 04,09s</div>
              <div className="text-[10px] text-slate-400 font-sans">Jour solaire moyen : exactement 24h 00m</div>
            </div>

            <div className="p-4 bg-[#080B12] border border-cyan-500/30 rounded space-y-1">
              <div className="text-[10px] uppercase text-slate-400 flex items-center gap-1.5">
                <Orbit className="w-3.5 h-3.5 text-cyan-400" />
                <span>Obliquité Axiale (Inclinaison)</span>
              </div>
              <div className="text-xl font-bold text-white font-mono">23° 26&apos; 11,6&apos;&apos;</div>
              <div className="text-[10px] text-emerald-400 font-sans">Gouverne les saisons et l&apos;ensoleillement</div>
            </div>

            <div className="p-4 bg-[#080B12] border border-cyan-500/30 rounded space-y-1">
              <div className="text-[10px] uppercase text-slate-400 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Constante Solaire (TSI)</span>
              </div>
              <div className="text-xl font-bold text-white font-mono">1 361 W/m²</div>
              <div className="text-[10px] text-amber-300 font-sans">Moyenne géométrique sphérique : 340 W/m²</div>
            </div>
          </div>

          {/* Deep Dives : Physical Mechanisms & Climate Connection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Box 1 : Earth's Rotation, Coriolis & Ice Melting Impact */}
            <div className="bg-[#080B12] border border-white/10 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <RotateCw className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Rotation Terrestre, Force de Coriolis & Dérive Polaire
                  </h3>
                </div>
                <span className="text-[9px] px-2 py-0.5 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded">
                  GÉO-DYNAMIQUE
                </span>
              </div>

              <div className="text-xs text-slate-300 font-sans space-y-3 leading-relaxed">
                <p>
                  La rotation de la Terre défléchit les mouvements de masses d&apos;air et d&apos;eau par la <strong>force de Coriolis</strong> (vers la droite dans l&apos;hémisphère Nord, vers la gauche dans l&apos;hémisphère Sud). C&apos;est ce mécanisme fondamental qui crée les cellules de Hadley, les alizés et les grands tourbillons océaniques (gyres).
                </p>
                <div className="p-3 bg-[#05070A] border border-cyan-500/20 rounded space-y-2">
                  <div className="text-[11px] font-bold text-cyan-400 font-mono flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>ALERTE P.A.C.T.E. : IMPACT DE LA FONTE DES GLACES POLAIRES</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    La fonte de milliers de milliards de tonnes de glace au Groenland et en Antarctique redistribue la masse d&apos;eau vers les océans équatoriaux. En augmentant le moment d&apos;inertie de la Terre (comme un patineur qui écarte les bras), cela ralentit imperceptiblement la rotation terrestre et déplace l&apos;axe de rotation (<strong>dérive polaire de ~10 cm/an</strong> mesurée par les satellites NASA GRACE).
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  handleRunKnowledgeQuery(
                    undefined,
                    "Explique en détail les conséquences physiques de la fonte des glaces polaires sur la vitesse de rotation de la Terre et le déplacement de l'axe de rotation."
                  )
                }
                className="w-full py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-[10px] uppercase font-bold tracking-wider border border-cyan-400/30 rounded flex items-center justify-center gap-1.5 transition-colors"
              >
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>Lancer l&apos;Analyse Détaillée P.A.C.T.E.</span>
              </button>
            </div>

            {/* Box 2 : Astronomical Milankovitch Cycles vs Anthropogenic Forcing */}
            <div className="bg-[#080B12] border border-white/10 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Orbit className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Cycles Astronomiques de Milankovitch vs Forçage Humain
                  </h3>
                </div>
                <span className="text-[9px] px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded">
                  PALÉOCLIMATOLOGIE
                </span>
              </div>

              <div className="text-xs text-slate-300 font-sans space-y-3 leading-relaxed">
                <p>
                  Les cycles de Milankovitch décrivent les variations orbitales naturelles sur des dizaines de milliers d&apos;années :
                </p>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                  <div className="p-2 bg-[#05070A] border border-white/10 rounded">
                    <div className="text-cyan-400 font-bold">100 000 ans</div>
                    <div className="text-slate-400">Excentricité Orbitale</div>
                  </div>
                  <div className="p-2 bg-[#05070A] border border-white/10 rounded">
                    <div className="text-cyan-400 font-bold">41 000 ans</div>
                    <div className="text-slate-400">Obliquité Axiale</div>
                  </div>
                  <div className="p-2 bg-[#05070A] border border-white/10 rounded">
                    <div className="text-cyan-400 font-bold">25 772 ans</div>
                    <div className="text-slate-400">Précession Équinoxes</div>
                  </div>
                </div>

                <div className="p-3 bg-[#05070A] border border-amber-500/20 rounded text-[11px] text-slate-300 space-y-1">
                  <div className="font-bold text-amber-400 font-mono">DÉMONSTRATION P.A.C.T.E. :</div>
                  <p>
                    Le forçage naturel astronomique évolue à un rythme de <strong>0,01 à 0,02 W/m² par siècle</strong>. Le forçage anthropique actuel est de <strong>+2,7 W/m² en à peine 150 ans</strong> — soit une vitesse plus de 100 fois supérieure à tout cycle astronomique naturel.
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  handleRunKnowledgeQuery(
                    undefined,
                    "Compare de manière scientifique rigoureuse l'échelle de temps et la puissance des cycles de Milankovitch avec le forçage radiatif des gaz à effet de serre d'origine humaine."
                  )
                }
                className="w-full py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-[10px] uppercase font-bold tracking-wider border border-amber-400/30 rounded flex items-center justify-center gap-1.5 transition-colors"
              >
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>Interroger l&apos;Écart Mathématique</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. SYNTHESIS ENGINE TAB */}
      {activeTab === "synthesis" && (
        <div className="space-y-4">
          <div className="bg-[#080B12] border border-cyan-500/30 p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Interroger la Synthèse des Connaissances P.A.C.T.E.
              </h3>
              <p className="text-xs text-slate-400 font-sans">
                Posez une question technique, astronomique, biophysique ou administrative. L&apos;IA P.A.C.T.E. croise les bases de données du GIEC, de la NASA, de l&apos;IPBES et des sciences de la Terre.
              </p>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Quel est l'impact de la fonte des glaces sur la rotation de la Terre ?",
                "Pourquoi les cycles de Milankovitch ne peuvent pas expliquer le réchauffement actuel ?",
                "Comment la force de Coriolis façonne-t-elle le climat et les moussons ?",
                "En quoi la Terre est-elle un 'Point Bleu Pâle' sans plan B astronomique ?",
              ].map((query, i) => (
                <button
                  key={i}
                  onClick={() => handleRunKnowledgeQuery(undefined, query)}
                  className="px-2.5 py-1 bg-[#05070A] hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 rounded text-[10px] font-sans transition-colors text-left"
                >
                  &rarr; {query}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => handleRunKnowledgeQuery(e)} className="space-y-3 pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Posez votre question astronomique ou écologique..."
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  className="flex-1 bg-[#05070A] border border-white/10 rounded px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
                />
                <button
                  type="submit"
                  disabled={isQuerying || !customQuery.trim()}
                  className="px-4 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/50 rounded text-xs font-bold tracking-widest uppercase flex items-center gap-2 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  {isQuerying ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                      <span>SYNTHÈSE...</span>
                    </>
                  ) : (
                    <>
                      <BrainCircuit className="w-4 h-4" />
                      <span>SYNTHÉTISER</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {queryError && (
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 p-3 rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{queryError}</span>
              </div>
            )}
          </div>

          {/* AI Result Display with Markdown */}
          {queryResult && (
            <div className="p-6 bg-[#080B12] border border-cyan-500/40 space-y-5 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-cyan-400">SYNTHÈSE SCIENTIFIQUE P.A.C.T.E.</span>
                  <h4 className="text-base font-bold text-white mt-0.5">{queryResult.topic || customQuery}</h4>
                </div>
                <button
                  onClick={() => {
                    onOpenChatWithPrompt(
                      `Approfondissons la synthèse scientifique sur "${queryResult.topic || customQuery}". Quelles sont les directives d'action prioritaires ?`
                    );
                  }}
                  className="px-3 py-1.5 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 text-xs border border-cyan-400/40 rounded uppercase tracking-wider transition-colors w-fit"
                >
                  Poursuivre dans le Dialogue
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-4 bg-[#05070A] border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <FileCheck className="w-4 h-4 text-cyan-400" />
                    Consensus Scientifique International
                  </div>
                  <div className="markdown-body text-xs text-slate-300 leading-relaxed font-sans">
                    <Markdown>{queryResult.scientificConsensus}</Markdown>
                  </div>
                </div>

                <div className="p-4 bg-[#05070A] border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <BrainCircuit className="w-4 h-4 text-cyan-400" />
                    Diagnostic Systémique P.A.C.T.E.
                  </div>
                  <div className="markdown-body text-xs text-slate-300 leading-relaxed font-sans">
                    <Markdown>{queryResult.algorithmicDiagnosis}</Markdown>
                  </div>
                </div>
              </div>

              {queryResult.pacteActionRoadmap && queryResult.pacteActionRoadmap.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Feuille de Route & Actions Prescrites :
                  </div>
                  <div className="space-y-1.5">
                    {queryResult.pacteActionRoadmap.map((step: string, idx: number) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-[#05070A] border border-white/10 text-xs text-slate-300 flex items-start gap-2 font-sans"
                      >
                        <span className="font-mono text-cyan-400 font-bold">0{idx + 1}.</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
