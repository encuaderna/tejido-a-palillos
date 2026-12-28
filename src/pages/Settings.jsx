import React, { useState } from "react";
import AjustesLectura from "@/components/AjustesLectura";
import PageHeader from "@/components/PageHeader";
import { useTheme } from "@/lib/ThemeContext";
import { Sun, Moon, Monitor, Trash2, AlertTriangle, CheckCircle2 } from "lucide-react";

const ALL_STORAGE_KEYS = [
  "tp_projects",
  "tp_progress",
  "tp_notes",
  "tp_photos",
  "tp_preferences",
  "tp_completed_stitches",
];

function clearAllData() {
  ALL_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  Object.keys(localStorage)
    .filter((k) => k.startsWith("tp_shopping_"))
    .forEach((k) => localStorage.removeItem(k));
}

const THEME_OPTIONS = [
  { key: "light", label: "Claro", Icon: Sun },
  { key: "dark", label: "Oscuro", Icon: Moon },
  { key: "system", label: "Automático (sistema)", Icon: Monitor },
];

export default function Settings() {
  const { dark, followSystem, setTheme } = useTheme();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const currentTheme = followSystem ? "system" : dark ? "dark" : "light";

  const handleThemeSelect = setTheme;

  function handleDeleteAll() {
    clearAllData();
    setDeleted(true);
    setConfirmDelete(false);
  }

  return (
    <div>
      <PageHeader title="Ajustes" subtitle="Preferencias de la aplicación" />

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">

        {/* Tema */}
        <section className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Tema</p>
          </div>
          <div className="p-4 space-y-2">
            {THEME_OPTIONS.map(({ key, label, Icon }) => {
              const active = currentTheme === key;
              return (
                <button
                  key={key}
                  onClick={() => handleThemeSelect(key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                    active
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm font-medium">{label}</span>
                  {active && <CheckCircle2 className="w-4 h-4 ml-auto text-primary" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Lectura */}
        <section className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Lectura y vista</h2>
          </div>
          <div className="p-4"><AjustesLectura /></div>
        </section>

        {/* Eliminar datos */}
        <section className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Datos de la app</p>
          </div>
          <div className="p-4 space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Todos los proyectos, notas, fotos, puntos aprendidos y preferencias se guardan localmente en tu dispositivo.
              Puedes eliminarlos en cualquier momento.
            </p>

            {deleted ? (
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <p className="text-sm font-medium">Todos los datos han sido eliminados.</p>
              </div>
            ) : confirmDelete ? (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 space-y-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive font-medium leading-snug">
                    ¿Confirmas que quieres eliminar <strong>todos</strong> tus datos? Esta acción no se puede deshacer.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleDeleteAll}
                    className="flex items-center gap-1.5 px-4 py-2 bg-destructive text-destructive-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Sí, eliminar todo
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="px-4 py-2 bg-muted text-muted-foreground rounded-xl text-sm hover:bg-muted/80 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setConfirmDelete(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-destructive/10 text-destructive rounded-xl text-sm font-medium hover:bg-destructive/20 transition-colors"
              >
                <Trash2 className="w-4 h-4" /> Eliminar todos mis datos
              </button>
            )}
          </div>
        </section>

        <p className="text-center text-xs text-muted-foreground pb-2">
          Tejido a Palillos · Todos los datos se almacenan solo en este dispositivo
        </p>
      </div>
    </div>
  );
}