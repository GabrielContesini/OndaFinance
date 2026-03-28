import { fetchDashboard } from "@/services/banking.service";
import { useAuthStore, selectIsAuthenticated } from "@/store/auth-store";
import { useQuery } from "@tanstack/react-query";

export const bankingKeys = {
  dashboard: ["banking", "dashboard"] as const,
};

export function useBankingDashboard() {
  const isAuthed = useAuthStore(selectIsAuthenticated);

  return useQuery({
    queryKey: bankingKeys.dashboard,
    queryFn: fetchDashboard,
    enabled: isAuthed,
    staleTime: 1000 * 30,
  });
}
