import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getProjects, saveProject, deleteProject, getProgress, saveProgress, getNotes, saveNote, deleteNote } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import ProgressBar from "@/components/ProgressBar";
import { Plus, Trash2, CheckSquare, Square, ChevronDown, ChevronUp, StickyNote, X } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pendiente", color: "bg-stone-100 text-stone-600" },
  { value: "in_progress", label: "En progreso", color: "bg-amber-100 text-amber-700" },
  { value: "completed", label: "Completado", color: "bg-emerald-100 text-emerald-700" },
];

export default function Projects() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ name: "", stitch: "", status: "pending", checklist: "" });
  const [noteForm, setNoteForm] = useState({ projectId: null, text: "" });

  useEffect(() => {
    setProjects(getProjects());
    setProgress(getProgress());
    setNotes(getNotes());

    const addName = searchParams.get("add");
    const stitchName = searchParams.get("stitch");
    if (addName) {
      setForm({ name: addName, stitch: stitchName || "", status: "pending", checklist: "" });
      setShowForm(true);
    }
  }, []);

  function handleAdd() {
    if (!form.name.trim()) return;
    const checklistItems = form.checklist ? form.checklist.split("\n").filter(Boolean).map((t) => ({ text: t.trim(), done: false })) : [];
    const updated = saveProject({ name: form.name, stitch: form.stitch, status: form.status, checklist: checklistItems });
    setProjects(updated);
    setForm({ name: "", stitch: "", status: "pending", checklist: "" });
    setShowForm(false);
  }

  function handleDelete(id) {
    setProjects(deleteProject(id));
  }

  function handleStatusChange(project, status) {
    const updated = saveProject({ ...project, status });
    setProjects(updated);
  }

  function handleChecklistToggle(projectId, idx) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const cl = [...(proj.checklist || [])];
    cl[idx] = { ...cl[idx], done: !cl[idx].done };
    const updated = saveProject({ ...proj, checklist: cl });
    setProjects(updated);
  }

  function handleAddNote() {
    if (!noteForm.text.trim() || !noteForm.projectId) return;
    const updated = saveNote({ text: noteForm.text, projectId: noteForm.projectId });
    setNotes(updated);
    setNoteForm({ projectId: null, text: "" });
  }

  function handleDeleteNote(id) {
    setNotes(deleteNote(id));
  }

  function getProjectProgress(proj) {
    if (!proj.checklist || proj.checklist.length === 0) return 0;
    return proj.checklist.filter((c) => c.done).length;
  }

  return (
    <div>
      <PageHeader title="Mis Proyectos" subtitle="Gestiona y sigue tus proyectos de tejido" />

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full flex items-center justify-center gap-2 bg-amber-600 text-white py-3 rounded-xl font-medium hover:bg-amber-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nuevo Proyecto
        </button>

        {showForm && (
          <div className="bg-white rounded-2xl p-4 border border-stone-200 space-y-3">
            <input
              placeholder="Nombre del proyecto"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <input
              placeholder="Punto asociado (opcional)"
              value={form.stitch}
              onChange={(e) => setForm({ ...form, stitch: e.target.value })}
              className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <textarea
              placeholder="Checklist (un paso por línea)"
              value={form.checklist}
              onChange={(e) => setForm({ ...form, checklist: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <div className="flex gap-2">
              <button onClick={handleAdd} className="px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium">Guardar</button>
              <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-stone-100 text-stone-600 rounded-xl text-sm">Cancelar</button>
            </div>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-16 text-stone-400">
            <p className="text-3xl mb-2">📁</p>
            <p className="text-sm">Aún no tienes proyectos</p>
            <p className="text-xs mt-1">Explora la biblioteca y agrega proyectos sugeridos</p>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((proj) => {
              const isExpanded = expanded === proj.id;
              const done = getProjectProgress(proj);
              const total = proj.checklist?.length || 0;
              const projNotes = notes.filter((n) => n.projectId === proj.id);
              const statusInfo = STATUS_OPTIONS.find((s) => s.value === proj.status) || STATUS_OPTIONS[0];

              return (
                <div key={proj.id} className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
                  <button
                    onClick={() => setExpanded(isExpanded ? null : proj.id)}
                    className="w-full p-4 text-left"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-stone-800 text-sm">{proj.name}</h3>
                        {proj.stitch && <p className="text-xs text-stone-500 mt-0.5">🧶 {proj.stitch}</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${statusInfo.color}`}>{statusInfo.label}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
                      </div>
                    </div>
                    {total > 0 && <ProgressBar value={done} max={total} className="mt-2" />}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-3 border-t border-stone-50 pt-3">
                      {/* Status */}
                      <div className="flex gap-2">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleStatusChange(proj, opt.value)}
                            className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${
                              proj.status === opt.value ? opt.color + " font-medium" : "bg-stone-50 text-stone-400"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {/* Checklist */}
                      {proj.checklist && proj.checklist.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-stone-500">Checklist</p>
                          {proj.checklist.map((item, i) => (
                            <button
                              key={i}
                              onClick={() => handleChecklistToggle(proj.id, i)}
                              className="flex items-center gap-2 w-full text-left"
                            >
                              {item.done ? (
                                <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                              ) : (
                                <Square className="w-4 h-4 text-stone-300 flex-shrink-0" />
                              )}
                              <span className={`text-sm ${item.done ? "line-through text-stone-400" : "text-stone-700"}`}>
                                {item.text}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Notes */}
                      <div>
                        <p className="text-xs font-medium text-stone-500 mb-2 flex items-center gap-1">
                          <StickyNote className="w-3 h-3" /> Notas
                        </p>
                        {projNotes.map((n) => (
                          <div key={n.id} className="flex items-start gap-2 bg-amber-50 rounded-lg p-2 mb-1.5">
                            <p className="text-xs text-stone-700 flex-1">{n.text}</p>
                            <button onClick={() => handleDeleteNote(n.id)} className="text-stone-400 hover:text-red-400">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                        <div className="flex gap-2 mt-1.5">
                          <input
                            placeholder="Agregar nota..."
                            value={noteForm.projectId === proj.id ? noteForm.text : ""}
                            onFocus={() => setNoteForm({ ...noteForm, projectId: proj.id })}
                            onChange={(e) => setNoteForm({ projectId: proj.id, text: e.target.value })}
                            className="flex-1 px-3 py-1.5 text-xs border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-200"
                          />
                          <button
                            onClick={handleAddNote}
                            className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg text-xs font-medium"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDelete(proj.id)}
                        className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 mt-2"
                      >
                        <Trash2 className="w-3 h-3" /> Eliminar proyecto
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}