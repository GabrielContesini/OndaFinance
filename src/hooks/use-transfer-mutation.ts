import { postTransfer } from "@/services/banking.service";
import { bankingKeys } from "@/hooks/use-banking-dashboard";
import type { TransferFormValues } from "@/schemas/transfer";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

export function useTransferMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: TransferFormValues) => postTransfer(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: bankingKeys.dashboard });
    },
    onError: (error) => {
      if (isAxiosError<{ message?: string }>(error)) {
        const msg = error.response?.data?.message;
        if (msg) return;
      }
    },
  });
}
