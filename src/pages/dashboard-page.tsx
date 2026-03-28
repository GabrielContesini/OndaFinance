import { BalanceCard } from "@/features/dashboard/balance-card";
import { TransactionList } from "@/features/dashboard/transaction-list";
import { Button } from "@/components/ui/button";
import { useBankingDashboard } from "@/hooks/use-banking-dashboard";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";

export function DashboardPage() {
  const { data, isPending, isError, refetch, isRefetching, failureCount } = useBankingDashboard();

  if (isError) {
    return (
      <div className="mx-auto max-w-lg animate-fade-in space-y-4 rounded-xl border border-destructive/20 bg-card/95 p-8 text-center shadow-lg backdrop-blur-sm">
        <h2 className="font-display text-xl font-bold">Não foi possível carregar seus dados</h2>
        <p className="text-sm text-muted-foreground">
          O mock de API falhou após algumas tentativas (simulação). Você pode tentar novamente.
        </p>
        <Button type="button" onClick={() => void refetch()} disabled={isRefetching}>
          {isRefetching ? "Tentando…" : "Tentar novamente"}
        </Button>
        {failureCount ? (
          <p className="text-xs text-muted-foreground">Código interno: tentativa #{failureCount}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Painel</h1>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Visão consolidada do saldo e das últimas transações simuladas.
          </p>
        </div>
        <Button asChild className="gap-2 self-start shadow-md shadow-primary/15 sm:self-auto">
          <Link to="/transfer">
            <Send className="size-4" aria-hidden />
            Nova transferência
          </Link>
        </Button>
      </div>

      <BalanceCard
        balance={data?.balance}
        limit={data?.availableLimit}
        loading={isPending}
      />

      <TransactionList items={data?.transactions ?? []} loading={isPending} />
    </div>
  );
}
