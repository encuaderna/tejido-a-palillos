import React from "react";
import { Search } from "lucide-react";

export default function SearchFilter({ search, onSearchChange, level, onLevelChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          placeholder="Buscar punto..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400"
        />
      </div>
      <div className="flex gap-2">
        {[
          { value: "all", label: "Todos" },
          { value: "basic", label: "🧶 Básico" },
          { value: "intermediate", label: "🪡 Intermedio" },
          { value: "advanced", label: "⭐ Avanzado" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => onLevelChange(opt.value)}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
              level === opt.value
                ? "bg-amber-600 text-white"
                : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-50"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}