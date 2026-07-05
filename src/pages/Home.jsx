import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Library, FolderKanban, TrendingUp, Camera, HelpCircle } from "lucide-react";
import { STITCHES } from "@/lib/knittingData";
import { getCompletedStitches, getProjects } from "@/lib/storageHelper";
import StitchCard from "@/components/StitchCard";
import ProgressBar from "@/components/ProgressBar";

const QUICK_LINKS = [
  { path: "/aprende", label: "Aprende", icon: BookOpen, color: "bg-primary/10 text-primary" },
  { path: "/biblioteca", label: "Biblioteca", icon: Library, color: "bg-primary/20 text-primary" },
  { path: "/proyectos", label: "Proyectos", icon: FolderKanban, color: "bg-secondary text-secondary-foreground" },
  { path: "/progreso", label: "Progreso", icon: TrendingUp, color: "bg-primary/15 text-primary" },
  { path: "/fotos", label: "Mis Fotos", icon: Camera, color: "bg-muted text-muted-foreground" },
  { path: "/ayuda", label: "Ayuda", icon: HelpCircle, color: "bg-secondary text-secondary-foreground" },
];

const VISION_TIPS = [
  "Usa lanas de colores claros y contrastantes: el blanco, amarillo o crema hacen que los puntos sean mucho más fáciles de contar.",
  "Elige palillos de color oscuro o con punta de color para que contrasten con la lana y veas mejor el movimiento.",
  "Trabaja cerca de una fuente de luz directa (lámpara de escritorio) apuntando al tejido, no a tus ojos.",
  "Usa palillos de bambú o madera: no reflejan la luz como los metálicos y reducen el cansancio visual.",
  "Agranda los patrones escritos en papel o en pantalla al 150 % o más antes de tejer; evita descifrar letras pequeñas.",
  "Toma descansos visuales cada 20 minutos: mira un punto lejano por 20 segundos antes de continuar.",
];

const RECYCLE_TIPS = [
  "Deshaz prendas de lana de segunda mano (mercados o tiendas vintage) para recuperar hebra reutilizable: lava el ovillo resultante y déjalo secar tensado.",
  "Guarda los restos de lana en una bolsa; cuando acumules suficiente, úsalos para proyectos pequeños como posavasos, juguetes rellenos o flecos.",
  "Si la lana tiene ondas por haber sido tejida, mójala, estírala con suavidad y cuélgala con un pequeño peso para recuperar su forma recta.",
  "Mezcla restos de distintos colores para crear ovillos degradados: haz nudos de tejedora y corta la cola a ras para que no se noten.",
  "Dona ovillos que no usarás a grupos de tejido comunitario, escuelas de oficios o residencias de adultos mayores.",
  "Evita tirar lana sintética a la basura: lleva estos materiales a puntos de reciclaje textil para reducir microplásticos.",
];

const LEFTY_TIPS = [
  "Sostén el palillo con puntos en tu mano derecha y el palillo vacío en la izquierda — es el espejo de las instrucciones habituales.",
  "Al seguir un gráfico de patrón, lee las vueltas del derecho de izquierda a derecha (al revés que una persona diestra).",
  "Para el montaje inicial, crea el nudo corredizo y trabaja la tensión de la hebra con tu mano dominante izquierda: se sentirá más natural.",
  "Las disminuciones también se invierten: donde una diestra usa K2tog, tú usas SSK, y viceversa, para lograr la misma inclinación visual.",
  "Busca tutoriales en vídeo específicos para zurdas o usa un espejo frente a la pantalla para invertir los movimientos.",
];

const DAILY_TIPS = [
  "Antes de empezar un proyecto, teje una muestra de tensión de 10×10 cm para asegurar el tamaño final.",
  "Cuenta tus puntos al final de cada vuelta. Detectar errores temprano es mucho más fácil que deshacer 20 vueltas.",
  "Usa marcadores de puntos en las costuras y cambios de patrón: te orientan sin interrumpir el ritmo.",
  "Si la tensión te queda muy apretada, prueba con palillos un número mayor al recomendado.",
  "Al cambiar de ovillo, hazlo al inicio de una vuelta, nunca en el medio, para que el nudo quede en el borde.",
];

export default function Home() {
  const [completed, setCompleted] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tipIndex] = useState(() => new Date().getDate() % DAILY_TIPS.length);

  useEffect(() => {
    setCompleted(getCompletedStitches());
    setProjects(getProjects());
  }, []);

  const suggested = STITCHES.filter((s) => !completed.includes(s.id)).slice(0, 3);
  const totalStitches = STITCHES.length;
  const completedCount = completed.length;
  const activeProjects = projects.filter((p) => p.status !== "completed");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-gradient-to-br from-secondary via-background to-muted px-4 pt-8 pb-6 border-b border-border">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs text-primary font-semibold tracking-wide uppercase mb-1">🧶 Tejido a Palillos</p>
          <h1 className="text-2xl font-bold text-foreground font-heading leading-tight">
            {completedCount === 0 ? "¡Comienza a tejer!" : `¡Hola! Sigues avanzando 💪`}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {completedCount === 0
              ? "Aprende puntos paso a paso, lleva proyectos y mejora tu técnica."
              : `${completedCount} de ${totalStitches} puntos aprendidos · ${activeProjects.length} proyecto${activeProjects.length !== 1 ? "s" : ""} activo${activeProjects.length !== 1 ? "s" : ""}`}
          </p>
          {completedCount > 0 && (
            <div className="mt-4 bg-card/70 backdrop-blur rounded-xl p-3 border border-border">
              <ProgressBar value={completedCount} max={totalStitches} label="Progreso total" />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-7">
        {/* Quick Links */}
        <section>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md active:scale-95 transition-all"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${link.color}`}>
                  <link.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">{link.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Suggested Stitches */}
        {suggested.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold text-foreground font-heading">
                {completedCount === 0 ? "Por dónde empezar" : "Próximos puntos"}
              </h2>
              <Link to="/biblioteca" className="text-xs text-primary font-semibold">Ver todos →</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {suggested.map((s) => (
                <StitchCard key={s.id} stitch={s} completed={false} />
              ))}
            </div>
          </section>
        )}

        {/* Active Projects */}
        {activeProjects.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold text-foreground font-heading">Proyectos activos</h2>
              <Link to="/proyectos" className="text-xs text-primary font-semibold">Ver todos →</Link>
            </div>
            <div className="space-y-2">
              {activeProjects.slice(0, 3).map((p) => {
                const done = p.checklist?.filter((c) => c.done).length || 0;
                const total = p.checklist?.length || 0;
                return (
                  <Link
                    key={p.id}
                    to="/proyectos"
                    className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border hover:border-primary/40 transition-colors"
                  >
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-card-foreground truncate">{p.name}</p>
                      {total > 0 ? (
                        <div className="mt-1">
                          <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all"
                              style={{ width: `${Math.round((done / total) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-stone-400 mt-0.5">{done}/{total} pasos</p>
                        </div>
                      ) : (
                        <p className="text-xs text-stone-400">{p.status === "in_progress" ? "En progreso" : "Pendiente"}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Camino para principiantes */}
        {completedCount === 0 && (
          <section className="bg-gradient-to-br from-primary/10 to-secondary rounded-2xl p-4 border border-primary/20">
            <p className="text-xs font-bold text-primary uppercase tracking-wide mb-3">🌱 Si eres principiante, sigue estos 3 pasos</p>
            <div className="space-y-2.5">
              {[
                { n: 1, title: "Aprende los 3 puntos básicos", desc: "Punto Derecho, Revés y Bobo — son la base de todo.", path: "/aprende", btn: "Ir a Aprender" },
                { n: 2, title: "Crea tu primer proyecto", desc: "Agrega un proyecto sencillo y ve marcando cada paso.", path: "/proyectos", btn: "Ir a Proyectos" },
                { n: 3, title: "Usa la calculadora de lana", desc: "Estima cuántos metros necesitas antes de comprar.", path: "/proyectos", btn: "Ver calculadora" },
              ].map(({ n, title, desc, path, btn }) => (
                <div key={n} className="flex items-start gap-3 bg-card/70 rounded-xl p-3 border border-border">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{n}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground leading-snug">{title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                  <Link to={path} className="flex-shrink-0 text-[10px] font-semibold text-primary bg-primary/10 px-2 py-1 rounded-lg hover:bg-primary/20 transition-colors whitespace-nowrap self-center">
                    {btn}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tip */}
        <div className="bg-secondary rounded-2xl p-4 border border-border">
          <p className="text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">💡 Consejo del día</p>
          <p className="text-sm text-foreground leading-relaxed">{DAILY_TIPS[tipIndex]}</p>
        </div>

        {/* Consejos para problemas de visión */}
        <section>
          <div className="mb-3">
            <h2 className="text-lg font-bold text-foreground font-heading">👓 Consejos para problemas de visión</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Teje con más comodidad y menos fatiga visual</p>
          </div>
          <div className="space-y-2.5">
            {VISION_TIPS.map((tip, i) => (
              <div key={i} className="flex gap-3 bg-card rounded-xl p-3.5 border border-border">
                <span className="text-primary font-bold text-base font-heading flex-shrink-0 w-5 text-center">{i + 1}</span>
                <p className="text-base text-foreground leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reciclar lana */}
        <section>
          <div className="mb-3">
            <h2 className="text-lg font-bold text-foreground font-heading">♻️ Cómo reciclar y reutilizar lana</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Aprovecha al máximo cada hebra y cuida el medio ambiente</p>
          </div>
          {/* Infografías */}
          <div className="space-y-4 mb-4">
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a499333676168de5ddceb6b/4d15f7a47_image.png"
                alt="Guía técnica: cómo reciclar lana en casa"
                className="w-full object-contain"
              />
              <p className="text-xs text-muted-foreground p-3 leading-relaxed">
                <strong className="text-foreground">Guía técnica completa:</strong> Proceso casero de bajo impacto en 4 etapas — recolección y clasificación por fibra, desmantelamiento y cardado manual, nueva hilatura con torno casero, y aplicaciones finales como gorros, alfombras o rellenos.
              </p>
            </div>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a499333676168de5ddceb6b/951d3ecb1_image.png"
                alt="Guía técnica: cómo reciclar lana en casa (segunda parte)"
                className="w-full object-contain"
              />
              <p className="text-xs text-muted-foreground p-3 leading-relaxed">
                <strong className="text-foreground">Consejo de sostenibilidad:</strong> Reciclar lana acrílica, nylon o natural en casa reduce el desperdicio textil local y fomenta la artesanía sostenible. Las mezclas con nylon son especialmente resistentes para nuevos proyectos.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {RECYCLE_TIPS.map((tip, i) => (
              <div key={i} className="flex gap-3 bg-card rounded-xl p-3.5 border border-border">
                <span className="text-primary font-bold text-base font-heading flex-shrink-0 w-5 text-center">{i + 1}</span>
                <p className="text-base text-foreground leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Consejos para zurdas */}
        <section>
          <div className="mb-3">
            <h2 className="text-lg font-bold text-foreground font-heading">✋ Consejos para zurdas</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Adapta las técnicas a tu mano dominante</p>
          </div>
          <div className="space-y-2.5">
            {LEFTY_TIPS.map((tip, i) => (
              <div key={i} className="flex gap-3 bg-card rounded-xl p-3.5 border border-border">
                <span className="text-primary font-bold text-base font-heading flex-shrink-0 w-5 text-center">{i + 1}</span>
                <p className="text-base text-foreground leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}