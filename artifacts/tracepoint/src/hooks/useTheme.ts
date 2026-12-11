import { useState, useEffect } from "react";
type Theme = "light" | "dark";
export function useTheme() {
  const [theme,setTheme] = useState<Theme>(() => {
    try { const saved = localStorage.getItem("tracepoint-theme"); if(saved === "light" || saved === "dark") return saved; } catch {}
    return "light";
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("tracepoint-theme", theme); } catch {}
  },[theme]);
  return {theme,toggleTheme:()=>setTheme(current=>current==="dark"?"light":"dark")};
}
