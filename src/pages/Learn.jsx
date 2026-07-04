import React, { useState, useEffect } from "react";
import { STITCHES, LEVELS } from "@/lib/knittingData";
import { getCompletedStitches } from "@/lib/storageHelper";
import StitchCard from "@/components/StitchCard";
import ProgressBar from "@/components/ProgressBar";
import PageHeader from "@/components/PageHeader";

const LEVEL_ORDER = ["basic", "intermediate", "advanced"];

const LEVEL_DESCRIPTIONS = {
  basic: "Domina los fundamentos: montaje, punto derecho, revés y cierre.",
  intermediate: "Combina puntos, da forma al tejido y crea texturas variadas.",
  advanced: "Técnicas complejas: calados, trenzas, jacquard y más.",
};

export default function Learn() {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    setCompleted(getCompletedStitches());
  }, []);

  const totalDone = completed.length;
  const total = STITCHES.length;

  return (
    <div>
      <PageHeader title="Aprende por Niveles" subtitle="Avanza de básico a avanzado, paso a paso" />

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-8">
        {/* Overall mini bar */}
        {totalDone > 0 && (
          <div className="bg-card rounded-xl px-4 py-3 border border-border">
            <ProgressBar value={totalDone} max={total} label={`Progreso total: ${totalDone} de ${total} puntos`} />
          </div>
        )}

        {LEVEL_ORDER.map((levelKey) => {
          const level = LEVELS[levelKey];
          const stitches = STITCHES.filter((s) => s.level === levelKey);
          const done = stitches.filter((s) => completed.includes(s.id)).length;
          const isUnlocked = levelKey === "basic" || STITCHES.filter((s) => s.level === "basic").every((s) => completed.includes(s.id)) || levelKey !== "advanced";

          return (
            <section key={levelKey}>
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{level.icon}</span>
                  <h2 className="text-base font-bold text-foreground font-heading">{level.label}</h2>
                  <span className="text-xs text-muted-foreground ml-auto font-medium">{done}/{stitches.length}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2 ml-7">{LEVEL_DESCRIPTIONS[levelKey]}</p>
                <div className="ml-7">
                  <ProgressBar value={done} max={stitches.length} />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {stitches.map((s) => (
                  <StitchCard key={s.id} stitch={s} completed={completed.includes(s.id)} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}