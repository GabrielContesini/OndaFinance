import { Navigate, Outlet } from "react-router-dom";

import { Skeleton } from "@/components/ui/skeleton";
import { useAuthHydration } from "@/hooks/use-auth-hydration";
import { useAuthStore, selectIsAuthenticated } from "@/store/auth-store";

export function ProtectedRoute() {
  const hydrated = useAuthHydration();
  const isAuthed = useAuthStore(selectIsAuthenticated);

  if (!hydrated) {
    return (
      <div
        className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-64" />
        <p className="text-sm text-muted-foreground">Restaurando sua sessão…</p>
      </div>
    );
  }

  if (!isAuthed) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
