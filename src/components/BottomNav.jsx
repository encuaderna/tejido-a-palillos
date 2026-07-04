import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Library, FolderKanban, TrendingUp } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "Inicio", icon: Home },
  { path: "/aprende", label: "Aprende", icon: BookOpen },
  { path: "/biblioteca", label: "Puntos", icon: Library },
  { path: "/proyectos", label: "Proyectos", icon: FolderKanban },
  { path: "/progreso", label: "Progreso", icon: TrendingUp },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive
                  ? "text-amber-700"
                  : "text-stone-400 hover:text-stone-600"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}