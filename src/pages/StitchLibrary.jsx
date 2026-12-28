import React, { useState, useEffect } from "react";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches } from "@/lib/storageHelper";
import StitchCard from "@/components/StitchCard";
import SearchFilter from "@/components/SearchFilter";
import PageHeader from "@/components/PageHeader";

export default function StitchLibrary() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    setCompleted(getCompletedStitches());
  }, []);

  const filtered = STITCHES.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                          s.description.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = level === "all" || s.level === level;
    return matchesSearch && matchesLevel;
  });

  return (
    <div>
      <PageHeader title="Biblioteca de Puntos" subtitle={`${STITCHES.length} puntos disponibles`} />
      <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <SearchFilter search={search} onSearchChange={setSearch} level={level} onLevelChange={setLevel} />
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">🧶</p>
            <p className="text-sm mt-2">No se encontraron puntos</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filtered.map((s) => (
              <StitchCard key={s.id} stitch={s} completed={completed.includes(s.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}