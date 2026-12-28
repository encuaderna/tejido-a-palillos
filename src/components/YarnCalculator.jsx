import React, { useState } from "react";
import { Calculator } from "lucide-react";

// metros de lana por cm² según tipo de punto (aproximado, lana media, palillo nº5)
const STITCH_FACTORS = {
  "punto-derecho":    { label: "Punto Derecho", factor: 1.6 },
  "punto-bobo":       { label: "Punto Bobo",    factor: 1.9 },
  "punto-jersey":     { label: "Punto Jersey",  factor: 1.5 },
  "punto-elastico":   { label: "Punto Elástico 1x1", factor: 2.2 },
  "punto-arroz":      { label: "Punto Arroz",   factor: 1.8 },
  "trenzas":          { label: "Trenzas",       factor: 2.6 },
  "punto-calado":     { label: "Punto Calado",  factor: 1.4 },
  "jacquard":         { label: "Jacquard",      factor: 2.0 },
  "punto-brioche":    { label: "Punto Brioche", factor: 2.8 },
  "intarsia":         { label: "Intarsia",      factor: 1.9 },
};

const NEEDLE_FACTORS = {
  "3-4":  { label: "Nº 3–4 (lana fina)",  f: 1.3 },
  "5-6":  { label: "Nº 5–6 (lana media)", f: 1.0 },
  "7-8":  { label: "Nº 7–8 (lana gruesa)",f: 0.75 },
  "9-10": { label: "Nº 9–10 (super bulky)",f: 0.55 },
};

export default function YarnCalculator() {
  const [open, setOpen] = useState(false);
  const [stitch, setStitch] = useState("punto-jersey");
  const [needle, setNeedle] = useState("5-6");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState(null);

  function calculate() {
    const w = parseFloat(width);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    const area = w * h;
    const stitchFactor = STITCH_FACTORS[stitch].factor;
    const needleFactor = NEEDLE_FACTORS[needle].f;
    const metros = Math.ceil(area * stitchFactor * needleFactor * 1.15); // +15% margen
    setResult(metros);
  }

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 transition-colors text-left"
      >
        <Calculator className="w-4 h-4 text-amber-700 dark:text-amber-300 flex-shrink-0" />
        <span className="text-sm font-semibold text-amber-800 dark:text-amber-300">Calculadora ovillos</span>
        <span className="ml-auto text-xs text-muted-foreground">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3 bg-card space-y-3">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Estima los metros de lana según el tipo de punto y el tamaño de la prenda.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground font-semibold uppercase tracking-wide block mb-1">Ancho (cm)</label>
              <input
                type="number"
                min="1"
                placeholder="ej: 50"
                value={width}
                onChange={(e) => { setWidth(e.target.value); setResult(null); }}
                className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-semibold uppercase tracking-wide block mb-1">Largo (cm)</label>
              <input
                type="number"
                min="1"
                placeholder="ej: 60"
                value={height}
                onChange={(e) => { setHeight(e.target.value); setResult(null); }}
                className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-muted-foreground font-semibold uppercase tracking-wide block mb-1">Tipo de punto</label>
            <select
              value={stitch}
              onChange={(e) => { setStitch(e.target.value); setResult(null); }}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
            >
              {Object.entries(STITCH_FACTORS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-muted-foreground font-semibold uppercase tracking-wide block mb-1">Palillo</label>
            <select
              value={needle}
              onChange={(e) => { setNeedle(e.target.value); setResult(null); }}
              className="w-full px-3 py-2 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background"
            >
              {Object.entries(NEEDLE_FACTORS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          <button
            onClick={calculate}
            className="w-full py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Calcular
          </button>

          {result !== null && (
            <div className="bg-primary/10 rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground mb-0.5">Estimación (incluye 15% de margen)</p>
              <p className="text-2xl font-bold text-primary font-heading">{result} m</p>
              <p className="text-xs text-muted-foreground mt-1">
                ≈ {Math.ceil(result / 100)} ovillo{Math.ceil(result / 100) !== 1 ? "s" : ""} de 100 m
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}