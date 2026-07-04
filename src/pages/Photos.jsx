import React, { useState, useEffect, useRef } from "react";
import { getPhotos, savePhoto, deletePhoto, getProjects } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import { Camera, Trash2, X, Image as ImageIcon, Tag } from "lucide-react";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [filterProject, setFilterProject] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    setPhotos(getPhotos());
    setProjects(getProjects());
  }, []);

  function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const updated = savePhoto({ dataUrl: ev.target.result, name: file.name, projectId: "", caption: "" });
      setPhotos(updated);
      setUploading(false);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleDelete(id) {
    setPhotos(deletePhoto(id));
    setSelectedPhoto(null);
  }

  function updatePhoto(id, changes) {
    const updated = photos.map((p) => (p.id === id ? { ...p, ...changes } : p));
    localStorage.setItem("tp_photos", JSON.stringify(updated));
    setPhotos(updated);
    if (selectedPhoto?.id === id) setSelectedPhoto((prev) => ({ ...prev, ...changes }));
  }

  const projectMap = Object.fromEntries(projects.map((p) => [p.id, p.name]));

  const filtered = filterProject
    ? photos.filter((p) => p.projectId === filterProject)
    : photos;

  // Group by project for display
  const noProject = filtered.filter((p) => !p.projectId);
  const withProject = projects
    .map((proj) => ({ proj, items: filtered.filter((p) => p.projectId === proj.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      <PageHeader title="Mis Fotos" subtitle="Galería de tu proceso y resultados" />

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        {/* Upload + Filter */}
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleUpload} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex-1 flex items-center justify-center gap-2 bg-amber-600 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-amber-700 transition-colors disabled:opacity-50"
          >
            <Camera className="w-4 h-4" />
            {uploading ? "Cargando..." : "Agregar foto"}
          </button>
        </div>

        {/* Project filter pills */}
        {projects.length > 0 && photos.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setFilterProject("")}
              className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                !filterProject ? "bg-amber-600 text-white" : "bg-stone-100 text-stone-600"
              }`}
            >
              Todas
            </button>
            {projects.filter(p => photos.some(ph => ph.projectId === p.id)).map((p) => (
              <button
                key={p.id}
                onClick={() => setFilterProject(filterProject === p.id ? "" : p.id)}
                className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  filterProject === p.id ? "bg-amber-600 text-white" : "bg-stone-100 text-stone-600"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        )}

        {photos.length === 0 ? (
          <div className="text-center py-16 text-stone-300">
            <ImageIcon className="w-14 h-14 mx-auto mb-3 opacity-50" />
            <p className="text-sm font-medium text-stone-500">Aún no tienes fotos</p>
            <p className="text-xs mt-1 text-stone-400">Documenta tu proceso de tejido</p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Photos with project */}
            {withProject.map(({ proj, items }) => (
              <div key={proj.id}>
                <p className="text-xs font-semibold text-stone-500 mb-2 flex items-center gap-1">
                  <Tag className="w-3 h-3" /> {proj.name}
                </p>
                <PhotoGrid photos={items} onSelect={setSelectedPhoto} />
              </div>
            ))}
            {/* Photos without project */}
            {noProject.length > 0 && (
              <div>
                {withProject.length > 0 && (
                  <p className="text-xs font-semibold text-stone-400 mb-2">Sin proyecto</p>
                )}
                <PhotoGrid photos={noProject} onSelect={setSelectedPhoto} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/85 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedPhoto(null); }}
        >
          <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-md max-h-[92vh] overflow-y-auto">
            <div className="relative">
              <img src={selectedPhoto.dataUrl} alt="" className="w-full max-h-72 object-cover rounded-t-3xl sm:rounded-t-2xl" />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <input
                placeholder="Añade una descripción..."
                value={selectedPhoto.caption || ""}
                onChange={(e) => updatePhoto(selectedPhoto.id, { caption: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <div>
                <label className="text-xs text-stone-500 mb-1 block">Proyecto asociado</label>
                <select
                  value={selectedPhoto.projectId || ""}
                  onChange={(e) => updatePhoto(selectedPhoto.id, { projectId: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 bg-white"
                >
                  <option value="">Sin proyecto</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => handleDelete(selectedPhoto.id)}
                className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-4 h-4" /> Eliminar foto
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PhotoGrid({ photos, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {photos.map((photo) => (
        <button
          key={photo.id}
          onClick={() => onSelect(photo)}
          className="relative aspect-square rounded-xl overflow-hidden group bg-stone-100"
        >
          <img
            src={photo.dataUrl}
            alt={photo.caption || photo.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {photo.caption && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-[10px] text-white leading-tight line-clamp-2">{photo.caption}</p>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}