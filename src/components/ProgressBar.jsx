import React from "react";

export default function ProgressBar({ value = 0, max = 100, label, className = "" }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-stone-500">{label}</span>
          <span className="text-xs font-semibold text-amber-700">{pct}%</span>
        </div>
      )}
      <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {!label && (
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-stone-400">{value} de {max}</span>
          <span className="text-[10px] font-medium text-amber-600">{pct}%</span>
        </div>
      )}
    </div>
  );
}