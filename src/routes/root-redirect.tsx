import { Navigate } from "react-router-dom";

import { Skeleton } from "@/components/ui/skeleton";
import { useAuthHydration } from "@/hooks/use-auth-hydration";
import { useAuthStore, selectIsAuthenticated } from "@/store/auth-store";

export function RootRedirect() {
  const hydrated = useAuthHydration();
  const isAuthed = useAuthStore(selectIsAuthenticated);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center" aria-busy="true">
        <Skeleton className="h-12 w-12 rounded-full" />
      </div>
    );
  }

  return <Navigate to={isAuthed ? "/dashboard" : "/login"} replace />;
}
