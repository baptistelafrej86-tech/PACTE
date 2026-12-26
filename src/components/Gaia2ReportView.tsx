import React, { useState } from "react";
import {
  BookOpen,
  Send,
  Download,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  TrendingUp,
  Layers,
  Wind,
  Droplet,
  Shield,
  ExternalLink,
  ChevronRight,
  Info,
  Sparkles,
  TreeDeciduous,
  Flame,
  Globe2,
  Share2,
  Radio,
  Satellite,
  Compass,
  HardDrive,
  Cpu,
  MapPin,
  Database,
  Check,
  Clock,
  Eye,
  Calendar,
  Thermometer,
  Activity,
  FileCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  GAIA2_METADATA,
  GAIA2_READING_GUIDE,
  GAIA2_SOIL_PRESSURES,
  GAIA2_HORIZON_2035,
  GAIA2_SPECIES,
  GAIA2_ATMOSPHERIC_SERIES,
  GAIA2_ACTION_FRONTS,
  GAIA2_KEY_REFERENCES,
  GAIA2_SATELLITE_SOURCES,
  GAIA2_SATELLITE_COMPLEMENTS,
  GAIA2_UPCOMING_MISSIONS,
  GAIA2_SATELLITE_METHODOLOGY_RULES,
  GAIA2_FIELD_TO_SATELLITE_SECTIONS,
  GAIA2_AUTONOMY_PRINCIPLES,
  GAIA2_OFFICIAL_PORTALS,
} from "../data/gaia2ReportData";
import { telemetryAudio } from "../utils/audio";

interface Gaia2ReportViewProps {
  onOpenTransmissionModal?: () => void;
  onOpenChatWithPrompt?: (prompt: string) => void;
}

export const Gaia2ReportView: React.FC<Gaia2ReportViewProps> = ({
  onOpenTransmissionModal,
  onOpenChatWithPrompt,
}) => {
  const [activeSection, setActiveSection] = useState<
    | "overview"
    | "atmosphere"
    | "soils"
    | "horizon2035"
    | "biodiversity"
    | "action"
    | "satellites"
    | "field"
    | "autonomy"
    | "references"
  >("overview");

  const [simplifiedMode, setSimplifiedMode] = useState<boolean>(false);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  const [satelliteSubCategory, setSatelliteSubCategory] = useState<
    "current" | "copernicus" | "other" | "methodology"
  >("current");
  const [referenceSubCategory, setReferenceSubCategory] = useState<"papers" | "portals">("papers");

  const handleShareReport = () => {
    telemetryAudio.playBeep(880, "sine", 0.08);
    const textToCopy = `${GAIA2_METADATA.title} : ${GAIA2_METADATA.subtitle} (${GAIA2_METADATA.tagline})\n${GAIA2_METADATA.edition}\n${GAIA2_METADATA.missionStatement}\nAccès complet : ${GAIA2_METADATA.fullReportUrl}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  const handleDownloadSynthesis = () => {
    telemetryAudio.playBeep(720, "sine", 0.08);
    const markdownContent = `# ${GAIA2_METADATA.title}
## ${GAIA2_METADATA.subtitle} - ${GAIA2_METADATA.tagline}
### ${GAIA2_METADATA.edition}
*${GAIA2_METADATA.missionStatement}*

### Résumé Exécutif
Le sol peut perdre ses fonctions bien avant de disparaître. Érosion, tassement, salinisation, pollution et imperméabilisation n’ont ni les mêmes causes ni les mêmes remèdes.
Conclusion principale : à l’horizon 2035, une aggravation est plausible si les efforts ne progressent pas, mais elle n’est ni uniforme ni inévitable. Chaque réduction d’émissions, chaque habitat protégé et chaque contamination évitée modifie la trajectoire.

### Données Atmosphériques Clés (2025 Observée vs 2035 Calculée)
- CO2 : 425.62 ppm (2025) -> 451.59 ppm (2035) (+2.597 ppm/an) [DOI 10.15138/9N0H-ZH07]
- CH4 : 1935.94 ppb (2025) -> 2037.69 ppb (2035) (+10.175 ppb/an)
- N2O : 338.85 ppb (2025) -> 349.53 ppb (2035) (+1.068 ppb/an) [DOI 10.15138/P8XG-AA10]
- SF6 : 12.24 ppt (2025) -> 15.90 ppt (2035) (+0.366 ppt/an)

### Annexe 6 : Télédétection & Missions Satellitaires (État au 28 septembre 2026)
- Sources majeures : Sentinel-1 (Radar SAR), Sentinel-2 (Optique 10m L2A), Sentinel-3 (LST & Océan), Sentinel-5P (TROPOMI), Landsat (depuis 1972), OCO-2 (XCO2), GRACE/GRACE-FO (Gravimétrie d'eau et glaces).
- Missions futures Copernicus : CO2M (2027), CHIME (2028-2030), CIMR, CRISTAL (2028), LSTM (2028), ROSE-L (2028).
- Autres missions : FORUM (ESA 2027), Harmony (ESA ~2029), WIVERN (ESA), GRACE-C (NASA/DLR 2028), Landsat Next (2031), GeoXO (2032-2034).

### Section 7 : Du Satellite au Terrain
- Vérification de terrain : stations de référence, relevés, sciences citoyennes étalonnées.
- Besoins locaux : îlots de chaleur urbains, température de surface vs air, aménagements participatifs.

### Section 8 : Anticipation & Autonomie 2035
- Phénologie du vivant, métrologie vérifiable, résilience hors ligne et indépendance cognitive.

Rapport complet officiel et portails S1-S19 : ${GAIA2_METADATA.fullReportUrl}
`;
    const blob = new Blob([markdownContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Rapport_Gaia_2_Edition_Enrichie_29_Septembre_2026.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 font-mono text-slate-300">
      {/* Top Banner & Metadata */}
      <div className="bg-[#080B12] border border-white/10 p-6 sm:p-8 rounded-lg shadow-xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold tracking-wider uppercase flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {GAIA2_METADATA.title} // RAPPORT SCIENTIFIQUE & PROSPECTIF
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                {GAIA2_METADATA.edition}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 text-[10px]">
                {GAIA2_METADATA.scopePill}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-mono uppercase tracking-wide">
              {GAIA2_METADATA.subtitle}
            </h1>
            <h2 className="text-sm sm:text-base text-amber-200/90 font-mono font-medium">
              {GAIA2_METADATA.tagline}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed pt-1">
              {GAIA2_METADATA.missionStatement}
            </p>
          </div>

          {/* Action Hub */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenTransmissionModal && (
              <button
                id="btn-gaia2-transmit"
                onClick={() => {
                  telemetryAudio.playBeep(940, "sine", 0.08);
                  onOpenTransmissionModal();
                }}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
                title="Transmettre le rapport Gaïa 2 aux instances internationales (GIEC, CCNUCC, OMM, PNUE)"
              >
                <Send className="w-4 h-4 text-slate-950" />
                <span>Transmettre aux Instances</span>
              </button>
            )}

            <button
              onClick={handleDownloadSynthesis}
              className="flex items-center gap-2 px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 rounded text-xs uppercase tracking-wider transition-colors cursor-pointer"
              title="Télécharger la synthèse Gaïa 2 au format Markdown (.md)"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Export Synthèse .MD</span>
            </button>

            <button
              onClick={handleShareReport}
              className="flex items-center gap-2 px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 rounded text-xs uppercase tracking-wider transition-colors cursor-pointer"
              title="Copier le lien et la notice du rapport Gaïa 2"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              <span>{copiedNotification ? "Copié !" : "Partager"}</span>
            </button>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {[
              { id: "overview", label: "Vue Générale & Résumé", icon: Info },
              { id: "atmosphere", label: "Atmosphère 2025–2035", icon: Wind },
              { id: "soils", label: "Sols & Fange", icon: Layers },
              { id: "horizon2035", label: "Horizon 2035 (Glaces, Eau, Conflits)", icon: Globe2 },
              { id: "biodiversity", label: "Biodiversité & Espèces", icon: TreeDeciduous },
              { id: "action", label: "Marges d'Action", icon: Shield },
              { id: "satellites", label: "Satellites & Missions 2035 (Annexe 6)", icon: Satellite },
              { id: "field", label: "Du Satellite au Terrain (Sect. 7)", icon: MapPin },
              { id: "autonomy", label: "Anticipation & Autonomie (Sect. 8)", icon: Compass },
              { id: "references", label: "Références & Portails S1–S19", icon: BookOpen },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSection(tab.id as any);
                  telemetryAudio.playBeep(750, "sine", 0.02);
                }}
                className={`px-3.5 py-2 rounded uppercase tracking-wider text-[11px] whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeSection === tab.id
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                    : "bg-[#05070A] text-slate-400 border border-white/10 hover:text-slate-200"
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="flex items-center gap-2 cursor-pointer select-none text-[11px] text-slate-300 bg-[#05070A] px-3 py-1.5 rounded border border-white/10">
              <input
                type="checkbox"
                checked={simplifiedMode}
                onChange={(e) => {
                  setSimplifiedMode(e.target.checked);
                  telemetryAudio.playBeep(e.target.checked ? 880 : 550, "sine", 0.03);
                }}
                className="w-3.5 h-3.5 accent-amber-500 cursor-pointer"
              />
              <span className="flex items-center gap-1 text-amber-300 font-bold">
                <Sparkles className="w-3 h-3" />
                Mode EN CLAIR (Vulgarisation)
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW & READING GUIDE */}
      {activeSection === "overview" && (
        <div className="space-y-6">
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
                Résumé Exécutif
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">
                {GAIA2_METADATA.edition}
              </span>
            </div>

            <div className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed space-y-3">
              <p>
                <strong className="text-white font-mono">Le sol peut perdre ses fonctions bien avant de disparaître.</strong> Érosion, tassement, salinisation, pollution et imperméabilisation n’ont ni les mêmes causes ni les mêmes remèdes. Le changement climatique, les combustibles fossiles, les conflits et la dégradation des écosystèmes peuvent amplifier certaines pressions, mais leurs effets restent variables selon les régions.
              </p>
              <div className="p-4 bg-amber-950/20 border border-amber-500/30 rounded text-amber-200">
                <strong className="font-mono text-amber-300 uppercase tracking-wide block mb-1">
                  Conclusion Principale :
                </strong>
                À l’horizon 2035, une aggravation est plausible si les efforts ne progressent pas, mais elle n’est ni uniforme ni inévitable. Chaque réduction d’émissions, chaque habitat protégé et chaque contamination évitée modifie la trajectoire.
              </div>
            </div>
          </div>

          {/* Reading Guide (Comment lire ce rapport) */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              Comment Lire ce Rapport (Repères & Rigueur Épistémique)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {GAIA2_READING_GUIDE.map((guide, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#05070A] border border-white/10 rounded space-y-2"
                >
                  <div className="flex items-center gap-2">
                    {guide.color === "emerald" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {guide.color === "amber" && <TrendingUp className="w-4 h-4 text-amber-400" />}
                    {guide.color === "purple" && <HelpCircle className="w-4 h-4 text-purple-400" />}
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        guide.color === "emerald"
                          ? "text-emerald-300"
                          : guide.color === "amber"
                          ? "text-amber-300"
                          : "text-purple-300"
                      }`}
                    >
                      {guide.mark}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {guide.meaning}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/40 border border-white/10 rounded text-xs text-slate-300 font-sans space-y-2">
              <p>
                <strong>« Si rien n’est fait »</strong> signifie ici : <em>aucune amélioration supplémentaire suffisante des politiques publiques et de leur mise en œuvre d’ici 2035</em>.
              </p>
              <p>
                Ce rapport <strong>ne prédit ni calendrier de guerre, ni pandémie, ni extinction certaine</strong>. Le chiffre d’environ 2,8 °C associé aux politiques évaluées par le PNUE en 2025 concerne le réchauffement global au cours du siècle, pas l’année 2035.
              </p>
            </div>
          </div>

          {/* Scope and Method */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3 text-xs text-slate-300 font-sans leading-relaxed">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Périmètre & Méthode Scientifique
            </h3>
            <p>
              Le document rassemble des résultats d’organismes scientifiques et publics (GIEC, IPBES, NOAA, FAO, OMM, GLAMOS, USGS), puis construit quelques prolongements arithmétiques explicitement signalés. Il ne présente aucune mesure de terrain réalisée pour Gaïa 2. Les données et références ont des dates différentes ; leur réunion ne constitue pas une campagne commune.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 2: ATMOSPHERE 2025-2035 */}
      {activeSection === "atmosphere" && (
        <div className="space-y-6">
          {simplifiedMode && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded text-amber-200 text-xs font-sans">
              <strong className="font-mono uppercase font-bold text-amber-300 block mb-1">
                EN CLAIR :
              </strong>
              Les scientifiques ont mesuré les gaz en 2025. Pour les années suivantes, nous avons simplement continué la tendance passée au même rythme. C’est une illustration utile, mais ce ne sont pas de vraies mesures du futur.
            </div>
          )}

          {/* Multi-chart / Graphic */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <Wind className="w-4 h-4 text-cyan-400" />
                  Trajectoires Atmosphériques 2025–2035 (Illustration Arithmétique)
                </h3>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                  Ligne 2025 observée in situ (NOAA GML). Lignes 2026–2035 prolongées selon la pente 2015–2025.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  2025: In Situ (NOAA)
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  2026–2035: Prolongement Pente
                </span>
              </div>
            </div>

            {/* Recharts Chart for CO2 */}
            <div className="h-64 sm:h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={GAIA2_ATMOSPHERIC_SERIES}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                  <YAxis domain={[420, 455]} stroke="#94a3b8" fontSize={11} unit=" ppm" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#080B12",
                      borderColor: "#22d3ee40",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontFamily: "monospace",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="co2Ppm"
                    name="CO₂ (ppm)"
                    stroke="#22d3ee"
                    strokeWidth={2.5}
                    dot={{ fill: "#22d3ee", r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[11px] text-slate-400 text-center font-sans">
              Évolution du CO₂ atmosphérique : 425.62 ppm (2025) → 451.59 ppm (2035) [+2.597 ppm/an]
            </div>
          </div>

          {/* Complete 2025-2035 Numerical Table */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Tableau Numérique Complet des Concentrations de Surface Marine (NOAA GML)
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-white/10">
                <thead className="bg-[#05070A] text-slate-400 border-b border-white/10 font-mono text-[11px]">
                  <tr>
                    <th className="p-2.5">Année</th>
                    <th className="p-2.5">Nature</th>
                    <th className="p-2.5 text-cyan-300">CO₂ (ppm)</th>
                    <th className="p-2.5 text-amber-300">CH₄ (ppb)</th>
                    <th className="p-2.5 text-emerald-300">N₂O (ppb)</th>
                    <th className="p-2.5 text-purple-300">SF₆ (ppt)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {GAIA2_ATMOSPHERIC_SERIES.map((pt) => (
                    <tr
                      key={pt.year}
                      className={pt.year === 2025 ? "bg-emerald-950/20 font-bold" : "hover:bg-white/5"}
                    >
                      <td className="p-2.5 text-white">{pt.year}</td>
                      <td className="p-2.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] ${
                            pt.nature === "Mesurée"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : "bg-white/5 text-slate-400 border border-white/10"
                          }`}
                        >
                          {pt.nature}
                        </span>
                      </td>
                      <td className="p-2.5 text-cyan-300">{pt.co2Ppm.toFixed(2)}</td>
                      <td className="p-2.5 text-amber-300">{pt.ch4Ppb.toFixed(2)}</td>
                      <td className="p-2.5 text-emerald-300">{pt.n2oPpb.toFixed(2)}</td>
                      <td className="p-2.5 text-purple-300">{pt.sf6Ppt.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-[11px] text-slate-400 font-sans leading-relaxed space-y-1">
              <p>
                <strong>Hausses annuelles retenues :</strong> CO₂ +2,597 ppm/an ; CH₄ +10,175 ppb/an ; N₂O +1,068 ppb/an ; SF₆ +0,366 ppt/an. Les calculs précèdent l’arrondi. Les valeurs 2025 peuvent faire l'objet de révisions mineures ultérieures.
              </p>
              <p className="text-amber-300/80">
                <strong>Attention méthodologique :</strong> Les unités et axes diffèrent (ppm, ppb, ppt). Ces concentrations ne s’additionnent pas et leurs pentes visuelles ne comparent pas leur pouvoir de réchauffement radiatif.
              </p>
            </div>
          </div>

          {/* Ozone, Soufre et Aérosols */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3 font-sans text-xs text-slate-300 leading-relaxed">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Ozone, Soufre et Aérosols : Ne pas confondre
            </h4>
            <p>
              L’<strong>ozone troposphérique</strong> est un gaz à effet de serre et un polluant toxique au niveau du sol, tandis que l’<strong>ozone stratosphérique</strong> forme le bouclier protecteur filtrant les rayonnements ultraviolets solaires (UV-B).
            </p>
            <p>
              Le <strong>dioxyde de soufre (SO₂)</strong> est un polluant acide et un précurseur d’aérosols sulfatés généralement refroidissants ; il ne doit en aucun cas être confondu avec l’<strong>hexafluorure de soufre (SF₆)</strong>, gaz fluoré synthétique au pouvoir de réchauffement planétaire extrême.
            </p>
            <p>
              La vapeur d’eau agit principalement comme rétroaction climatique amplificatrice. Suie et sulfates sont des aérosols particulaires en suspension, non des gaz.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 3: SOILS & FANGE ANTHROPIQUE */}
      {activeSection === "soils" && (
        <div className="space-y-6">
          {simplifiedMode && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded text-amber-200 text-xs font-sans">
              <strong className="font-mono uppercase font-bold text-amber-300 block mb-1">
                EN CLAIR :
              </strong>
              Le sol est une matière vivante, pas seulement de la terre. Sans racines ni végétation pour le protéger, la pluie et le vent peuvent l’emporter. Les machines lourdes peuvent aussi l’écraser, comme une éponge aplatie qui absorbe moins bien l’eau.
            </div>
          )}

          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Les Sols Vivants et la « Fange Anthropique »
              </h3>
              <p className="text-xs text-slate-300 font-sans mt-1">
                Un sol associe particules minérales, matière organique, eau, air et organismes vivants. Toute agriculture ne dégrade pas les sols : le bilan dépend de la couverture végétale, de la pente, du travail du sol et de la gestion de l'eau.
              </p>
            </div>

            {/* Soil Pressures Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {GAIA2_SOIL_PRESSURES.map((press, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#05070A] border border-white/10 rounded space-y-2 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="text-xs font-bold text-amber-300 font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {press.pressure}
                  </div>
                  <div className="text-xs text-slate-300 font-sans">
                    <strong className="text-slate-400 font-mono text-[11px] block">Mécanisme :</strong>
                    {press.mechanism}
                  </div>
                  <div className="text-xs text-slate-300 font-sans pt-1 border-t border-white/5">
                    <strong className="text-red-400 font-mono text-[11px] block">Conséquence possible :</strong>
                    {press.consequence}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Definition Retenue : Fange Anthropique */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3 font-sans text-xs text-slate-300 leading-relaxed">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 uppercase">
              <Info className="w-4 h-4" />
              <span>Définition Retenue : « Fange Anthropique »</span>
            </div>
            <p>
              « Fange anthropique » est ici une <strong>expression descriptive, non une catégorie scientifique normalisée</strong>. Elle désigne des boues ou sédiments dont la production, le déplacement, l’accumulation ou la contamination sont influencés par les activités humaines. Une boue n’est pas nécessairement artificielle ni toxique.
            </p>
            <p>
              Attribuer un dépôt sédimentaire à une activité industrielle ou agricole précise exige des prélèvements comparatifs in situ, une datation des couches stratigraphiques et une reconstitution historique des usages du sol. L’apparence visuelle seule ne suffit jamais.
            </p>
            <p className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded text-cyan-200">
              Des sédiments naturels entretiennent les plaines alluviales. En excès, ils peuvent dégrader l’eau ou combler des retenues d'eau. Certains contaminants se fixent aux particules fines et se déplacent avec elles : <strong>une eau redevenue claire ne garantit donc pas des sédiments propres</strong>.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 4: HORIZON 2035 DOMAINS */}
      {activeSection === "horizon2035" && (
        <div className="space-y-6">
          {simplifiedMode && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded text-amber-200 text-xs font-sans">
              <strong className="font-mono uppercase font-bold text-amber-300 block mb-1">
                EN CLAIR :
              </strong>
              Sans efforts supplémentaires, plusieurs problèmes peuvent se cumuler : davantage de gaz à effet de serre, moins de glace, une mer plus haute et des réserves d’eau plus fragiles. Cela ne veut pas dire que tout s’effondrera en 2035 : les conséquences dépendront des lieux et de nos décisions.
            </div>
          )}

          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-cyan-400" />
              Horizon 2035 : Faits Établis versus Lecture Prudente
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GAIA2_HORIZON_2035.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#05070A] border border-white/10 rounded space-y-3 font-sans hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono uppercase tracking-wide">
                      {item.domain}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-cyan-300 font-mono border border-white/10">
                      {item.tag}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1">
                    <strong className="text-emerald-400 font-mono text-[10px] uppercase block flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Faits Établis :
                    </strong>
                    <p>{item.facts}</p>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1 pt-2 border-t border-white/5">
                    <strong className="text-amber-400 font-mono text-[10px] uppercase block flex items-center gap-1">
                      <HelpCircle className="w-3 h-3" />
                      Lecture Prudente pour 2035 :
                    </strong>
                    <p>{item.cautiousReading2035}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/40 border border-white/10 rounded text-xs text-slate-300 font-sans leading-relaxed">
              Le recul glaciaire modifie profondément la saisonnalité des débits d'eau : la fonte accélérée peut d’abord accroître les débits estivaux, puis la contribution diminue drastiquement lorsque la réserve de glace résiduelle se tarit. La fonte de la banquise flottante a peu d’effet direct sur le niveau marin ; la glace continentale (Groenland, Antarctique), elle, ajoute directement de l’eau à l’océan.
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: BIODIVERSITY & SPECIES */}
      {activeSection === "biodiversity" && (
        <div className="space-y-6">
          {simplifiedMode && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded text-amber-200 text-xs font-sans">
              <strong className="font-mono uppercase font-bold text-amber-300 block mb-1">
                EN CLAIR :
              </strong>
              Quand le climat se réchauffe, certains moustiques, plantes ou animaux peuvent vivre dans de nouvelles régions. Ils ne provoquent pas automatiquement une maladie ou une catastrophe, mais ils demandent une surveillance plus attentive. Protéger les habitats aide aussi les espèces menacées.
            </div>
          )}

          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <TreeDeciduous className="w-4 h-4 text-emerald-400" />
              Santé, Espèces Invasives et Biodiversité
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-slate-300 leading-relaxed">
              <div className="p-4 bg-[#05070A] border border-white/10 rounded space-y-2">
                <strong className="text-white font-mono uppercase block text-xs">
                  Vecteurs et Pathogènes en Europe
                </strong>
                <p>
                  Le réchauffement peut modifier la répartition géographique et allonger la saison d’activité de certains vecteurs. En Europe, la dengue, le chikungunya et le virus du Nil occidental font l’objet d’une surveillance étroite (ECDC/OMS).
                </p>
                <p className="text-slate-400 text-[11px]">
                  La présence d’un moustique ne prouve pas celle d’un virus ; la transmission dépend des flux de voyageurs, des actions préventives de démoustication et des services de santé publique.
                </p>
              </div>

              <div className="p-4 bg-[#05070A] border border-white/10 rounded space-y-2">
                <strong className="text-white font-mono uppercase block text-xs">
                  Espèces Exotiques et Invasives (IPBES 2023)
                </strong>
                <p>
                  L’IPBES recensait en 2023 plus de 37 000 espèces exotiques établies dans le monde par le commerce et les transports humains, dont plus de 3 500 avec des impacts invasifs négatifs documentés.
                </p>
                <p className="text-slate-400 text-[11px]">
                  « Exotique » ne signifie pas automatiquement « envahissante ». Le transport introduit les espèces ; le climat facilite ensuite leur acclimatation.
                </p>
              </div>
            </div>
          </div>

          {/* Species Table */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Repères d’Extinctions Passées versus Espèces en Danger Critique à Suivre
              </h4>
              <span className="text-[10px] text-slate-400 font-mono">Liste UICN Red List</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {GAIA2_SPECIES.map((sp, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#05070A] border border-white/10 rounded space-y-2 font-mono"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white">{sp.name}</span>
                      {sp.scientificName && (
                        <span className="text-[11px] text-slate-400 italic block">
                          {sp.scientificName}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        sp.status === "Éteinte"
                          ? "bg-slate-800 text-slate-400 border border-slate-700"
                          : "bg-red-500/20 text-red-400 border border-red-500/40"
                      }`}
                    >
                      {sp.status}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-300 font-sans">
                    <strong>Pression / Localisation :</strong> {sp.regionOrThreat}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1 border-t border-white/5">
                    {sp.historicalOrOutlook}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/40 border border-white/10 rounded text-xs text-slate-300 font-sans">
              Aucune liste certaine des espèces qui seront éteintes en 2035 n’existe. La catégorie UICN « en danger critique » exprime un risque de disparition extrêmement élevé dans la nature, pas une condamnation calendaire irréversible. La protection des habitats naturels et la lutte contre le braconnage peuvent modifier les trajectoires.
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: ACTION FRONTS & WHAT CHANGES TRAJECTORY */}
      {activeSection === "action" && (
        <div className="space-y-6">
          {simplifiedMode && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded text-amber-200 text-xs font-sans">
              <strong className="font-mono uppercase font-bold text-amber-300 block mb-1">
                EN CLAIR :
              </strong>
              Il n’existe pas une solution magique. Il faut protéger les sols, moins brûler de charbon et de pétrole, éviter de polluer l’eau, surveiller les maladies et préserver les milieux naturels. Additionnées, ces actions peuvent encore réduire fortement les dégâts.
            </div>
          )}

          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              Agir sur les Mécanismes : 4 Fronts Prioritaires
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GAIA2_ACTION_FRONTS.map((front, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#05070A] border border-white/10 rounded space-y-3 font-sans hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-300 font-mono uppercase tracking-wide">
                    <span>{front.front}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>

                  <div className="text-xs text-slate-200 space-y-1">
                    <strong className="text-cyan-400 font-mono text-[10px] uppercase block">
                      Actions Prioritaires :
                    </strong>
                    <p>{front.priorityActions}</p>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1 pt-2 border-t border-white/5">
                    <strong className="text-amber-400 font-mono text-[10px] uppercase block">
                      Pourquoi :
                    </strong>
                    <p>{front.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3 font-sans text-xs text-slate-300 leading-relaxed">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Ce qui Change Réellement la Trajectoire
            </h4>
            <p>
              Les choix d’aménagement, d’énergie, d’agriculture, de prévention sanitaire et de protection de la nature agissent à des échelles différentes mais complémentaires. Une mesure unique ne restaure pas toutes les fonctions d’un sol et ne résout pas à elle seule le changement climatique. L’efficacité dépend du contexte local, du suivi métrologique et de la continuité des politiques publiques.
            </p>
            <div className="p-4 bg-cyan-950/30 border border-cyan-500/30 rounded text-cyan-200 font-sans space-y-1">
              <p>
                <strong>Chaque fraction de degré évitée</strong> réduit des risques systémiques en cascade.
              </p>
              <p>
                <strong>Chaque rejet évité</strong> simplifie la protection de la ressource en eau.
              </p>
              <p>
                <strong>Chaque habitat conservé</strong> maintient des possibilités concrètes d’adaptation écologique.
              </p>
              <p className="pt-2 text-white font-bold font-mono text-xs">
                L’horizon 2035 reste suffisamment proche pour mesurer les décisions prises aujourd’hui, et suffisamment ouvert pour que leurs effets comptent.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: ANNEXE 6 - SATELLITE DATA & MISSIONS UP TO 2035 */}
      {activeSection === "satellites" && (
        <div className="space-y-6">
          {/* Header Satellite Card */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Annexe 6 • Rapport Gaïa 2
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <Satellite className="w-4 h-4 text-cyan-400" />
                  Données Satellitaires et Missions à Venir (Horizon 2035)
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300 text-[10px] font-mono shrink-0">
                État des calendriers au {GAIA2_METADATA.dateSatellitesStatus}
              </span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Cette annexe réunit les principales sources satellitaires utiles à Gaïa 2 et les missions annoncées à l’horizon 2035 pour documenter les terres, la végétation, l’eau, les glaces, les océans et l’atmosphère. Aucun jeu de données décrit ici ne constitue une campagne de terrain propre à Gaïa 2.
            </p>

            <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded text-cyan-200 text-xs font-sans">
              <strong>Distinction épistémique essentielle :</strong> Il faut séparer rigoureusement la <em>mesure brute et son produit scientifique</em>, l’<em>indicateur dérivé calculé</em>, puis les <em>observations au sol</em> et les <em>projections</em>. Une carte satellite seule ne prouve pas une cause, une contamination locale ou une exposition humaine.
            </div>

            {/* Sub navigation inside Satellites */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs">
              {[
                { id: "current", label: "7 Sources Principales & Compléments" },
                { id: "copernicus", label: "Missions d'Expansion Copernicus" },
                { id: "other", label: "Autres Missions (ESA, NASA, NOAA)" },
                { id: "methodology", label: "5 Règles d'Exploitation Gaïa 2" },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSatelliteSubCategory(sub.id as any)}
                  className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] transition-all cursor-pointer ${
                    satelliteSubCategory === sub.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                      : "bg-[#05070A] text-slate-400 border border-white/10 hover:text-white"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subview 1: Current Main Sources */}
          {satelliteSubCategory === "current" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GAIA2_SATELLITE_SOURCES.map((sat) => (
                  <div
                    key={sat.id}
                    className="p-5 bg-[#080B12] border border-white/10 rounded-lg space-y-3 font-mono hover:border-cyan-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Satellite className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-bold text-white">{sat.name}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                        {sat.referenceTag}
                      </span>
                    </div>

                    <div className="inline-block px-2 py-0.5 rounded bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 text-[10px]">
                      {sat.badge}
                    </div>

                    <div className="text-xs text-slate-300 font-sans space-y-1">
                      <strong className="text-slate-400 font-mono text-[10px] uppercase block">
                        Données et usages possibles :
                      </strong>
                      <p>{sat.usages}</p>
                    </div>

                    <div className="text-xs text-slate-300 font-sans space-y-1 pt-2 border-t border-white/5">
                      <strong className="text-amber-400 font-mono text-[10px] uppercase block flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        Limites à garder visibles :
                      </strong>
                      <p className="text-slate-400">{sat.limits}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Complements (SMAP, FIRMS) */}
              <div className="p-5 bg-[#080B12] border border-white/10 rounded-lg space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Compléments Utiles et Accès Libre
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                  {GAIA2_SATELLITE_COMPLEMENTS.map((comp, idx) => (
                    <div key={idx} className="p-3 bg-[#05070A] border border-white/10 rounded space-y-1">
                      <div className="flex items-center justify-between font-mono font-bold text-amber-300">
                        <span>{comp.name}</span>
                        <span className="text-[10px] text-slate-500">{comp.refTag}</span>
                      </div>
                      <p className="text-slate-300 text-[11px] leading-relaxed">{comp.role}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 font-sans pt-1">
                  Les produits Copernicus, NASA et USGS cités sont accessibles au public. Pour toute réutilisation rigoureuse, conserver systématiquement la mission, le capteur, la version du produit, la date d’acquisition, l’unité physique, la résolution spatiale native, les masques qualité et l'incertitude chiffrée [S14–S19].
                </p>
              </div>
            </div>
          )}

          {/* Subview 2: Copernicus Expansion Missions */}
          {satelliteSubCategory === "copernicus" && (
            <div className="space-y-4">
              <div className="p-4 bg-[#080B12] border border-white/10 rounded text-xs text-slate-300 font-sans">
                Les six missions d’expansion Sentinel sont en développement actif par l'ESA et la Commission Européenne pour compléter le système Copernicus. Les années indiquées sont des objectifs publics de lancement annoncés, pas des dates garanties ni des observations déjà disponibles [S1].
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GAIA2_UPCOMING_MISSIONS.filter((m) => m.category === "Copernicus Expansion").map(
                  (m) => (
                    <div
                      key={m.id}
                      className="p-5 bg-[#080B12] border border-white/10 rounded-lg space-y-2.5 font-mono hover:border-cyan-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{m.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                          {m.referenceTag}
                        </span>
                      </div>

                      <div className="text-[10px] text-amber-300 bg-amber-950/30 px-2 py-1 rounded border border-amber-500/30 font-mono">
                        📅 Calendrier public : {m.timeline}
                      </div>

                      <div className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
                        <strong className="text-slate-400 font-mono text-[10px] uppercase block mb-1">
                          Apport attendu pour Gaïa 2 :
                        </strong>
                        {m.contribution}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* Subview 3: Other Key Missions */}
          {satelliteSubCategory === "other" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GAIA2_UPCOMING_MISSIONS.filter((m) => m.category !== "Copernicus Expansion").map(
                  (m) => (
                    <div
                      key={m.id}
                      className="p-5 bg-[#080B12] border border-white/10 rounded-lg space-y-2.5 font-mono hover:border-cyan-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-white block">{m.name}</span>
                          <span className="text-[10px] text-slate-400">{m.agency}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                          {m.referenceTag}
                        </span>
                      </div>

                      <div className="text-[10px] text-amber-300 bg-amber-950/30 px-2 py-1 rounded border border-amber-500/30 font-mono">
                        📅 Calendrier public : {m.timeline}
                      </div>

                      <div className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
                        <strong className="text-slate-400 font-mono text-[10px] uppercase block mb-1">
                          Apport attendu et portée :
                        </strong>
                        {m.contribution}
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="p-4 bg-black/40 border border-white/10 rounded text-xs text-slate-300 font-sans leading-relaxed">
                Les calendriers détaillés actuellement publiés pour les missions présentées atteignent surtout le début des années 2030 ; certains jalons vont jusqu’en 2034. Pour 2035, les dates et les missions encore en phase d'étude préliminaire restent à confirmer. Le lancement, la mise en service, l’étalonnage et l’ouverture des produits scientifiques sont des étapes distinctes qui s’étalent sur plusieurs mois ou années.
              </div>
            </div>
          )}

          {/* Subview 4: Methodology Rules */}
          {satelliteSubCategory === "methodology" && (
            <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                Comment Exploiter ces Données dans Gaïa 2 (5 Principes de Rigueur)
              </h4>

              <div className="space-y-3">
                {GAIA2_SATELLITE_METHODOLOGY_RULES.map((rule, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#05070A] border border-white/10 rounded flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center shrink-0 font-bold text-xs">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-white font-mono">{rule.title}</div>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {rule.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-amber-950/20 border border-amber-500/30 rounded text-xs text-amber-200 font-sans">
                Une mission annoncée augmente les possibilités d'observation ; elle ne prédit pas à elle seule l’état de la planète en 2035. Une projection doit toujours rester explicitement conditionnelle et afficher clairement sa méthode et ses hypothèses.
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 8: SECTION 7 - DU SATELLITE AU TERRAIN */}
      {activeSection === "field" && (
        <div className="space-y-6">
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Section 7 • Rapport Gaïa 2
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Du Satellite au Terrain : Propositions de Mise en Œuvre
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300 text-[10px] font-mono shrink-0">
                29 septembre 2026
              </span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Gaïa 2 vise à devenir un outil d’observation et d’aide à la décision au service de la protection du vivant et des habitants. Le rapport constitue une base pour un premier test local, avec vérification des données et de leurs limites. Les propositions suivantes ne sont pas des résultats déjà obtenus mais une feuille de route opérationnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GAIA2_FIELD_TO_SATELLITE_SECTIONS.map((sec, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4 flex flex-col justify-between font-sans"
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
                      Axe #{idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-white font-mono">{sec.title}</h4>
                    <div className="text-[11px] text-amber-300 font-mono">{sec.tagline}</div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{sec.content}</p>
                </div>

                {sec.citizenScienceNote && (
                  <div className="p-3.5 bg-black/40 border border-white/10 rounded text-[11px] text-slate-300 space-y-1">
                    <strong className="text-cyan-400 font-mono uppercase block text-[10px]">
                      Sciences citoyennes & capteurs grand public :
                    </strong>
                    <p>{sec.citizenScienceNote}</p>
                  </div>
                )}

                {sec.operationalWarning && (
                  <div className="p-3.5 bg-amber-950/20 border border-amber-500/30 rounded text-[11px] text-amber-200 space-y-1">
                    <strong className="text-amber-300 font-mono uppercase block text-[10px]">
                      Garde-fou méthodologique :
                    </strong>
                    <p>{sec.operationalWarning}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Practical Follow-up template card */}
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Fiche de Suivi Pilote Gaïa 2 (Modèle d&apos;Audit de Terrain)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-slate-300 font-sans">
              <div className="p-3 bg-[#05070A] border border-white/10 rounded">
                <span className="font-mono text-cyan-400 text-[10px] uppercase block">1. Question</span>
                Problématique locale précise (ex: canicule urbaine, compaction de sol).
              </div>
              <div className="p-3 bg-[#05070A] border border-white/10 rounded">
                <span className="font-mono text-cyan-400 text-[10px] uppercase block">2. Télédétection</span>
                Produit satellite validé, LST ou indice NDVI, date et masques qualité.
              </div>
              <div className="p-3 bg-[#05070A] border border-white/10 rounded">
                <span className="font-mono text-cyan-400 text-[10px] uppercase block">3. In Situ</span>
                Station météo sol certifiée, thermomètres abrités, sondes d&apos;humidité.
              </div>
              <div className="p-3 bg-[#05070A] border border-white/10 rounded">
                <span className="font-mono text-cyan-400 text-[10px] uppercase block">4. Concertation</span>
                Dialogue citoyen, décision d&apos;ombrage et suivi de l&apos;impact dans le temps.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 9: SECTION 8 - ANTICIPATION ET AUTONOMIE JUSQU'EN 2035 */}
      {activeSection === "autonomy" && (
        <div className="space-y-6">
          <div className="p-6 bg-[#080B12] border border-white/10 rounded-lg space-y-4">
            <div className="border-b border-white/10 pb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                Section 8 • Rapport Gaïa 2
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                Anticipation et Autonomie jusqu’en 2035
              </h3>
              <p className="text-xs text-slate-300 font-sans mt-1">
                Cette démarche propose un plan d’anticipation et d’action. Elle conserve une distinction explicite entre observations, indicateurs dérivés, hypothèses et projections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GAIA2_AUTONOMY_PRINCIPLES.map((principle) => (
                <div
                  key={principle.id}
                  className="p-5 bg-[#05070A] border border-white/10 rounded-lg space-y-2.5 font-mono hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wide">
                      {principle.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-amber-300 border border-white/10">
                      {principle.guideline}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded text-xs text-slate-200 font-sans leading-relaxed space-y-2">
              <strong className="text-cyan-300 font-mono uppercase block text-[11px]">
                Synthèse de la Résilience Numérique & Méthodologique :
              </strong>
              <p>
                Une copie locale permet de reprendre des analyses déjà préparées en toute autonomie ; elle ne garantit pas l’accès à de nouvelles acquisitions satellitaires ni les mêmes capacités de calcul cloud. Prévoir une procédure de reprise documentée, des sources alternatives compatibles et une indication claire de la dernière date de synchronisation.
              </p>
              <p className="text-slate-400">
                L’intelligence artificielle peut aider à organiser et vulgariser le travail ; les données brutes, les calculs et les choix scientifiques doivent impérativement rester vérifiables indépendamment de son intervention.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 10: REFERENCES & PORTALS S1-S19 */}
      {activeSection === "references" && (
        <div className="space-y-4">
          <div className="p-4 bg-[#080B12] border border-white/10 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-white font-mono">Références et Portails Officiels du Rapport Gaïa 2 :</strong>{" "}
              Publications scientifiques internationales évaluées par les pairs et portails institutionnels ouverts.
            </div>
            <a
              href={GAIA2_METADATA.fullReportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 font-mono text-[11px] flex items-center gap-1 shrink-0 font-bold"
            >
              <span>Accéder au Rapport Complet</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Sub tabs in References */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-xs">
            <button
              onClick={() => setReferenceSubCategory("papers")}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] transition-all cursor-pointer ${
                referenceSubCategory === "papers"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              20 Références Fondamentales (GIEC, IPBES, NOAA, FAO...)
            </button>
            <button
              onClick={() => setReferenceSubCategory("portals")}
              className={`px-3 py-1.5 rounded uppercase tracking-wider text-[11px] transition-all cursor-pointer ${
                referenceSubCategory === "portals"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              19 Portails & Sources Satellitaires [S1] à [S19]
            </button>
          </div>

          {/* Subview 1: Fundamental Research Papers */}
          {referenceSubCategory === "papers" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {GAIA2_KEY_REFERENCES.map((ref) => (
                <div
                  key={ref.id}
                  className="p-4 bg-[#080B12] border border-white/10 rounded space-y-2 hover:border-cyan-500/40 transition-all font-mono"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 text-cyan-300 border border-white/10">
                      {ref.id}
                    </span>
                    <span className="text-[10px] text-slate-400">{ref.year}</span>
                  </div>

                  <div className="text-xs font-bold text-white font-sans">{ref.title}</div>
                  <div className="text-[11px] text-amber-300/90 font-sans">
                    {ref.author} • {ref.organization}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1">
                    {ref.scope}
                  </p>

                  {onOpenChatWithPrompt && (
                    <div className="pt-2 border-t border-white/5 flex justify-end">
                      <button
                        onClick={() =>
                          onOpenChatWithPrompt(
                            `Explique-moi les conclusions et la méthodologie de la référence [${ref.id}] (${ref.author}, ${ref.year}) citée dans le Rapport Gaïa 2.`
                          )
                        }
                        className="text-[10px] text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Interroger P.A.C.T.E.</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Subview 2: Official Satellite Portals [S1] to [S19] */}
          {referenceSubCategory === "portals" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {GAIA2_OFFICIAL_PORTALS.map((portal) => (
                <div
                  key={portal.id}
                  className="p-4 bg-[#080B12] border border-white/10 rounded space-y-2 hover:border-cyan-500/40 transition-all font-mono"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      [{portal.id}]
                    </span>
                    <span className="text-[10px] text-slate-400 font-sans">{portal.organization}</span>
                  </div>

                  <div className="text-xs font-bold text-white font-sans">{portal.name}</div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {portal.topic}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 underline font-bold"
                    >
                      <span>Ouvrir la source officielle</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {onOpenChatWithPrompt && (
                      <button
                        onClick={() =>
                          onOpenChatWithPrompt(
                            `Comment Gaïa 2 exploite-t-il la source satellitaire [${portal.id}] (${portal.name}) et quelles en sont les limites ?`
                          )
                        }
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        <span>Analyser</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
