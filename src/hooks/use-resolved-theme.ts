import { useEffect, useMemo, useState } from "react";
import type { ThemePreference } from "@/store/ui-store";

function systemPrefersDark() {
  if (typeof globalThis.matchMedia !== "function") return false;
  return globalThis.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useResolvedTheme(preference: ThemePreference) {
  const [systemDark, setSystemDark] = useState(systemPrefersDark);

  useEffect(() => {
    if (typeof globalThis.matchMedia !== "function") return;
    const mq = globalThis.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => setSystemDark(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return useMemo(() => {
    if (preference === "dark") return "dark";
    if (preference === "light") return "light";
    return systemDark ? "dark" : "light";
  }, [preference, systemDark]);
}
