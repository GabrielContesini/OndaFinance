import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemePreference = "light" | "dark" | "system";

type UiPreferences = {
  theme: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
};

export const useUiStore = create<UiPreferences>()(
  persist(
    (set) => ({
      theme: "system",
      setTheme: (theme) => set({ theme }),
    }),
    { name: "orbis-ui" },
  ),
);
