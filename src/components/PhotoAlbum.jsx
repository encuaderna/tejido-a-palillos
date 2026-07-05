import React from "react";
import { Images, ChevronRight } from "lucide-react";

export default function PhotoAlbum({ project, photos, onOpen }) {
  const cover = photos[photos.length - 1]; // most recent as cover
  const count = photos.length;

  return (
    <button
      onClick={onOpen}
      className="w-full text-left group rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-all shadow-sm hover:shadow-md"
    >
      {/* Cover image strip */}
      <div className="relative h-36 bg-muted overflow-hidden">
        {cover ? (
          <>
            <img
              src={cover.dataUrl}
              alt={project?.name || "Sin proyecto"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Mini strip of remaining photos */}
            {photos.length > 1 && (
              <div className="absolute bottom-0 right-0 flex gap-0.5 p-1">
                {photos.slice(-3, -1).reverse().map((p) => (
                  <img
                    key={p.id}
                    src={p.dataUrl}
                    alt=""
                    className="w-10 h-10 object-cover rounded-lg border-2 border-white/80 shadow"
                  />
                ))}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Images className="w-10 h-10 text-muted-foreground/30" />
          </div>
        )}
      </div>

      {/* Info row */}
      <div className="px-3 py-2.5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground font-heading leading-tight">
            {project?.name || "Sin proyecto"}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {count} {count === 1 ? "foto" : "fotos"}
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </button>
  );
}