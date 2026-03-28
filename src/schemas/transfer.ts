import { BANK_OPTIONS } from "@/services/mock/seed";
import { z } from "zod";

const amountField = z
  .number({
    required_error: "Informe um valor",
    invalid_type_error: "Informe um valor numérico",
  })
  .finite("Valor inválido")
  .positive("O valor deve ser maior que zero")
  .max(500_000, "Valor acima do limite diário para este demo");

export const transferSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(3, "Nome muito curto")
    .max(80, "Nome muito longo"),
  institution: z
    .string()
    .trim()
    .min(1, "Selecione o banco")
    .refine(
      (code) => BANK_OPTIONS.some((b) => b.value === code),
      "Banco inválido",
    ),
  amount: amountField,
  description: z.string().max(140, "Descrição muito longa").optional(),
});

export type TransferFormValues = z.infer<typeof transferSchema>;

export function withBalanceGuard(
  schema: z.ZodType<TransferFormValues>,
  getBalance: () => number,
) {
  return schema.superRefine((data, ctx) => {
    if (data.amount > getBalance()) {
      ctx.addIssue({
        code: "custom",
        message: "Saldo insuficiente para esta transferência",
        path: ["amount"],
      });
    }
  });
}
