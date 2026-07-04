import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches, toggleStitchCompleted } from "@/lib/storageHelper";
import LevelBadge from "@/components/LevelBadge";
import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Circle, AlertTriangle, Lightbulb, Package, List, ChevronDown, ChevronUp, Plus } from "lucide-react";

export default function StitchDetail() {
  const { id } = useParams();
  const stitch = STITCHES.find((s) => s.id === id);
  const [completed, setCompleted] = useState([]);
  const [showErrors, setShowErrors] = useState(false);
  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    window.scrollTo(0, 0);
  }, [id]);

  if (!stitch) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-stone-400 px-4">
        <p className="text-4xl mb-3">🧶</p>
        <p className="text-stone-600 font-medium">Punto no encontrado</p>
        <Link to="/biblioteca" className="text-amber-600 text-sm mt-3 font-medium hover:underline">
          ← Volver a la biblioteca
        </Link>
      </div>
    );
  }

  const isCompleted = completed.includes(stitch.id);

  function handleToggle() {
    const updated = toggleStitchCompleted(stitch.id);
    setCompleted(updated);
  }

  return (
    <div>
      <PageHeader title={stitch.name} back />

      {/* Hero image */}
      <div className="relative h-44 sm:h-60 overflow-hidden bg-stone-200">
        <div className="absolute inset-0 flex items-center justify-center text-6xl text-stone-300 select-none">🧶</div>
        <img
          src={stitch.image}
          alt={stitch.name}
          className="relative w-full h-full object-cover"
          loading="eager"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <LevelBadge level={stitch.level} size="md" />
        </div>
        {/* Mark as done overlay */}
        <button
          onClick={handleToggle}
          className={`absolute bottom-3 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow transition-all ${
            isCompleted
              ? "bg-emerald-500 text-white"
              : "bg-white/90 text-stone-700 hover:bg-emerald-50 hover:text-emerald-700"
          }`}
        >
          {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
          {isCompleted ? "Aprendido" : "Marcar aprendido"}
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">

        {/* Description */}
        <p className="text-sm text-stone-600 leading-relaxed">{stitch.description}</p>

        {/* Materials */}
        <section>
          <SectionTitle icon={<Package className="w-4 h-4" />} title="Materiales necesarios" />
          <ul className="mt-3 space-y-1.5">
            {stitch.materials.map((m, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-2" />
                {m}
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section>
          <SectionTitle icon={<List className="w-4 h-4" />} title="Pasos" />
          <ol className="mt-3 space-y-3">
            {stitch.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-stone-700 leading-relaxed pt-0.5">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Tips */}
        <section className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
          <SectionTitle icon={<Lightbulb className="w-4 h-4 text-amber-600" />} title="Consejos" amber />
          <ul className="mt-3 space-y-2">
            {stitch.tips.map((t, i) => (
              <li key={i} className="text-sm text-amber-900/80 flex items-start gap-2 leading-relaxed">
                <span className="flex-shrink-0 mt-0.5">💡</span> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Common Errors */}
        <section>
          <button
            onClick={() => setShowErrors(!showErrors)}
            className="flex items-center justify-between w-full bg-rose-50 rounded-2xl p-3.5 border border-rose-100 text-left"
          >
            <span className="flex items-center gap-2 font-semibold text-rose-800 text-sm">
              <AlertTriangle className="w-4 h-4" />
              Errores comunes y cómo corregirlos
            </span>
            {showErrors ? <ChevronUp className="w-4 h-4 text-rose-400" /> : <ChevronDown className="w-4 h-4 text-rose-400" />}
          </button>
          {showErrors && (
            <div className="mt-2 space-y-2">
              {stitch.commonErrors.map((err, i) => (
                <div key={i} className="bg-white rounded-xl p-3.5 border border-stone-100">
                  <p className="text-sm font-medium text-rose-700 mb-2 flex items-start gap-2">
                    <span className="flex-shrink-0">❌</span> {err}
                  </p>
                  {stitch.solutions?.[i] && (
                    <p className="text-sm text-emerald-700 flex items-start gap-2 leading-relaxed">
                      <span className="flex-shrink-0">✅</span> {stitch.solutions[i]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Projects */}
        <section>
          <button
            onClick={() => setShowProjects(!showProjects)}
            className="flex items-center justify-between w-full bg-emerald-50 rounded-2xl p-3.5 border border-emerald-100 text-left"
          >
            <span className="flex items-center gap-2 font-semibold text-emerald-800 text-sm">
              📁 Proyectos sugeridos ({stitch.projects.length})
            </span>
            {showProjects ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
          </button>
          {showProjects && (
            <div className="mt-2 space-y-3">
              {stitch.projects.map((proj, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-stone-100">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-stone-800 text-sm">{proj.name}</h4>
                    <span className="flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 capitalize">{proj.level}</span>
                  </div>
                  <div className="flex gap-3 text-xs text-stone-400 mb-3">
                    <span>⏱ {proj.time}</span>
                    <span>🧶 {proj.materials.length} materiales</span>
                  </div>
                  <ol className="space-y-1 mb-3">
                    {proj.steps.map((step, j) => (
                      <li key={j} className="text-xs text-stone-600 flex gap-2">
                        <span className="text-amber-500 font-bold flex-shrink-0">{j + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <Link
                    to={`/proyectos?add=${encodeURIComponent(proj.name)}&stitch=${encodeURIComponent(stitch.name)}`}
                    className="inline-flex items-center gap-1 text-xs text-amber-600 font-semibold hover:text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg"
                  >
                    <Plus className="w-3 h-3" /> Agregar a mis proyectos
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function SectionTitle({ icon, title, amber = false }) {
  return (
    <div className={`flex items-center gap-2 font-semibold text-sm ${amber ? "text-amber-800" : "text-stone-800"}`}>
      <span className="text-amber-600">{icon}</span>
      {title}
    </div>
  );
}