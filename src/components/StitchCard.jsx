import React from "react";
import { Link } from "react-router-dom";
import { LEVELS } from "@/lib/knittingData";
import { CheckCircle2 } from "lucide-react";

export default function StitchCard({ stitch, completed = false }) {
  const level = LEVELS[stitch.level];

  return (
    <Link
      to={`/punto/${stitch.id}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-stone-100"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={stitch.image}
          alt={stitch.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {completed && (
          <div className="absolute top-2 right-2 bg-emerald-500 text-white rounded-full p-1">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        )}
        <div className="absolute bottom-2 left-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${level.color}`}>
            {level.icon} {level.label}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-stone-800 text-sm">{stitch.name}</h3>
        <p className="text-xs text-stone-500 mt-1 line-clamp-2">{stitch.description}</p>
      </div>
    </Link>
  );
}