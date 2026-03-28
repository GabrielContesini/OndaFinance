import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useBankingDashboard } from "@/hooks/use-banking-dashboard";
import { useTransferMutation } from "@/hooks/use-transfer-mutation";
import { formatBRL } from "@/lib/format";
import { BANK_OPTIONS } from "@/services/mock/seed";
import type { TransferFormValues } from "@/schemas/transfer";
import { transferSchema } from "@/schemas/transfer";
import { toast } from "@/store/toast-store";
import { Loader2 } from "lucide-react";

export function TransferForm() {
  const { data } = useBankingDashboard();
  const balance = data?.balance ?? 0;
  const mutation = useTransferMutation();

  const form = useForm<TransferFormValues>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      recipientName: "",
      institution: "",
      amount: 0,
      description: undefined,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (values.amount > balance) {
      form.setError("amount", {
        message: "Saldo insuficiente para esta transferência",
      });
      return;
    }
    try {
      const result = await mutation.mutateAsync(values);
      toast({
        title: "Transferência enviada",
        description: `${formatBRL(values.amount)} para ${values.recipientName}. Saldo: ${formatBRL(result.newBalance)}.`,
        variant: "success",
      });
      form.reset({
        recipientName: "",
        institution: "",
        amount: 0,
        description: undefined,
      });
    } catch (error) {
      if (isAxiosError<{ message?: string }>(error)) {
        toast({
          title: "Transferência não concluída",
          description: error.response?.data?.message ?? error.message,
          variant: "destructive",
        });
        return;
      }
      toast({
        title: "Erro inesperado",
        description: "Tente novamente em instantes.",
        variant: "destructive",
      });
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-muted/40 to-accent/[0.05] p-5 text-sm shadow-inner dark:from-primary/10 dark:via-muted/15 dark:to-accent/5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Saldo disponível</p>
          <p className="font-display mt-2 text-3xl font-bold tabular-nums tracking-tight text-foreground">
            {formatBRL(balance)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Transferências debitam o saldo em tempo real nesta simulação.
          </p>
        </div>

        <FormField
          control={form.control}
          name="recipientName"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="recipient">Nome do destinatário</FormLabel>
              <FormControl>
                <Input id="recipient" autoComplete="name" placeholder="Ex.: João da Silva" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="institution"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Banco ou instituição</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger aria-label="Banco ou instituição">
                    <SelectValue placeholder="Selecione o destino" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {BANK_OPTIONS.map((b) => (
                    <SelectItem key={b.value} value={b.value}>
                      {b.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="amount">Valor (BRL)</FormLabel>
              <FormControl>
                <Input
                  id="amount"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min={0}
                  placeholder="0,00"
                  value={Number.isFinite(field.value) ? field.value : ""}
                  onChange={(e) => field.onChange(e.target.valueAsNumber)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="description">Descrição (opcional)</FormLabel>
              <FormControl>
                <Textarea id="description" placeholder="Ex.: Presente de aniversário" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full sm:w-auto" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Processando…
            </>
          ) : (
            "Confirmar transferência"
          )}
        </Button>
      </form>
    </Form>
  );
}
