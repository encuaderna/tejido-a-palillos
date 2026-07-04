import React from "react";
import { Link } from "react-router-dom";
import { LEVELS } from "@/lib/knittingData";
import { CheckCircle2 } from "lucide-react";

export default function StitchCard({ stitch, completed = false }) {
  const level = LEVELS[stitch.level];

  return (
    <Link
      to={`/punto/${stitch.id}`}
      className="group block bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-border active:scale-[0.98]"
    >
      <div className="relative h-32 sm:h-36 overflow-hidden bg-stone-100">
        <div className="absolute inset-0 flex items-center justify-center text-3xl text-stone-200 select-none">🧶</div>
        <img
          src={stitch.image}
          alt={stitch.name}
          loading="lazy"
          className="relative w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        {completed && (
          <div className="absolute top-2 right-2 bg-emerald-500 text-white rounded-full p-1 shadow">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent h-12" />
        <div className="absolute bottom-2 left-2">
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${level.color}`}>
            {level.icon} {level.label}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-card-foreground font-heading text-sm leading-snug">{stitch.name}</h3>
        <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2 leading-snug">{stitch.description}</p>
      </div>
    </Link>
  );
}