import React, { useState, useEffect, useRef } from "react";
import { getPhotos, savePhoto, deletePhoto, getProjects } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import { Camera, Trash2, X, Image as ImageIcon } from "lucide-react";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);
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
      const updated = savePhoto({
        dataUrl: ev.target.result,
        name: file.name,
        projectId: "",
        caption: "",
      });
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

  function handleAssignProject(photoId, projectId) {
    const photo = photos.find((p) => p.id === photoId);
    if (!photo) return;
    const updated = photos.map((p) => (p.id === photoId ? { ...p, projectId } : p));
    localStorage.setItem("tp_photos", JSON.stringify(updated));
    setPhotos(updated);
  }

  function handleCaption(photoId, caption) {
    const updated = photos.map((p) => (p.id === photoId ? { ...p, caption } : p));
    localStorage.setItem("tp_photos", JSON.stringify(updated));
    setPhotos(updated);
  }

  return (
    <div>
      <PageHeader title="Mis Fotos" subtitle="Galería de tu proceso y resultados" />

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="w-full flex items-center justify-center gap-2 bg-amber-600 text-white py-3 rounded-xl font-medium hover:bg-amber-700 transition-colors disabled:opacity-50"
        >
          <Camera className="w-4 h-4" /> {uploading ? "Cargando..." : "Subir Foto"}
        </button>

        {photos.length === 0 ? (
          <div className="text-center py-16 text-stone-400">
            <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-40" />
            <p className="text-sm">Aún no tienes fotos</p>
            <p className="text-xs mt-1">Sube fotos de tu proceso de tejido</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo) => (
              <button
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img src={photo.dataUrl} alt={photo.caption || photo.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img src={selectedPhoto.dataUrl} alt="" className="w-full rounded-t-2xl" />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <input
                placeholder="Agrega una descripción..."
                value={selectedPhoto.caption || ""}
                onChange={(e) => {
                  handleCaption(selectedPhoto.id, e.target.value);
                  setSelectedPhoto({ ...selectedPhoto, caption: e.target.value });
                }}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-200"
              />
              <select
                value={selectedPhoto.projectId || ""}
                onChange={(e) => {
                  handleAssignProject(selectedPhoto.id, e.target.value);
                  setSelectedPhoto({ ...selectedPhoto, projectId: e.target.value });
                }}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-200"
              >
                <option value="">Sin proyecto asociado</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <button
                onClick={() => handleDelete(selectedPhoto.id)}
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600"
              >
                <Trash2 className="w-3 h-3" /> Eliminar foto
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}