import { useEffect, useState } from "react";

export type ThemeMode = "claro" | "azulado" | "hogar";

const STORAGE_KEY = "jmr-theme-mode";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "claro";
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "azulado" || saved === "hogar" || saved === "claro") {
    return saved;
  }
  return "claro";
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return { theme, setTheme };
}
