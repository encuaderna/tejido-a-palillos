import React from "react";
import { Link } from "react-router-dom";
import { LEVELS } from "@/lib/knittingData";
import { CheckCircle2 } from "lucide-react";
import StitchImage from "@/components/StitchImage";

export default function StitchCard({ stitch, completed = false }) {
  const level = LEVELS[stitch.level];

  return (
    <Link
      to={`/punto/${stitch.id}`}
      className="group block bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-border active:scale-[0.98]"
    >
      <div className="relative h-32 sm:h-36 overflow-hidden bg-muted">
        <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
          <StitchImage
            spriteCol={stitch.spriteCol}
            spriteRow={stitch.spriteRow}
            fallbackSrc={stitch.image}
            alt={stitch.name}
          />
        </div>
        {completed && (
          <div className="absolute top-2 right-2 bg-emerald-700 text-white rounded-full p-1 shadow">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent h-12" />
        <div className="absolute bottom-2 left-2 rounded-full bg-card">
          <span className={`block text-xs px-1.5 py-0.5 rounded-full font-semibold ${level.color}`}>
            {level.icon} {level.label}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h2 className="font-semibold text-card-foreground font-heading text-sm leading-snug">{stitch.name}</h2>
        <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2 leading-snug">{stitch.description}</p>
      </div>
    </Link>
  );
}