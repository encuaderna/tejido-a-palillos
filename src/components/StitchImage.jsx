import React from "react";

const SPRITE_URL = "https://media.base44.com/images/public/6a499333676168de5ddceb6b/c33cbe9c8_Gemini_Generated_Image_nx6ym1nx6ym1nx6y.png";

const COLS = 5;
const ROWS = 3;

// The caption in the sprite occupies roughly the bottom 25% of each cell row.
// We want to show only the texture (top 75% of each cell).
// Strategy: render the full sprite as background, sized so each cell = container size.
// Then use a negative bottom margin / clip to hide the caption portion.
// 
// backgroundSize: COLS * 100% wide, ROWS * 100% tall → each cell = exactly container size
// backgroundPosition: col/COLS offset, row/ROWS offset (in % of bgSize - containerSize space)
// That's: xPct = col/(COLS-1)*100, yPct = row/(ROWS-1)*100
//
// To crop captions: wrap in a container that is taller than the card image area,
// clipped by the card's overflow-hidden. The inner div shows the sprite starting from
// the top of the cell. By making the container height = 100% and the inner content
// start at the right Y position, captions fall below the visible area.

export default function StitchImage({ spriteCol, spriteRow, fallbackSrc, alt = "" }) {
  if (spriteCol === undefined || spriteRow === undefined) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => { e.target.style.display = "none"; }}
      />
    );
  }

  // X position: which column
  const xPct = COLS > 1 ? (spriteCol / (COLS - 1)) * 100 : 0;

  // Y position: We need to show row `spriteRow` but hide its caption.
  // Each cell is 1/ROWS of the total image height.
  // backgroundSize is COLS*100% × ROWS*100% so each cell = exactly container size.
  // backgroundPosition Y in CSS % = rowOffset / (totalBgH - containerH)
  //   totalBgH = ROWS * containerH  → totalBgH - containerH = (ROWS-1)*containerH
  //   rowOffset = spriteRow * containerH
  //   yPct = spriteRow / (ROWS - 1) * 100
  //
  // This shows the full cell including caption. To hide caption, we apply a
  // clip: the container has overflow-hidden and the inner div has
  // height: 100% * (texture_fraction) so caption falls outside.
  // We achieve this with a scale trick: make the inner div exactly container height,
  // but tell background to tile as if the cell were (texture_fraction * containerH) tall.
  // 
  // Simpler: use an extra wrapper with a fixed height slightly less than 100%,
  // aligned to the top. The sprite row Y is adjusted accordingly.

  const yPct = ROWS > 1 ? (spriteRow / (ROWS - 1)) * 100 : 0;

  return (
    <div className="w-full h-full overflow-hidden" role="img" aria-label={alt}>
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${SPRITE_URL})`,
          backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
          backgroundPosition: `${xPct}% ${yPct}%`,
          backgroundRepeat: "no-repeat",
          // Scale up slightly so captions (at bottom of each cell) are pushed below container
          transform: "scale(1.3) translateY(-11%)",
          transformOrigin: "top center",
        }}
      />
    </div>
  );
}