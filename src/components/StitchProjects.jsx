import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const LEVEL_CONFIG = {
  niños: {
    label: "Niños",
    icon: "🌟",
    badge: "bg-violet-100 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-900",
    tab: "bg-violet-600 text-white",
    tabInactive: "text-violet-700 dark:text-violet-300 hover:bg-violet-50",
    card: "border-violet-100 dark:border-violet-900 bg-violet-50/30 dark:bg-violet-950/40",
    stepColor: "text-violet-700 dark:text-violet-300",
  },
  básico: {
    label: "Básico",
    icon: "🧶",
    badge: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
    tab: "bg-emerald-700 text-white",
    tabInactive: "text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50",
    card: "border-emerald-100 dark:border-emerald-900 bg-emerald-50/20 dark:bg-emerald-950/40",
    stepColor: "text-emerald-700 dark:text-emerald-300",
  },
  intermedio: {
    label: "Intermedio",
    icon: "🪡",
    badge: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900",
    tab: "bg-amber-700 text-white",
    tabInactive: "text-amber-700 dark:text-amber-300 hover:bg-amber-50",
    card: "border-amber-100 dark:border-amber-900 bg-amber-50/20 dark:bg-amber-950/40",
    stepColor: "text-amber-700 dark:text-amber-300",
  },
  avanzado: {
    label: "Avanzado",
    icon: "⭐",
    badge: "bg-rose-100 text-rose-700 border-rose-200",
    tab: "bg-rose-700 text-white",
    tabInactive: "text-rose-700 dark:text-rose-300 hover:bg-rose-50",
    card: "border-rose-100 dark:border-rose-900 bg-rose-50/20 dark:bg-rose-950/40",
    stepColor: "text-rose-700 dark:text-rose-300",
  },
};

export default function StitchProjects({ projects, stitchName }) {
  const [activeTab, setActiveTab] = useState("niños");

  if (!projects || projects.length === 0) return null;

  const activeProject = projects.find((p) => p.level === activeTab);
  const cfg = LEVEL_CONFIG[activeTab] || LEVEL_CONFIG["básico"];

  return (
    <section>
      <div className="flex items-center gap-2 font-semibold text-sm text-foreground font-heading mb-3">
        <span className="text-primary">📁</span>
        Proyectos por nivel
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {projects.map((p) => {
          const c = LEVEL_CONFIG[p.level] || LEVEL_CONFIG["básico"];
          const isActive = activeTab === p.level;
          return (
            <button
              key={p.level}
              onClick={() => setActiveTab(p.level)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isActive ? c.tab + " border-transparent shadow-sm" : "bg-card border-border " + c.tabInactive
              }`}
            >
              <span>{c.icon}</span>
              {c.label}
              {p.level === "niños" && !isActive && (
                <span className="ml-0.5 text-[11px] bg-violet-100 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 px-1 rounded-full font-bold">KIDS</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active project card */}
      {activeProject && (
        <div className={`rounded-2xl p-4 border ${cfg.card}`}>
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="font-semibold text-foreground font-heading text-sm leading-tight">{activeProject.title}</h3>
              <span className={`inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${cfg.badge}`}>
                {cfg.icon} {cfg.label}
                {activeProject.level === "niños" && <span className="font-bold">· Apto para niños</span>}
              </span>
            </div>
          </div>

          {/* Materials */}
          <div className="mb-3">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Materiales</p>
            <div className="flex flex-wrap gap-1.5">
              {activeProject.materials.map((m, i) => (
                <span key={i} className="text-xs bg-background border border-border text-foreground px-2 py-0.5 rounded-full">
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="mb-3">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Pasos</p>
            <ol className="space-y-1.5">
              {activeProject.steps.map((step, i) => (
                <li key={i} className="flex gap-2 text-xs text-foreground">
                  <span className={`font-bold flex-shrink-0 ${cfg.stepColor}`}>{i + 1}.</span>
                  <span className="leading-relaxed text-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tip */}
          {activeProject.tips && (
            <div className="bg-card/70 rounded-xl px-3 py-2 border border-border mb-3">
              <p className="text-xs text-muted-foreground flex gap-1.5 items-start">
                <span className="flex-shrink-0">💡</span>
                <span className="italic">{activeProject.tips}</span>
              </p>
            </div>
          )}

          {/* CTA */}
          <Link
            to={`/proyectos?add=${encodeURIComponent(activeProject.title)}&stitch=${encodeURIComponent(stitchName)}`}
            className="inline-flex items-center gap-1 text-xs font-semibold hover:opacity-80 bg-primary text-primary-foreground border border-primary px-3 py-1.5 rounded-lg transition-opacity"
          >
            <Plus className="w-3 h-3" /> Agregar a mis proyectos
          </Link>
        </div>
      )}
    </section>
  );
}