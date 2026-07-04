import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Library, FolderKanban, TrendingUp, Camera, HelpCircle } from "lucide-react";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches, getProjects } from "@/lib/storageHelper";
import StitchCard from "@/components/StitchCard";
import ProgressBar from "@/components/ProgressBar";

const QUICK_LINKS = [
  { path: "/aprende", label: "Aprende", icon: BookOpen, color: "bg-amber-100 text-amber-700" },
  { path: "/biblioteca", label: "Biblioteca", icon: Library, color: "bg-rose-100 text-rose-700" },
  { path: "/proyectos", label: "Proyectos", icon: FolderKanban, color: "bg-emerald-100 text-emerald-700" },
  { path: "/progreso", label: "Progreso", icon: TrendingUp, color: "bg-blue-100 text-blue-700" },
  { path: "/fotos", label: "Mis Fotos", icon: Camera, color: "bg-purple-100 text-purple-700" },
  { path: "/ayuda", label: "Ayuda", icon: HelpCircle, color: "bg-stone-100 text-stone-600" },
];

const DAILY_TIPS = [
  "Antes de empezar un proyecto, teje una muestra de tensión de 10×10 cm para asegurar el tamaño final.",
  "Cuenta tus puntos al final de cada vuelta. Detectar errores temprano es mucho más fácil que deshacer 20 vueltas.",
  "Usa marcadores de puntos en las costuras y cambios de patrón: te orientan sin interrumpir el ritmo.",
  "Si la tensión te queda muy apretada, prueba con palillos un número mayor al recomendado.",
  "Al cambiar de ovillo, hazlo al inicio de una vuelta, nunca en el medio, para que el nudo quede en el borde.",
];

export default function Home() {
  const [completed, setCompleted] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tipIndex] = useState(() => new Date().getDate() % DAILY_TIPS.length);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    setProjects(getProjects());
  }, []);

  const suggested = STITCHES.filter((s) => !completed.includes(s.id)).slice(0, 3);
  const totalStitches = STITCHES.length;
  const completedCount = completed.length;
  const activeProjects = projects.filter((p) => p.status !== "completed");

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4 pt-8 pb-6 border-b border-amber-100/50">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs text-amber-600 font-semibold tracking-wide uppercase mb-1">🧶 Tejido a Palillos</p>
          <h1 className="text-2xl font-bold text-stone-800 font-heading leading-tight">
            {completedCount === 0 ? "¡Comienza a tejer!" : `¡Hola! Sigues avanzando 💪`}
          </h1>
          <p className="text-stone-500 mt-1 text-sm">
            {completedCount === 0
              ? "Aprende puntos paso a paso, lleva proyectos y mejora tu técnica."
              : `${completedCount} de ${totalStitches} puntos aprendidos · ${activeProjects.length} proyecto${activeProjects.length !== 1 ? "s" : ""} activo${activeProjects.length !== 1 ? "s" : ""}`}
          </p>
          {completedCount > 0 && (
            <div className="mt-4 bg-white/70 backdrop-blur rounded-xl p-3 border border-amber-100">
              <ProgressBar value={completedCount} max={totalStitches} label="Progreso total" />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-7">
        {/* Quick Links */}
        <section>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-md active:scale-95 transition-all"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${link.color}`}>
                  <link.icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-[10px] font-medium text-stone-600 text-center leading-tight">{link.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Suggested Stitches */}
        {suggested.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold text-stone-800">
                {completedCount === 0 ? "Por dónde empezar" : "Próximos puntos"}
              </h2>
              <Link to="/biblioteca" className="text-xs text-amber-600 font-semibold">Ver todos →</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {suggested.map((s) => (
                <StitchCard key={s.id} stitch={s} completed={false} />
              ))}
            </div>
          </section>
        )}

        {/* Active Projects */}
        {activeProjects.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold text-stone-800">Proyectos activos</h2>
              <Link to="/proyectos" className="text-xs text-amber-600 font-semibold">Ver todos →</Link>
            </div>
            <div className="space-y-2">
              {activeProjects.slice(0, 3).map((p) => {
                const done = p.checklist?.filter((c) => c.done).length || 0;
                const total = p.checklist?.length || 0;
                return (
                  <Link
                    key={p.id}
                    to="/proyectos"
                    className="flex items-center gap-3 bg-white rounded-xl p-3 border border-stone-100 hover:border-amber-200 transition-colors"
                  >
                    <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 flex-shrink-0">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-stone-800 truncate">{p.name}</p>
                      {total > 0 ? (
                        <div className="mt-1">
                          <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-500 rounded-full transition-all"
                              style={{ width: `${Math.round((done / total) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-stone-400 mt-0.5">{done}/{total} pasos</p>
                        </div>
                      ) : (
                        <p className="text-xs text-stone-400">{p.status === "in_progress" ? "En progreso" : "Pendiente"}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Tip */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
          <p className="text-xs font-bold text-amber-700 mb-1.5 uppercase tracking-wide">💡 Consejo del día</p>
          <p className="text-sm text-stone-700 leading-relaxed">{DAILY_TIPS[tipIndex]}</p>
        </div>
      </div>
    </div>
  );
}