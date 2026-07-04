import React from "react";

export default function ProgressBar({ value, max, label, className = "" }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-stone-600">{label}</span>
          <span className="text-xs font-semibold text-amber-700">{pct}%</span>
        </div>
      )}
      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}