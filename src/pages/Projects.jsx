import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProjects, saveProject, deleteProject, getNotes, saveNote, deleteNote } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import ProgressBar from "@/components/ProgressBar";
import { Plus, Trash2, CheckSquare, Square, ChevronDown, ChevronUp, StickyNote, X } from "lucide-react";
import ShoppingList from "@/components/ShoppingList";
import YarnCalculator from "@/components/YarnCalculator";
import ProjectExport from "@/components/ProjectExport";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pendiente", color: "bg-muted text-muted-foreground", dot: "bg-stone-400" },
  { value: "in_progress", label: "En progreso", color: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
  { value: "completed", label: "Completado", color: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
];

export default function Projects() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ name: "", stitch: "", status: "pending", checklist: "" });
  const [noteInput, setNoteInput] = useState({});
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setProjects(getProjects());
    setNotes(getNotes());
    const addName = searchParams.get("add");
    const stitchName = searchParams.get("stitch");
    if (addName) {
      // Sanitize URL params: strip tags and limit length
      const safeName = addName.replace(/<[^>]*>/g, "").slice(0, 100);
      const safeStitch = (stitchName || "").replace(/<[^>]*>/g, "").slice(0, 100);
      setForm({ name: safeName, stitch: safeStitch, status: "pending", checklist: "" });
      setShowForm(true);
    }
  }, []);

  function handleAdd() {
    if (!form.name.trim()) return;
    const checklistItems = form.checklist
      ? form.checklist.split("\n").filter(Boolean).map((t) => ({ text: t.trim(), done: false }))
      : [];
    const updated = saveProject({ name: form.name, stitch: form.stitch, status: form.status, checklist: checklistItems });
    setProjects(updated);
    setForm({ name: "", stitch: "", status: "pending", checklist: "" });
    setShowForm(false);
  }

  function handleStatusChange(project, status) {
    setProjects(saveProject({ ...project, status }));
  }

  function handleChecklistToggle(projectId, idx) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const cl = (proj.checklist || []).map((item, i) => i === idx ? { ...item, done: !item.done } : item);
    setProjects(saveProject({ ...proj, checklist: cl }));
  }

  function handleAddNote(projectId) {
    const text = noteInput[projectId]?.trim();
    if (!text) return;
    setNotes(saveNote({ text, projectId }));
    setNoteInput((prev) => ({ ...prev, [projectId]: "" }));
  }

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter((p) => p.status === filter);

  const counts = {
    all: projects.length,
    pending: projects.filter((p) => p.status === "pending").length,
    in_progress: projects.filter((p) => p.status === "in_progress").length,
    completed: projects.filter((p) => p.status === "completed").length,
  };

  return (
    <div>
      <PageHeader title="Mis Proyectos" subtitle="Gestiona y sigue tus proyectos de tejido" />

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Add Button */}
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full flex items-center justify-center gap-2 bg-amber-700 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-amber-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nuevo Proyecto
        </button>

        {/* Form */}
        {showForm && (
          <div className="bg-card rounded-2xl p-4 border border-border space-y-3">
            <h3 className="font-semibold text-foreground text-sm">Nuevo proyecto</h3>
            <input
              placeholder="Nombre del proyecto *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <input
              placeholder="Punto asociado (ej: Punto Derecho)"
              value={form.stitch}
              onChange={(e) => setForm({ ...form, stitch: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Pasos del proyecto (uno por línea)</label>
              <textarea
                placeholder={"Montar puntos\nTejer cuerpo\nCerrar puntos\nRematar hebras"}
                value={form.checklist}
                onChange={(e) => setForm({ ...form, checklist: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleAdd} className="px-4 py-2 bg-amber-700 text-white rounded-xl text-sm font-medium">
                Guardar
              </button>
              <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-muted text-muted-foreground rounded-xl text-sm">
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Yarn Calculator */}
        <YarnCalculator />

        {/* Filter Tabs */}
        {projects.length > 0 && (
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {[
              { key: "all", label: "Todos" },
              { key: "in_progress", label: "En progreso" },
              { key: "pending", label: "Pendiente" },
              { key: "completed", label: "Completado" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  filter === tab.key
                    ? "bg-amber-700 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted"
                }`}
              >
                {tab.label} {counts[tab.key] > 0 && <span className="ml-0.5">({counts[tab.key]})</span>}
              </button>
            ))}
          </div>
        )}

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-14 text-muted-foreground">
            <p className="text-3xl mb-2">📁</p>
            <p className="text-sm font-medium text-muted-foreground">
              {projects.length === 0 ? "Aún no tienes proyectos" : "Sin proyectos en esta categoría"}
            </p>
            {projects.length === 0 && (
              <p className="text-xs mt-1 text-muted-foreground">Explora la biblioteca y agrega proyectos sugeridos</p>
            )}
          </div>
        )}

        {/* Projects List */}
        <div className="space-y-3">
          {filteredProjects.map((proj) => {
            const isExpanded = expanded === proj.id;
            const done = proj.checklist?.filter((c) => c.done).length || 0;
            const total = proj.checklist?.length || 0;
            const projNotes = notes.filter((n) => n.projectId === proj.id);
            const statusInfo = STATUS_OPTIONS.find((s) => s.value === proj.status) || STATUS_OPTIONS[0];

            return (
              <div key={proj.id} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                {/* Card Header */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : proj.id)}
                  className="w-full p-4 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${statusInfo.dot}`} />
                        <h3 className="font-semibold text-foreground text-sm truncate">{proj.name}</h3>
                      </div>
                      {proj.stitch && (
                        <p className="text-xs text-muted-foreground ml-4">🧶 {proj.stitch}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                    </div>
                  </div>
                  {total > 0 && (
                    <div className="mt-2.5 ml-4">
                      <ProgressBar value={done} max={total} />
                    </div>
                  )}
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-border pt-3 space-y-4">
                    {/* Status selector */}
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold uppercase mb-1.5 tracking-wide">Estado</p>
                      <div className="flex gap-1.5">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleStatusChange(proj, opt.value)}
                            className={`text-xs px-3 py-1.5 rounded-lg transition-colors font-medium ${
                              proj.status === opt.value ? opt.color : "bg-muted text-muted-foreground hover:bg-muted"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Checklist */}
                    {total > 0 && (
                      <div>
                        <p className="text-xs text-muted-foreground font-semibold uppercase mb-2 tracking-wide">Pasos</p>
                        <div className="space-y-1.5">
                          {proj.checklist.map((item, i) => (
                            <button
                              key={i}
                              onClick={() => handleChecklistToggle(proj.id, i)}
                              className="flex items-start gap-2 w-full text-left group"
                            >
                              {item.done ? (
                                <CheckSquare className="w-4 h-4 text-emerald-700 dark:text-emerald-300 flex-shrink-0 mt-0.5" />
                              ) : (
                                <Square className="w-4 h-4 text-muted-foreground/60 flex-shrink-0 mt-0.5 group-hover:text-foreground" />
                              )}
                              <span className={`text-sm leading-snug ${item.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                                {item.text}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Shopping List */}
                    {proj.stitch && <ShoppingList project={proj} />}

                    {/* Notes */}
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold uppercase mb-2 tracking-wide flex items-center gap-1">
                        <StickyNote className="w-3 h-3" /> Notas
                      </p>
                      {projNotes.map((n) => (
                        <div key={n.id} className="flex items-start gap-2 bg-amber-50 dark:bg-amber-950/40 rounded-lg p-2.5 mb-1.5">
                          <p className="text-xs text-foreground flex-1 leading-relaxed">{n.text}</p>
                          <button onClick={() => setNotes(deleteNote(n.id))} className="text-muted-foreground hover:text-red-400 transition-colors flex-shrink-0">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <div className="flex gap-2">
                        <input
                          placeholder="Agregar nota..."
                          value={noteInput[proj.id] || ""}
                          onChange={(e) => setNoteInput((prev) => ({ ...prev, [proj.id]: e.target.value }))}
                          onKeyDown={(e) => e.key === "Enter" && handleAddNote(proj.id)}
                          className="flex-1 px-3 py-1.5 text-xs border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-200"
                        />
                        <button
                          onClick={() => handleAddNote(proj.id)}
                          className="px-3 py-1.5 bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-bold hover:bg-amber-200 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Export */}
                    <ProjectExport project={proj} />

                    {/* Delete */}
                    <button
                      onClick={() => {
                        setProjects(deleteProject(proj.id));
                        setExpanded(null);
                      }}
                      className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Eliminar proyecto
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}