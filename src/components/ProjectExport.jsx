import React from "react";
import { FileText } from "lucide-react";
import { STITCHES } from "@/lib/knittingData";

// Mismos factores que YarnCalculator para consistencia
const STITCH_FACTORS = {
  "punto derecho": 1.6, "punto revés": 1.6, "punto bobo": 1.9,
  "punto jersey": 1.5, "punto elástico 1x1": 2.2, "punto arroz": 1.8,
  "trenzas": 2.6, "punto calado": 1.4, "jacquard": 2.0,
  "punto brioche": 2.8, "intarsia": 1.9,
};

function getEstimatedMeters(stitchName) {
  const key = (stitchName || "").toLowerCase();
  const factor = Object.entries(STITCH_FACTORS).find(([k]) => key.includes(k))?.[1];
  return factor || null;
}

export default function ProjectExport({ project }) {
  const stitch = STITCHES.find(
    (s) => s.name.toLowerCase() === (project.stitch || "").toLowerCase()
  );
  const materials = stitch?.materials || [];
  const done = project.checklist?.filter((c) => c.done).length || 0;
  const total = project.checklist?.length || 0;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const factor = getEstimatedMeters(project.stitch);

  function handlePrint() {
    const statusMap = { pending: "Pendiente", in_progress: "En progreso", completed: "Completado" };
    const materialsHtml = materials.length
      ? `<ul>${materials.map((m) => `<li>${m}</li>`).join("")}</ul>`
      : "<p>—</p>";
    const stepsHtml = total > 0
      ? `<ol>${project.checklist.map((c) => `<li style="text-decoration:${c.done ? "line-through" : "none"};color:${c.done ? "#9ca3af" : "#111"}">${c.text}</li>`).join("")}</ol>`
      : "<p>—</p>";
    const yarnHtml = factor
      ? `<p>Con un tejido estándar (prenda ~50×60 cm): <strong>~${Math.ceil(50 * 60 * factor * 1.15)} m</strong> ≈ ${Math.ceil(Math.ceil(50 * 60 * factor * 1.15) / 100)} ovillos de 100 m.<br><em>Ajusta según el tamaño real de tu prenda.</em></p>`
      : "<p>Ingresa los datos en la Calculadora ovillos para obtener el estimado.</p>";

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <title>Ficha técnica – ${project.name}</title>
  <style>
    body { font-family: Georgia, serif; max-width: 680px; margin: 40px auto; color: #111; font-size: 15px; line-height: 1.6; }
    h1 { font-size: 22px; border-bottom: 2px solid #4A7C96; padding-bottom: 6px; color: #1B2A35; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: .05em; color: #4A7C96; margin-top: 24px; margin-bottom: 6px; }
    ul, ol { padding-left: 20px; margin: 0; }
    li { margin-bottom: 4px; }
    .meta { display: flex; gap: 24px; font-size: 13px; color: #555; margin-bottom: 16px; }
    .badge { background: #D9E3EA; border-radius: 4px; padding: 2px 8px; font-size: 12px; font-weight: bold; color: #1B2A35; }
    .progress { background: #e5e7eb; border-radius: 4px; height: 8px; margin-top: 4px; }
    .progress-fill { background: #4A7C96; height: 8px; border-radius: 4px; width: ${pct}%; }
    footer { margin-top: 40px; font-size: 11px; color: #aaa; border-top: 1px solid #eee; padding-top: 8px; }
    @media print { body { margin: 20px; } }
  </style>
</head>
<body>
  <h1>🧶 ${project.name}</h1>
  <div class="meta">
    <span>Estado: <span class="badge">${statusMap[project.status] || project.status}</span></span>
    ${project.stitch ? `<span>Punto: <strong>${project.stitch}</strong></span>` : ""}
    ${total > 0 ? `<span>Avance: <strong>${done}/${total} pasos (${pct}%)</strong></span>` : ""}
  </div>
  ${total > 0 ? `<div class="progress"><div class="progress-fill"></div></div>` : ""}

  <h2>Materiales necesarios</h2>
  ${materialsHtml}

  <h2>Estimado de lana</h2>
  ${yarnHtml}

  <h2>Pasos del proyecto</h2>
  ${stepsHtml}

  <footer>Ficha generada el ${new Date().toLocaleDateString("es-CL")} · App de Tejido a Palillos</footer>
</body>
</html>`;

    const win = window.open("", "_blank");
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 400);
  }

  return (
    <button
      onClick={handlePrint}
      className="flex items-center gap-2 text-xs text-primary border border-primary/30 bg-primary/5 hover:bg-primary/10 px-3 py-2 rounded-lg transition-colors font-semibold w-full justify-center"
    >
      <FileText className="w-3.5 h-3.5" />
      Exportar ficha técnica (PDF / imprimir)
    </button>
  );
}