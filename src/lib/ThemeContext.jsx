import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    // "system" o null → seguir el sistema; "dark"/"light" → preferencia manual
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [followSystem, setFollowSystem] = useState(() => {
    const stored = localStorage.getItem("theme");
    return !stored || stored === "system";
  });

  // Sincronizar con cambios del sistema cuando followSystem=true
  useEffect(() => {
    if (!followSystem) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [followSystem]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  function toggle() {
    setFollowSystem(false);
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark((d) => !d);
  }

  function setSystemTheme() {
    setFollowSystem(true);
    localStorage.setItem("theme", "system");
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function setTheme(key) {
    if (key === "system") return setSystemTheme();
    setFollowSystem(false);
    localStorage.setItem("theme", key);
    setDark(key === "dark");
  }

  return (
    <ThemeContext.Provider value={{ dark, toggle, followSystem, setSystemTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}