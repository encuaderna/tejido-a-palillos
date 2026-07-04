import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches, toggleStitchCompleted } from "@/lib/storageHelper";
import LevelBadge from "@/components/LevelBadge";
import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Circle, AlertTriangle, Lightbulb, Package, Wrench, ChevronDown, ChevronUp } from "lucide-react";

export default function StitchDetail() {
  const { id } = useParams();
  const stitch = STITCHES.find((s) => s.id === id);
  const [completed, setCompleted] = useState([]);
  const [showErrors, setShowErrors] = useState(false);
  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    setCompleted(getCompletedStitches());
  }, []);

  if (!stitch) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-stone-400">
        <p className="text-4xl mb-2">🧶</p>
        <p>Punto no encontrado</p>
        <Link to="/biblioteca" className="text-amber-600 text-sm mt-2">Volver a la biblioteca</Link>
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

      {/* Image */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img src={stitch.image} alt={stitch.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <LevelBadge level={stitch.level} size="md" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">
        {/* Description & Complete toggle */}
        <div>
          <p className="text-sm text-stone-600 leading-relaxed">{stitch.description}</p>
          <button
            onClick={handleToggle}
            className={`mt-3 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              isCompleted
                ? "bg-emerald-100 text-emerald-700"
                : "bg-stone-100 text-stone-600 hover:bg-amber-50 hover:text-amber-700"
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            {isCompleted ? "Completado ✓" : "Marcar como aprendido"}
          </button>
        </div>

        {/* Materials */}
        <section>
          <h3 className="flex items-center gap-2 font-semibold text-stone-800 mb-2">
            <Package className="w-4 h-4 text-amber-600" /> Materiales
          </h3>
          <ul className="space-y-1">
            {stitch.materials.map((m, i) => (
              <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span> {m}
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section>
          <h3 className="flex items-center gap-2 font-semibold text-stone-800 mb-3">
            <Wrench className="w-4 h-4 text-amber-600" /> Pasos
          </h3>
          <ol className="space-y-3">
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
          <h3 className="flex items-center gap-2 font-semibold text-amber-800 mb-2">
            <Lightbulb className="w-4 h-4" /> Consejos
          </h3>
          <ul className="space-y-1.5">
            {stitch.tips.map((t, i) => (
              <li key={i} className="text-sm text-amber-900/80 flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">💡</span> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Common Errors */}
        <section>
          <button
            onClick={() => setShowErrors(!showErrors)}
            className="flex items-center justify-between w-full bg-red-50 rounded-xl p-3 border border-red-100"
          >
            <span className="flex items-center gap-2 font-semibold text-red-800 text-sm">
              <AlertTriangle className="w-4 h-4" /> Errores comunes y soluciones
            </span>
            {showErrors ? <ChevronUp className="w-4 h-4 text-red-400" /> : <ChevronDown className="w-4 h-4 text-red-400" />}
          </button>
          {showErrors && (
            <div className="mt-3 space-y-3">
              {stitch.commonErrors.map((err, i) => (
                <div key={i} className="bg-white rounded-xl p-3 border border-stone-100">
                  <p className="text-sm font-medium text-red-700 mb-1">❌ {err}</p>
                  <p className="text-sm text-emerald-700">✅ {stitch.solutions[i]}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Projects */}
        <section>
          <button
            onClick={() => setShowProjects(!showProjects)}
            className="flex items-center justify-between w-full bg-emerald-50 rounded-xl p-3 border border-emerald-100"
          >
            <span className="flex items-center gap-2 font-semibold text-emerald-800 text-sm">
              📁 3 Proyectos sugeridos
            </span>
            {showProjects ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
          </button>
          {showProjects && (
            <div className="mt-3 space-y-3">
              {stitch.projects.map((proj, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-stone-100">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-stone-800 text-sm">{proj.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 capitalize">{proj.level}</span>
                  </div>
                  <div className="flex gap-3 text-xs text-stone-500 mb-3">
                    <span>⏱ {proj.time}</span>
                    <span>🧶 {proj.materials.length} materiales</span>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    {proj.steps.map((step, j) => (
                      <p key={j} className="text-xs text-stone-600 flex gap-2">
                        <span className="text-amber-500 font-bold">{j + 1}.</span> {step}
                      </p>
                    ))}
                  </div>
                  <Link
                    to={`/proyectos?add=${encodeURIComponent(proj.name)}&stitch=${stitch.name}`}
                    className="text-xs text-amber-600 font-medium hover:text-amber-700"
                  >
                    + Agregar a mis proyectos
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