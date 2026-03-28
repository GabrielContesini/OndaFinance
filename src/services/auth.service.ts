import type { AuthSession } from "@/types/auth";
import type { LoginFormValues } from "@/schemas/login";
import { api } from "./api/mock-adapter";

export async function loginRequest(credentials: LoginFormValues): Promise<AuthSession> {
  const { data } = await api.post<AuthSession>("/auth/login", credentials);
  return data;
}
