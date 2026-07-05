import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Library, FolderKanban, TrendingUp, Sun, Moon, Settings } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

const NAV_ITEMS = [
  { path: "/", label: "Inicio", icon: Home },
  { path: "/aprende", label: "Aprende", icon: BookOpen },
  { path: "/biblioteca", label: "Puntos", icon: Library },
  { path: "/proyectos", label: "Proyectos", icon: FolderKanban },
  { path: "/progreso", label: "Progreso", icon: TrendingUp },
];

export default function BottomNav() {
  const location = useLocation();
  const { dark, toggle } = useTheme();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-stone-900/95 backdrop-blur border-t border-stone-200 dark:border-stone-700 z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-14 max-w-lg mx-auto px-1">
        {NAV_ITEMS.map((item) => {
          const isActive = item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 flex-1 py-2 rounded-xl transition-all ${
                isActive ? "text-amber-600 dark:text-amber-400" : "text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
              }`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${isActive ? "bg-amber-50 dark:bg-amber-900/40" : ""}`}>
                <item.icon className={`w-5 h-5 ${isActive ? "stroke-[2.2]" : "stroke-[1.8]"}`} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}>{item.label}</span>
            </Link>
          );
        })}
        {/* Settings link */}
        <Link
          to="/ajustes"
          className={`flex flex-col items-center gap-0.5 flex-1 py-2 rounded-xl transition-all ${
            location.pathname === "/ajustes" ? "text-amber-600 dark:text-amber-400" : "text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
          }`}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${location.pathname === "/ajustes" ? "bg-amber-50 dark:bg-amber-900/40" : ""}`}>
            <Settings className="w-5 h-5 stroke-[1.8]" />
          </div>
          <span className="text-[10px] font-medium">Ajustes</span>
        </Link>
      </div>
    </nav>
  );
}