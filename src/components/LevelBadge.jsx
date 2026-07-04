import React from "react";
import { LEVELS } from "@/lib/knittingData";

export default function LevelBadge({ level, size = "sm" }) {
  const info = LEVELS[level];
  if (!info) return null;

  const sizes = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${info.color} ${sizes[size]}`}>
      {info.icon} {info.label}
    </span>
  );
}