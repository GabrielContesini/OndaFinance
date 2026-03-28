import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatBRL, formatGreetingDate } from "@/lib/format";
import { Sparkles, Wallet } from "lucide-react";

type BalanceCardProps = {
  balance?: number;
  limit?: number;
  loading?: boolean;
};

export function BalanceCard({ balance = 0, limit = 0, loading }: BalanceCardProps) {
  const today = formatGreetingDate(new Date().toISOString());

  return (
    <Card
      tone="elevated"
      className="relative overflow-hidden border-primary/20 shadow-xl shadow-primary/5 dark:shadow-primary/10"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-accent opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 -top-20 size-[280px] rounded-full bg-primary/10 blur-3xl dark:bg-primary/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-3/5 bg-gradient-to-l from-primary/[0.07] to-transparent dark:from-primary/[0.12]"
        aria-hidden
      />
      <CardHeader className="relative z-10 pb-2">
        <div className="flex items-center gap-2 text-primary">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/12 text-primary dark:bg-primary/20">
            <Wallet className="size-5" aria-hidden />
          </span>
          <CardDescription className="text-sm font-medium text-primary/95">
            Saldo em conta corrente
          </CardDescription>
        </div>
        <CardTitle className="font-display pt-1 text-4xl font-bold tabular-nums tracking-tight text-foreground sm:text-5xl">
          {loading ? <Skeleton className="mt-1 h-12 w-52 rounded-md" /> : formatBRL(balance)}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {today ? `Hoje · ${today}` : null}
          <span className="mx-2 text-border">·</span>
          <span className="inline-flex items-center gap-1.5 text-primary/90">
            <Sparkles className="size-3.5" aria-hidden />
            Atualizado após cada movimentação simulada
          </span>
        </p>
      </CardHeader>
      <CardContent className="relative z-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-dashed border-primary/20 bg-muted/50 p-4 dark:bg-muted/20">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Limite disponível
          </p>
          <p className="mt-1 font-display text-xl font-bold tabular-nums text-foreground">
            {loading ? <Skeleton className="h-8 w-32 rounded-md" /> : formatBRL(limit)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Crédito · cenário fictício</p>
        </div>
        <div className="rounded-xl border border-border/80 bg-background/90 p-4 shadow-inner dark:bg-card/50">
          <p className="text-xs font-semibold text-muted-foreground">Resumo</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Valores em Real (BRL), alinhados ao mock da API. Use transferências para ver o saldo mudar ao
            vivo.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
