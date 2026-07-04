import React, { useState, useEffect } from "react";
import { STITCHES, LEVELS } from "@/lib/knittingData";
import { getCompletedStitches, getProjects } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import ProgressBar from "@/components/ProgressBar";
import { CheckCircle2, Circle } from "lucide-react";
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

  return (
    <div>
      <PageHeader title="Mi Progreso" subtitle="Tu avance en el aprendizaje del tejido" />

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Overall Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center border border-stone-100">
            <p className="text-2xl font-bold text-amber-700">{completedCount}</p>
            <p className="text-xs text-stone-500 mt-1">Puntos aprendidos</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-stone-100">
            <p className="text-2xl font-bold text-emerald-600">{completedProjects}</p>
            <p className="text-xs text-stone-500 mt-1">Proyectos terminados</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-stone-100">
            <p className="text-2xl font-bold text-blue-600">{inProgressProjects}</p>
            <p className="text-xs text-stone-500 mt-1">En progreso</p>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-2xl p-4 border border-stone-100">
          <h3 className="font-semibold text-stone-800 mb-3">Progreso general</h3>
          <ProgressBar value={completedCount} max={totalStitches} label={`${completedCount} de ${totalStitches} puntos`} />
        </div>

        {/* Per Level */}
        {LEVEL_ORDER.map((levelKey) => {
          const level = LEVELS[levelKey];
          const stitches = STITCHES.filter((s) => s.level === levelKey);
          const done = stitches.filter((s) => completed.includes(s.id)).length;

          return (
            <div key={levelKey} className="bg-white rounded-2xl p-4 border border-stone-100">
              <div className="flex items-center gap-2 mb-3">
                <span>{level.icon}</span>
                <h3 className="font-semibold text-stone-800">{level.label}</h3>
                <span className="text-xs text-stone-500 ml-auto">{done}/{stitches.length}</span>
              </div>
              <ProgressBar value={done} max={stitches.length} className="mb-3" />
              <div className="space-y-1.5">
                {stitches.map((s) => {
                  const isDone = completed.includes(s.id);
                  return (
                    <Link
                      key={s.id}
                      to={`/punto/${s.id}`}
                      className="flex items-center gap-2 py-1"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Circle className="w-4 h-4 text-stone-300" />
                      )}
                      <span className={`text-sm ${isDone ? "text-stone-500" : "text-stone-700"}`}>{s.name}</span>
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