import React, { useState, useEffect } from "react";
import { STITCHES, LEVELS } from "@/lib/knittingData";
import { getCompletedStitches } from "@/lib/storageHelper";
import StitchCard from "@/components/StitchCard";
import ProgressBar from "@/components/ProgressBar";
import PageHeader from "@/components/PageHeader";

const LEVEL_ORDER = ["basic", "intermediate", "advanced"];

export default function Learn() {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    setCompleted(getCompletedStitches());
  }, []);

  return (
    <div>
      <PageHeader title="Aprende por Niveles" subtitle="Avanza de básico a avanzado, paso a paso" />

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-8">
        {LEVEL_ORDER.map((levelKey) => {
          const level = LEVELS[levelKey];
          const stitches = STITCHES.filter((s) => s.level === levelKey);
          const done = stitches.filter((s) => completed.includes(s.id)).length;

          return (
            <section key={levelKey}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{level.icon}</span>
                <h2 className="text-lg font-bold text-stone-800">{level.label}</h2>
                <span className="text-xs text-stone-500 ml-auto">{done}/{stitches.length} completados</span>
              </div>
              <ProgressBar value={done} max={stitches.length} className="mb-4" />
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