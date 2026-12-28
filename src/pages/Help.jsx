import React, { useState } from "react";
import { COMMON_DIFFICULTIES } from "@/lib/knittingData";
import PageHeader from "@/components/PageHeader";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Help() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <PageHeader title="Ayuda" subtitle="Dificultades comunes y cómo resolverlas" />

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        <p className="text-sm text-muted-foreground mb-4">
          Aquí encontrarás las dificultades más frecuentes al tejer a palillos, con señales para identificarlas, 
          causas, correcciones paso a paso y consejos para prevenirlas.
        </p>

        {COMMON_DIFFICULTIES.map((diff) => {
          const isOpen = expanded === diff.id;
          return (
            <div key={diff.id} className="bg-card rounded-2xl border border-border overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : diff.id)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{diff.icon}</span>
                  <span className="font-semibold text-foreground text-sm">{diff.title}</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                  <div className="bg-amber-50 dark:bg-amber-950/40 rounded-xl p-3">
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 mb-1">🔍 Señal</p>
                    <p className="text-sm text-foreground">{diff.signal}</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-red-800 mb-1">❓ Causa</p>
                    <p className="text-sm text-foreground">{diff.cause}</p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-3">
                    <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">🔧 Corrección</p>
                    <p className="text-sm text-foreground">{diff.correction}</p>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-blue-800 mb-1">🛡️ Prevención</p>
                    <p className="text-sm text-foreground">{diff.prevention}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* General Tips */}
        <div className="bg-gradient-to-r from-amber-50 dark:from-amber-950/40 to-orange-50 rounded-2xl p-5 border border-amber-100 dark:border-amber-900 mt-6">
          <h2 className="font-semibold text-amber-800 dark:text-amber-300 mb-3">📚 Consejos generales</h2>
          <ul className="space-y-2">
            {[
              "Empieza con lana gruesa y palillos grandes: es más fácil ver los puntos.",
              "Practica cada punto nuevo con una muestra antes de usarlo en un proyecto.",
              "No tengas miedo de deshacer: es parte normal del aprendizaje.",
              "Teje en un lugar bien iluminado para ver mejor los puntos.",
              "Toma descansos cada 30-45 minutos para relajar las manos.",
              "Únete a una comunidad de tejido para compartir y aprender.",
            ].map((tip, i) => (
              <li key={i} className="text-sm text-foreground flex items-start gap-2">
                <span className="text-amber-700 dark:text-amber-300 mt-0.5">✦</span> {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}