import React, { useState, useEffect, useRef } from "react";
import { getPhotos, savePhoto, deletePhoto, getProjects } from "@/lib/storageHelper";
import PageHeader from "@/components/PageHeader";
import PhotoAlbum from "@/components/PhotoAlbum";
import { Camera, Trash2, X, Image as ImageIcon, ArrowLeft } from "lucide-react";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [openAlbumId, setOpenAlbumId] = useState(null); // null = album list; "none" = no-project album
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
      const projectId = openAlbumId && openAlbumId !== "none" ? openAlbumId : "";
      const updated = savePhoto({ dataUrl: ev.target.result, name: file.name, projectId, caption: "" });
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

  // Build albums
  const noProjectPhotos = photos.filter((p) => !p.projectId);
  const projectAlbums = projects
    .map((proj) => ({ proj, items: photos.filter((p) => p.projectId === proj.id) }))
    .filter((a) => a.items.length > 0);

  const totalAlbums = projectAlbums.length + (noProjectPhotos.length > 0 ? 1 : 0);

  // Current album view
  const currentProject = projects.find((p) => p.id === openAlbumId) || null;
  const currentPhotos =
    openAlbumId === "none"
      ? noProjectPhotos
      : openAlbumId
      ? projectAlbums.find((a) => a.proj.id === openAlbumId)?.items || []
      : [];

  return (
    <div>
      <PageHeader
        title={openAlbumId ? (currentProject?.name || "Sin proyecto") : "Mis Fotos"}
        subtitle={openAlbumId ? `${currentPhotos.length} foto${currentPhotos.length !== 1 ? "s" : ""}` : `${totalAlbums} álbum${totalAlbums !== 1 ? "es" : ""}`}
        back={!!openAlbumId}
      />

      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">

        {/* Upload button */}
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleUpload} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-xl font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Camera className="w-4 h-4" />
            {uploading ? "Cargando..." : openAlbumId ? "Agregar foto al álbum" : "Agregar foto"}
          </button>
        </div>

        {/* ── ALBUM LIST VIEW ── */}
        {!openAlbumId && (
          <>
            {photos.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <ImageIcon className="w-14 h-14 mx-auto mb-3 opacity-30" />
                <p className="text-sm font-medium">Aún no tienes fotos</p>
                <p className="text-xs mt-1 opacity-70">Documenta tu proceso de tejido</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {projectAlbums.map(({ proj, items }) => (
                  <PhotoAlbum
                    key={proj.id}
                    project={proj}
                    photos={items}
                    onOpen={() => setOpenAlbumId(proj.id)}
                  />
                ))}
                {noProjectPhotos.length > 0 && (
                  <PhotoAlbum
                    project={null}
                    photos={noProjectPhotos}
                    onOpen={() => setOpenAlbumId("none")}
                  />
                )}
              </div>
            )}
          </>
        )}

        {/* ── ALBUM DETAIL VIEW ── */}
        {openAlbumId && (
          <>
            {currentPhotos.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Este álbum está vacío</p>
                <p className="text-xs mt-1 opacity-70">Agrega fotos usando el botón de arriba</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1.5">
                {currentPhotos.map((photo) => (
                  <button
                    key={photo.id}
                    onClick={() => setSelectedPhoto(photo)}
                    className="relative aspect-square rounded-xl overflow-hidden group bg-muted"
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
            )}

            {/* Back button at bottom */}
            <button
              onClick={() => setOpenAlbumId(null)}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mt-2"
            >
              <ArrowLeft className="w-4 h-4" /> Ver todos los álbumes
            </button>
          </>
        )}
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/85 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedPhoto(null); }}
        >
          <div className="bg-card rounded-t-3xl sm:rounded-2xl w-full sm:max-w-md max-h-[92vh] overflow-y-auto">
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
                className="w-full px-3 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background text-foreground"
              />
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Álbum / Proyecto</label>
                <select
                  value={selectedPhoto.projectId || ""}
                  onChange={(e) => updatePhoto(selectedPhoto.id, { projectId: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-background text-foreground"
                >
                  <option value="">Sin proyecto</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => handleDelete(selectedPhoto.id)}
                className="flex items-center gap-1.5 text-sm text-destructive hover:opacity-80 transition-opacity"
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