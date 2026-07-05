import React from "react";

const SPRITE_URL = "https://media.base44.com/images/public/6a499333676168de5ddceb6b/c33cbe9c8_Gemini_Generated_Image_nx6ym1nx6ym1nx6y.png";
const COLS = 5;
const ROWS = 3;

/**
 * spriteCol: 0-indexed column (0–4)
 * spriteRow: 0-indexed row (0–2)
 * className: extra classes for the container
 * fallbackSrc: URL to use if no sprite position given
 */
export default function StitchImage({ spriteCol, spriteRow, fallbackSrc, className = "", alt = "" }) {
  if (spriteCol === undefined || spriteRow === undefined) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        onError={(e) => { e.target.style.display = "none"; }}
      />
    );
  }

  const xPct = (spriteCol / (COLS - 1)) * 100;
  const yPct = (spriteRow / (ROWS - 1)) * 100;

  return (
    <div
      className={`w-full h-full ${className}`}
      style={{
        backgroundImage: `url(${SPRITE_URL})`,
        backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
        backgroundPosition: `${xPct}% ${yPct}%`,
        backgroundRepeat: "no-repeat",
      }}
      role="img"
      aria-label={alt}
    />
  );
}