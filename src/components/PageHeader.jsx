import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PageHeader({ title, subtitle, back = false }) {
  const navigate = useNavigate();

  return (
    <div className="bg-card border-b border-border px-4 pt-5 pb-4 sticky top-0 z-10">
      <div className="max-w-2xl mx-auto">
        {back && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-amber-700 dark:hover:text-amber-400 text-sm mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver</span>
          </button>
        )}
        <h1 className="text-xl font-bold text-foreground font-heading leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}