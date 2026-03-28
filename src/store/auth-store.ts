import { loginRequest } from "@/services/auth.service";
import type { LoginFormValues } from "@/schemas/login";
import type { AuthSession } from "@/types/auth";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  session: AuthSession | null;
  login: (credentials: LoginFormValues) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      login: async (credentials) => {
        const session = await loginRequest(credentials);
        set({ session });
      },
      logout: () => set({ session: null }),
    }),
    {
      name: "orbis-auth",
      partialize: (state) => ({ session: state.session }),
    },
  ),
);

export function selectIsAuthenticated(state: AuthState) {
  return Boolean(state.session?.accessToken);
}
