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
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left px-4 py-3 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-4 h-4 text-emerald-700 dark:text-emerald-300 flex-shrink-0" />
          <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Lista tienda</span>
          {doneCount > 0 && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900 px-1.5 py-0.5 rounded-full">{doneCount}/{materials.length}</span>
          )}
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4 text-emerald-400" />}
      </button>

      {open && (
        <div className="p-3 bg-card space-y-2">
          {materials.map((item) => (
            <button
              key={item}
              onClick={() => toggle(item)}
              className="flex items-center gap-2 w-full text-left group"
            >
              {checked[item] ? (
                <CheckSquare className="w-4 h-4 text-emerald-700 dark:text-emerald-300 flex-shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-muted-foreground flex-shrink-0 group-hover:text-foreground" />
              )}
              <span className={`text-sm leading-snug ${checked[item] ? "line-through text-muted-foreground" : "text-foreground"}`}>
                {item}
              </span>
            </button>
          ))}

          {doneCount > 0 && (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mt-1 pt-1 border-t border-border w-full"
            >
              <RotateCcw className="w-3 h-3" /> Reiniciar lista
            </button>
          )}
        </div>
      )}
    </div>
  );
}