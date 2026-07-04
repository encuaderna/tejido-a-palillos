import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Library, FolderKanban, TrendingUp, Camera, Share2, HelpCircle } from "lucide-react";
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
  { path: "/compartir", label: "Compartir", icon: Share2, color: "bg-pink-100 text-pink-700" },
  { path: "/ayuda", label: "Ayuda", icon: HelpCircle, color: "bg-stone-100 text-stone-700" },
];

export default function Home() {
  const [completed, setCompleted] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    setProjects(getProjects());
  }, []);

  const suggested = STITCHES.filter((s) => !completed.includes(s.id)).slice(0, 3);
  const totalStitches = STITCHES.length;
  const completedCount = completed.length;

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 px-4 pt-8 pb-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm text-amber-700 font-medium mb-1">🧶 Tejido a Palillos</p>
          <h1 className="text-3xl font-bold text-stone-800 font-heading leading-tight">
            Aprende a tejer<br />paso a paso
          </h1>
          <p className="text-stone-600 mt-2 text-sm">
            {completedCount === 0
              ? "Comienza tu viaje en el tejido a palillos."
              : `Has aprendido ${completedCount} de ${totalStitches} puntos. ¡Sigue así!`}
          </p>
          {completedCount > 0 && (
            <ProgressBar value={completedCount} max={totalStitches} label="Tu progreso general" className="mt-4" />
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        {/* Quick Links */}
        <div className="grid grid-cols-4 gap-3">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${link.color}`}>
                <link.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-medium text-stone-600 text-center leading-tight">{link.label}</span>
            </Link>
          ))}
        </div>

        {/* Suggested Stitches */}
        {suggested.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-stone-800">Siguiente punto por aprender</h2>
              <Link to="/biblioteca" className="text-xs text-amber-600 font-medium">Ver todos →</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {suggested.map((s) => (
                <StitchCard key={s.id} stitch={s} completed={completed.includes(s.id)} />
              ))}
            </div>
          </section>
        )}

        {/* Active Projects */}
        {projects.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-stone-800">Proyectos activos</h2>
              <Link to="/proyectos" className="text-xs text-amber-600 font-medium">Ver todos →</Link>
            </div>
            <div className="space-y-2">
              {projects.filter(p => p.status !== "completed").slice(0, 3).map((p) => (
                <Link
                  key={p.id}
                  to="/proyectos"
                  className="flex items-center gap-3 bg-white rounded-xl p-3 border border-stone-100"
                >
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-800 truncate">{p.name}</p>
                    <p className="text-xs text-stone-500">{p.status === "in_progress" ? "En progreso" : "Pendiente"}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Tip of the day */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100">
          <p className="text-xs font-semibold text-amber-700 mb-1">💡 Consejo del día</p>
          <p className="text-sm text-stone-700">
            Antes de empezar un proyecto, siempre teje una muestra de tensión de 10x10 cm. 
            Esto te asegura que el tamaño final coincida con el patrón.
          </p>
        </div>
      </div>
    </div>
  );
}