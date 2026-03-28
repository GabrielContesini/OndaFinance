import type { BankingDashboard, TransferResponse } from "@/types/banking";
import type { TransferFormValues } from "@/schemas/transfer";
import { api } from "./api/mock-adapter";

export async function fetchDashboard(): Promise<BankingDashboard> {
  const { data } = await api.get<BankingDashboard>("/banking/dashboard");
  return data;
}

export async function postTransfer(
  payload: TransferFormValues,
): Promise<TransferResponse> {
  const { data } = await api.post<TransferResponse>("/banking/transfers", payload);
  return data;
}
