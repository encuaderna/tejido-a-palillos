import React, { useState, useEffect } from "react";
import { ShoppingCart, CheckSquare, Square, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { STITCHES } from "@/lib/knittingData";

function getStorageKey(projectId) {
  return `tp_shopping_${projectId}`;
}

function loadChecked(projectId) {
  try {
    const raw = localStorage.getItem(getStorageKey(projectId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveChecked(projectId, checked) {
  try {
    localStorage.setItem(getStorageKey(projectId), JSON.stringify(checked));
  } catch {}
}

export default function ShoppingList({ project }) {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState({});

  // Find materials from the associated stitch
  const stitch = STITCHES.find(
    (s) => s.name.toLowerCase() === (project.stitch || "").toLowerCase()
  );
  const materials = stitch?.materials || [];

  useEffect(() => {
    setChecked(loadChecked(project.id));
  }, [project.id]);

  useEffect(() => {
    if (open) setChecked(loadChecked(project.id));
  }, [open]);

  if (materials.length === 0) return null;

  function toggle(item) {
    const updated = { ...checked, [item]: !checked[item] };
    setChecked(updated);
    saveChecked(project.id, updated);
  }

  function reset() {
    setChecked({});
    saveChecked(project.id, {});
  }

  const doneCount = materials.filter((m) => checked[m]).length;

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left"
      >
        <p className="text-[10px] text-stone-400 font-semibold uppercase tracking-wide flex items-center gap-1.5">
          <ShoppingCart className="w-3 h-3" /> Lista de compras
          {doneCount > 0 && (
            <span className="text-emerald-500">({doneCount}/{materials.length})</span>
          )}
        </p>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-stone-300" /> : <ChevronDown className="w-3.5 h-3.5 text-stone-300" />}
      </button>

      {open && (
        <div className="mt-2 bg-stone-50 rounded-xl p-3 space-y-2">
          {materials.map((item) => (
            <button
              key={item}
              onClick={() => toggle(item)}
              className="flex items-center gap-2 w-full text-left group"
            >
              {checked[item] ? (
                <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-stone-300 flex-shrink-0 group-hover:text-stone-400" />
              )}
              <span className={`text-sm leading-snug ${checked[item] ? "line-through text-stone-300" : "text-stone-700"}`}>
                {item}
              </span>
            </button>
          ))}

          {doneCount > 0 && (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-600 transition-colors mt-1 pt-1 border-t border-stone-200 w-full"
            >
              <RotateCcw className="w-3 h-3" /> Reiniciar lista
            </button>
          )}
        </div>
      )}
    </div>
  );
}