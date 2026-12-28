import React, { useState, useEffect } from "react";
import { STITCHES, LEVELS } from "@/lib/knittingData";
import { getCompletedStitches, getProjects } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import ProgressBar from "@/components/ProgressBar";
import { CheckCircle2, Circle, Award } from "lucide-react";
import { Link } from "react-router-dom";

const LEVEL_ORDER = ["basic", "intermediate", "advanced"];

export default function Progress() {
  const [completed, setCompleted] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    setProjects(getProjects());
  }, []);

  const totalStitches = STITCHES.length;
  const completedCount = completed.length;
  const completedProjects = projects.filter((p) => p.status === "completed").length;
  const inProgressProjects = projects.filter((p) => p.status === "in_progress").length;
  const totalPct = totalStitches > 0 ? Math.round((completedCount / totalStitches) * 100) : 0;

  const levelMilestones = ["básico", "intermedio", "avanzado"];
  const unlockedLevel = LEVEL_ORDER.findIndex((lk) => {
    const stitches = STITCHES.filter((s) => s.level === lk);
    return stitches.some((s) => !completed.includes(s.id));
  });

  return (
    <div>
      <PageHeader title="Mi Progreso" subtitle="Tu avance en el aprendizaje del tejido" />

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">

        {/* Big Progress Ring / Summary */}
        <div className="bg-gradient-to-br from-amber-50 dark:from-amber-950/40 to-orange-50 rounded-2xl p-5 border border-amber-100 dark:border-amber-900">
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#e7e5e4" strokeWidth="8" />
                <circle
                  cx="40" cy="40" r="34" fill="none"
                  stroke="#d97706" strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 34}`}
                  strokeDashoffset={`${2 * Math.PI * 34 * (1 - totalPct / 100)}`}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-amber-700 dark:text-amber-300">{totalPct}%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">
                {completedCount} de {totalStitches} puntos
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">aprendidos en total</p>
              {completedCount === 0 && (
                <p className="text-xs text-amber-700 dark:text-amber-300 mt-2">¡Empieza con el Punto Derecho! 🧶</p>
              )}
              {completedCount > 0 && completedCount < totalStitches && (
                <Link to="/aprende" className="inline-block text-xs text-amber-700 dark:text-amber-300 font-semibold mt-2 hover:underline">
                  Continuar aprendiendo →
                </Link>
              )}
              {completedCount === totalStitches && (
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold mt-2">🎉 ¡Completaste todos los puntos!</p>
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-card rounded-2xl p-3.5 text-center border border-border">
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{completedCount}</p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-tight">Puntos<br />aprendidos</p>
          </div>
          <div className="bg-card rounded-2xl p-3.5 text-center border border-border">
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{completedProjects}</p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-tight">Proyectos<br />terminados</p>
          </div>
          <div className="bg-card rounded-2xl p-3.5 text-center border border-border">
            <p className="text-2xl font-bold text-blue-500">{inProgressProjects}</p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-tight">En<br />progreso</p>
          </div>
        </div>

        {/* Per Level */}
        {LEVEL_ORDER.map((levelKey) => {
          const level = LEVELS[levelKey];
          const stitches = STITCHES.filter((s) => s.level === levelKey);
          const done = stitches.filter((s) => completed.includes(s.id)).length;
          const isComplete = done === stitches.length;

          return (
            <div key={levelKey} className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-base">{level.icon}</span>
                  <h2 className="font-semibold text-foreground text-sm">{level.label}</h2>
                  {isComplete && <Award className="w-4 h-4 text-amber-700 dark:text-amber-300 ml-1" />}
                  <span className="text-xs text-muted-foreground ml-auto">{done}/{stitches.length}</span>
                </div>
                <div className="mt-2">
                  <ProgressBar value={done} max={stitches.length} />
                </div>
              </div>
              <div className="px-4 py-2 divide-y divide-border">
                {stitches.map((s) => {
                  const isDone = completed.includes(s.id);
                  return (
                    <Link
                      key={s.id}
                      to={`/punto/${s.id}`}
                      className="flex items-center gap-2.5 py-2.5 group"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 flex-shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-muted-foreground/60 flex-shrink-0" />
                      )}
                      <span className={`text-sm flex-1 ${isDone ? "text-muted-foreground line-through" : "text-foreground group-hover:text-amber-700"} transition-colors`}>
                        {s.name}
                      </span>
                      {!isDone && (
                        <span className="text-xs text-amber-700 dark:text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">Ir →</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}