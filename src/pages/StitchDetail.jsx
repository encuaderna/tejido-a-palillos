import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches, toggleStitchCompleted } from "@/lib/storageHelper";
import LevelBadge from "@/components/LevelBadge";
import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Circle, AlertTriangle, Lightbulb, Package, List, ChevronDown, ChevronUp } from "lucide-react";
import StitchProjects from "@/components/StitchProjects";
import StitchImage from "@/components/StitchImage";

export default function StitchDetail() {
  const { id } = useParams();
  const stitch = STITCHES.find((s) => s.id === id);
  const [completed, setCompleted] = useState([]);
  const [showErrors, setShowErrors] = useState(false);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    window.scrollTo(0, 0);
  }, [id]);

  if (!stitch) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-muted-foreground px-4">
        <p className="text-4xl mb-3">🧶</p>
        <p className="text-muted-foreground font-medium">Punto no encontrado</p>
        <Link to="/biblioteca" className="text-amber-700 dark:text-amber-300 text-sm mt-3 font-medium hover:underline">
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
      <div className="relative h-44 sm:h-60 overflow-hidden bg-secondary">
        <div className="absolute inset-0">
          <StitchImage
            spriteCol={stitch.spriteCol}
            spriteRow={stitch.spriteRow}
            fallbackSrc={stitch.image}
            alt={stitch.name}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <LevelBadge level={stitch.level} size="md" />
        </div>
        {/* Mark as done overlay */}
        <button
          onClick={handleToggle}
          className={`absolute bottom-3 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow transition-all ${
            isCompleted
              ? "bg-primary text-primary-foreground"
              : "bg-card/90 text-foreground hover:bg-primary/10 hover:text-primary"
          }`}
        >
          {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
          {isCompleted ? "Aprendido" : "Marcar aprendido"}
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">{stitch.description}</p>

        {/* Materials */}
        <section>
          <SectionTitle icon={<Package className="w-4 h-4" />} title="Materiales necesarios" />
          <ul className="mt-3 space-y-1.5">
            {stitch.materials.map((m, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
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
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground leading-relaxed pt-0.5">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Tips */}
        <section className="bg-secondary rounded-2xl p-4 border border-border">
          <SectionTitle icon={<Lightbulb className="w-4 h-4 text-amber-700 dark:text-amber-300" />} title="Consejos" amber />
          <ul className="mt-3 space-y-2">
            {stitch.tips.map((t, i) => (
              <li key={i} className="text-sm text-foreground flex items-start gap-2 leading-relaxed">
                <span className="flex-shrink-0 mt-0.5">💡</span> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Common Errors */}
        <section>
          <button
            onClick={() => setShowErrors(!showErrors)}
            className="flex items-center justify-between w-full bg-muted rounded-2xl p-3.5 border border-border text-left"
          >
            <span className="flex items-center gap-2 font-semibold text-foreground text-sm font-heading">
              <AlertTriangle className="w-4 h-4" />
              Errores comunes y cómo corregirlos
            </span>
            {showErrors ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
          </button>
          {showErrors && (
            <div className="mt-2 space-y-2">
              {stitch.commonErrors.map((err, i) => (
                <div key={i} className="bg-card rounded-xl p-3.5 border border-border">
                  <p className="text-sm font-medium text-destructive mb-2 flex items-start gap-2">
                    <span className="flex-shrink-0">❌</span> {err}
                  </p>
                  {stitch.solutions?.[i] && (
                    <p className="text-sm text-emerald-700 dark:text-emerald-300 flex items-start gap-2 leading-relaxed">
                      <span className="flex-shrink-0">✅</span> {stitch.solutions[i]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Projects */}
        <StitchProjects projects={stitch.projects} stitchName={stitch.name} />
      </div>
    </div>
  );
}

function SectionTitle({ icon, title, amber = false }) {
  return (
    <div className={`flex items-center gap-2 font-semibold text-sm font-heading ${amber ? "text-foreground" : "text-foreground"}`}>
      <span className="text-primary">{icon}</span>
      {title}
    </div>
  );
}