import { sleep } from "@/lib/format";
import type { AuthSession, AuthUser } from "@/types/auth";
import type { BankingDashboard, TransferResponse } from "@/types/banking";
import axios, { AxiosError, type AxiosAdapter, type AxiosResponse } from "axios";
import { getBankingRepository } from "../mock/banking-repository";
import type { LoginFormValues } from "@/schemas/login";
import { transferSchema, type TransferFormValues } from "@/schemas/transfer";

function parseBody<T>(data: unknown): T {
  if (typeof data === "string") {
    return JSON.parse(data) as T;
  }
  return data as T;
}

function ok<T>(config: AxiosResponse["config"], data: T, status = 200): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: "OK",
    headers: { "content-type": "application/json" },
    config,
  };
}

function err(config: AxiosResponse["config"], status: number, message: string) {
  const error = new AxiosError(message);
  error.config = config;
  error.response = {
    data: { message },
    status,
    statusText: status === 400 ? "Bad Request" : "Error",
    headers: {},
    config,
  };
  return Promise.reject(error);
}

function sessionFromCredentials(body: LoginFormValues): AuthSession {
  const user: AuthUser = {
    id: "usr_demo",
    name: body.email.split("@")[0]?.replace(/\./g, " ") || "Cliente Orbis",
    email: body.email,
  };
  return {
    user,
    accessToken: `mock_${globalThis.crypto?.randomUUID?.() ?? "token"}`,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
  };
}

export const mockAdapter: AxiosAdapter = async (config) => {
  await sleep(280);
  const method = (config.method ?? "get").toLowerCase();
  const url = `${config.baseURL ?? ""}${config.url ?? ""}`;

  try {
    if (method === "get" && url.endsWith("/banking/dashboard")) {
      const dashboard: BankingDashboard = getBankingRepository().getDashboard();
      return ok(config, dashboard);
    }

    if (method === "post" && url.endsWith("/auth/login")) {
      const body = parseBody<LoginFormValues>(config.data);
      if (!body?.email || !body.password) {
        return err(config, 400, "Credenciais inválidas");
      }
      const session = sessionFromCredentials(body);
      return ok(config, session);
    }

    if (method === "post" && url.endsWith("/banking/transfers")) {
      const raw = parseBody<unknown>(config.data);
      let body: TransferFormValues;
      try {
        body = transferSchema.parse(raw);
      } catch {
        return err(config, 400, "Dados de transferência inválidos");
      }
      const repo = getBankingRepository();
      try {
        const payload: TransferResponse = repo.transfer({
          recipientName: body.recipientName,
          institutionCode: body.institution,
          amount: body.amount,
          description: body.description?.trim() ? body.description.trim() : undefined,
        });
        return ok(config, payload);
      } catch (e) {
        if (e instanceof Error && e.message === "INSUFFICIENT_FUNDS") {
          return err(config, 400, "Saldo insuficiente");
        }
        throw e;
      }
    }

    return err(config, 404, "Endpoint não encontrado");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro inesperado";
    return err(config, 500, message);
  }
};

export const api = axios.create({
  baseURL: "/api",
  adapter: mockAdapter,
});
