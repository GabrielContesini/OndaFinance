import { useAuthStore } from "@/store/auth-store";
import { useEffect, useState } from "react";

/**
 * Zustand `persist` reidrata assincronamente. Evitamos flicker de rota
 * (ex.: mandar para /login antes de ler a sessão salva).
 */
export function useAuthHydration() {
  const [hydrated, setHydrated] = useState(() => useAuthStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    void useAuthStore.persist.rehydrate();
    return unsub;
  }, []);

  return hydrated;
}
