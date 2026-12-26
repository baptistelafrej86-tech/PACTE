import React, { useState } from "react";
import {
  FileCheck,
  Search,
  ExternalLink,
  ShieldCheck,
  Database,
  Layers,
  Wind,
  Activity,
  Send,
  CheckCircle2,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { SCIENTIFIC_SOURCES_REGISTRY } from "../data/scientificSourcesRegistry";
import {
  COMPREHENSIVE_ATMOSPHERIC_REGISTRY,
  NOAA_AGGI_SERIES,
  SAMPLE_SOIL_SEDIMENT_SAMPLES,
} from "../data/atmosphericAndSoilData";
import { telemetryAudio } from "../utils/audio";

interface ScientificRegistryAndSoilViewProps {
  onOpenTransmissionModal?: () => void;
  onOpenChatWithPrompt?: (prompt: string) => void;
  onNavigateToGaia2?: () => void;
}

export const ScientificRegistryAndSoilView: React.FC<ScientificRegistryAndSoilViewProps> = ({
  onOpenTransmissionModal,
  onOpenChatWithPrompt,
  onNavigateToGaia2,
}) => {
  const [activeSubSection, setActiveSubSection] = useState<"sources" | "atmosphere" | "aggi" | "soil">("sources");
  const [sourceSearch, setSourceSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string>("all");

  const domains = [
    { id: "all", label: "Toutes les 20 Sources (S01-S20)" },
    { id: "Atmosphère & Air", label: "Atmosphère & Air" },
    { id: "Océans & Climat", label: "Océans & Climat" },
    { id: "Limites Planétaires", label: "Limites Planétaires" },
    { id: "Biodiversité & Cryosphère", label: "Biodiversité & Cryosphère" },
    { id: "Sols & Sédiments", label: "Sols & Sédiments" },
    { id: "Ozone Stratosphérique", label: "Ozone Stratosphérique" },
  ];

  const filteredSources = SCIENTIFIC_SOURCES_REGISTRY.filter((src) => {
    const q = sourceSearch.toLowerCase();
    const matchesSearch =
      src.code.toLowerCase().includes(q) ||
      src.title.toLowerCase().includes(q) ||
      src.organization.toLowerCase().includes(q) ||
      src.usedInPacte.toLowerCase().includes(q) ||
      src.methodologyNotes.toLowerCase().includes(q);

    const matchesDomain = selectedDomain === "all" || src.domain === selectedDomain;

    return matchesSearch && matchesDomain;
  });

  return (
    <div className="space-y-6 font-mono">
      {/* Top Banner with Transmission Action */}
      <div className="bg-[#080B12] border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <FileCheck className="w-4 h-4" />
            </span>
            <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">
              DOC-AUDIT-2026 // P.A.C.T.E. MÉTROLOGIE SCIENTIFIQUE
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-wider uppercase font-mono">
            Référentiel des Sources Scientifiques, Gaz & Sols
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-1">
            Conformité stricte aux exigences méthodologiques : chaque donnée est indexée à un organisme officiel, une période, une unité, une méthode et un statut vérifiable.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onOpenTransmissionModal && (
            <button
              id="btn-transmit-registry"
              onClick={() => {
                telemetryAudio.playBeep(920, "sine", 0.08);
                onOpenTransmissionModal();
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Transmettre ce Dossier</span>
            </button>
          )}

          <div className="flex bg-[#05070A] p-1 border border-white/10 text-xs">
            <button
              onClick={() => {
                setActiveSubSection("sources");
                telemetryAudio.playBeep(650, "sine", 0.02);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubSection === "sources"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Database className="w-3 h-3" />
              <span>20 Sources (S01-S20)</span>
            </button>

            <button
              onClick={() => {
                setActiveSubSection("atmosphere");
                telemetryAudio.playBeep(720, "sine", 0.02);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubSection === "atmosphere"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Wind className="w-3 h-3" />
              <span>Gaz Atmosphériques</span>
            </button>

            <button
              onClick={() => {
                setActiveSubSection("aggi");
                telemetryAudio.playBeep(800, "sine", 0.02);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubSection === "aggi"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              <span>Indice AGGI NOAA</span>
            </button>

            <button
              onClick={() => {
                setActiveSubSection("soil");
                telemetryAudio.playBeep(880, "sine", 0.02);
              }}
              className={`px-3 py-1.5 uppercase tracking-wider text-[10px] transition-all flex items-center gap-1.5 ${
                activeSubSection === "soil"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>Fange des Sols</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick link to Rapport Gaïa 2 */}
      {onNavigateToGaia2 && (
        <div className="p-4 bg-gradient-to-r from-amber-950/30 to-[#080B12] border border-amber-500/30 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-bold text-white font-mono flex items-center gap-2">
                <span>RAPPORT GAÏA 2 // LA TERRE, LE SOL ET L’EMPREINTE HUMAINE</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 text-[9px] uppercase">
                  Horizon 2035
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                Sols vivants, pressions humaines, glaces, eau, espèces menacées et trajectoire atmosphérique calculée 2025–2035.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              telemetryAudio.playBeep(880, "sine", 0.05);
              onNavigateToGaia2();
            }}
            className="px-3.5 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 rounded text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer shrink-0"
          >
            Consulter Gaïa 2 →
          </button>
        </div>
      )}

      {/* SUB-SECTION 1: SCIENTIFIC SOURCES REGISTRY (S01 to S20) */}
      {activeSubSection === "sources" && (
        <div className="space-y-4">
          {/* Domain Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[11px]">
            {domains.map((dom) => (
              <button
                key={dom.id}
                onClick={() => {
                  setSelectedDomain(dom.id);
                  telemetryAudio.playBeep(700, "sine", 0.02);
                }}
                className={`px-3 py-1.5 rounded whitespace-nowrap transition-all uppercase tracking-wider ${
                  selectedDomain === dom.id
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                    : "bg-[#080B12] text-slate-400 border border-white/10 hover:text-slate-200"
                }`}
              >
                {dom.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrer par code (S01, S02...), organisme (GIEC, OMS, NOAA, Copernicus...), mot-clé..."
              value={sourceSearch}
              onChange={(e) => setSourceSearch(e.target.value)}
              className="w-full bg-[#080B12] border border-white/10 rounded pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>

          {/* Sources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSources.map((src) => {
              return (
                <div
                  key={src.code}
                  className="p-4 bg-[#080B12] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 font-mono">
                        {src.code}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider flex items-center gap-1 bg-emerald-950/40 text-emerald-400 border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Source Validée</span>
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-white font-sans leading-snug line-clamp-2">
                      {src.title}
                    </h3>

                    <div className="text-[11px] text-cyan-400/90 font-mono">
                      {src.organization} • <span className="text-slate-400">{src.year}</span>
                    </div>

                    <div className="p-2 bg-[#05070A] border border-white/5 rounded text-[10px] space-y-1">
                      <div className="text-slate-400">
                        <strong className="text-slate-300 font-mono">Usage PACTE :</strong>{" "}
                        <span className="text-cyan-200">{src.usedInPacte}</span>
                      </div>
                      <div className="text-slate-400">
                        <strong className="text-slate-300 font-mono">Licence :</strong>{" "}
                        <span>{src.license}</span>
                      </div>
                      <p className="text-slate-400 font-sans text-[11px] leading-relaxed pt-1">
                        {src.methodologyNotes}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                    >
                      <span>Consulter la Source Officielle</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {onOpenChatWithPrompt && (
                      <button
                        onClick={() =>
                          onOpenChatWithPrompt(
                            `Quelle est la méthodologie scientifique exacte et les données clés de la source [${src.code}] (${src.organization}) pour P.A.C.T.E. ?`
                          )
                        }
                        className="text-slate-500 hover:text-slate-300 transition-colors"
                        title="Interroger P.A.C.T.E. sur cette source"
                      >
                        Interroger IA
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: ATMOSPHERIC GASES REFERENCE */}
      {activeSubSection === "atmosphere" && (
        <div className="space-y-4">
          <div className="p-4 bg-[#080B12] border border-white/10 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-cyan-300 font-mono">Atmosphère Terrestre & Gaz à Effet de Serre :</strong>{" "}
              Profil complet des constituants atmosphériques avec distinction rigoureuse entre gaz permanents majeurs, gaz à effet de serre radiatifs et polluants troposphériques de surface.
            </div>
            <span className="text-[10px] font-mono text-slate-500 shrink-0">Sources : S02, S03, S19, S20</span>
          </div>

          <div className="overflow-x-auto bg-[#080B12] border border-white/10 rounded">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-white/5 border-b border-white/10 text-[10px] text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Composant</th>
                  <th className="p-3">Formule</th>
                  <th className="p-3">Fraction Volume</th>
                  <th className="p-3">Niveau Actuel</th>
                  <th className="p-3">Seuil OMS / Réf.</th>
                  <th className="p-3">Rôle Biophysique & Notes</th>
                  <th className="p-3">Réf. Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPREHENSIVE_ATMOSPHERIC_REGISTRY.map((gas) => (
                  <tr key={gas.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-3 font-bold text-white whitespace-nowrap">
                      {gas.name}
                      {gas.category === "greenhouse" && (
                        <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-500/30">
                          GES
                        </span>
                      )}
                      {gas.category === "pollutant_gas" && (
                        <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded bg-amber-950/60 text-amber-400 border border-amber-500/30">
                          POLLUANT
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-cyan-400 font-bold whitespace-nowrap">{gas.formula}</td>
                    <td className="p-3 text-amber-300 whitespace-nowrap">{gas.fractionVolume}</td>
                    <td className="p-3 text-slate-200 whitespace-nowrap">{gas.currentAtmosphericLevel}</td>
                    <td className="p-3 text-slate-400 whitespace-nowrap">{gas.whoGuideline24h || "-"}</td>
                    <td className="p-3 text-slate-300 font-sans text-[11px] max-w-xs">{gas.notes}</td>
                    <td className="p-3 text-cyan-400 text-[10px] whitespace-nowrap font-bold">[{gas.sourceCode}]</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: NOAA AGGI TRENDS */}
      {activeSubSection === "aggi" && (
        <div className="space-y-4">
          <div className="p-4 bg-[#080B12] border border-white/10 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-cyan-300 font-mono">Indice Annuel des Gaz à Effet de Serre (NOAA AGGI) :</strong>{" "}
              Mesure directe du forçage radiatif net supplémentaire induit par les gaz à effet de serre dits à longue durée de vie depuis 1750. La valeur de 1.000 correspond au forçage mesuré en 1990 (année de référence du Protocole de Kyoto, soit 2.164 W/m²).
            </div>
            <span className="text-[10px] font-mono text-slate-500 shrink-0">Source : NOAA AGGI [S20]</span>
          </div>

          <div className="overflow-x-auto bg-[#080B12] border border-white/10 rounded">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-white/5 border-b border-white/10 text-[10px] text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Année</th>
                  <th className="p-3">Forçage CO₂ (W/m²)</th>
                  <th className="p-3">Forçage CH₄ (W/m²)</th>
                  <th className="p-3">Forçage N₂O (W/m²)</th>
                  <th className="p-3">Forçage CFCs (W/m²)</th>
                  <th className="p-3">Forçage Total (W/m²)</th>
                  <th className="p-3">Indice AGGI (1990=1.000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {NOAA_AGGI_SERIES.map((pt) => (
                  <tr key={pt.year} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-3 font-bold text-cyan-400">{pt.year}</td>
                    <td className="p-3 text-white">{pt.co2Forcing.toFixed(3)}</td>
                    <td className="p-3 text-slate-300">{pt.ch4Forcing.toFixed(3)}</td>
                    <td className="p-3 text-slate-300">{pt.n2oForcing.toFixed(3)}</td>
                    <td className="p-3 text-slate-400">{pt.cfcForcing.toFixed(3)}</td>
                    <td className="p-3 text-amber-400 font-bold">{pt.totalForcingWm2.toFixed(3)} W/m²</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 font-bold">
                        {pt.aggiValue.toFixed(3)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-SECTION 4: SOIL & SEDIMENT SAMPLES */}
      {activeSubSection === "soil" && (
        <div className="space-y-4">
          <div className="p-4 bg-[#080B12] border border-white/10 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-cyan-300 font-mono">Fange des Sols & Transport des Sédiments :</strong>{" "}
              Caractérisation pédologique et biogéochimique d&apos;échantillons réels de bassins versants (taux d&apos;érosion, matières en suspension, turbidité et contaminants métalliques/organiques).
            </div>
            <span className="text-[10px] font-mono text-slate-500 shrink-0">Sources : FAO [S17] & FAO/PNUE [S18]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_SOIL_SEDIMENT_SAMPLES.map((sample) => (
              <div
                key={sample.id}
                className="p-5 bg-[#080B12] border border-white/10 rounded space-y-3 hover:border-cyan-500/40 transition-all font-mono"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <h3 className="text-xs font-bold text-white uppercase">{sample.siteName}</h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-cyan-400 border border-white/10">
                    {sample.riverBasin}
                  </span>
                </div>

                <div className="text-[11px] text-slate-400">
                  <span className="text-slate-500">Date de prélèvement :</span> {sample.samplingDate} •{" "}
                  <span className="text-slate-500">Type de sol :</span> {sample.soilType}
                </div>

                {/* Pedological parameters */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] p-2.5 bg-[#05070A] border border-white/5 rounded">
                  <div>
                    <div className="text-slate-500">Érosion estimée</div>
                    <div className="text-amber-300 font-bold mt-0.5">{sample.estimatedErosionRate} t/ha/an</div>
                  </div>
                  <div>
                    <div className="text-slate-500">MES (Suspension)</div>
                    <div className="text-slate-200 font-bold mt-0.5">{sample.suspendedSolids} mg/L</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Turbidité</div>
                    <div className="text-cyan-300 font-bold mt-0.5">
                      {sample.turbidity} {sample.turbidityUnit}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Couvert végétal</div>
                    <div className="text-slate-200 font-bold mt-0.5">{sample.vegetationCover}%</div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] text-slate-400 font-bold uppercase">Contaminants Détectés :</div>
                  <div className="space-y-1">
                    {sample.contaminants.map((cont, i) => (
                      <div
                        key={i}
                        className="text-[10px] p-1.5 bg-white/[0.02] border border-white/5 rounded flex justify-between items-center"
                      >
                        <span className="text-slate-300 font-sans">{cont.substance}</span>
                        <span className="text-cyan-300 font-bold">
                          {cont.concentrationMgKgDryMatter} mg/kg
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Source : {sample.sourceReference}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

