import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ALL_CATEGORIES, CATEGORY_META } from "@/lib/transaction-meta";
import { formatBRL, formatTransactionDate } from "@/lib/format";
import type { BankingTransaction, TransactionCategory } from "@/types/banking";
import { ArrowDownLeft, ArrowUpRight, Filter, Search } from "lucide-react";

type FilterValue = TransactionCategory | "all";

type TransactionListProps = {
  items: BankingTransaction[];
  loading?: boolean;
};

export function TransactionList({ items, loading }: TransactionListProps) {
  const [category, setCategory] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((tx) => {
      const catOk = category === "all" || tx.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${tx.title} ${tx.counterparty} ${tx.description ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, category, query]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Extrato recente</CardTitle>
          <CardDescription>Carregando movimentações…</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!items.length) {
    return (
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>Nenhuma movimentação</CardTitle>
          <CardDescription>
            Quando houver lançamentos, eles aparecerão aqui com tipo, data e valores.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
      <Card className="border-border/70 shadow-md shadow-black/[0.03] dark:shadow-black/20">
        <CardHeader className="gap-4 sm:flex sm:flex-row sm:items-end sm:justify-between">
        <div>
          <CardTitle>Extrato recente</CardTitle>
          <CardDescription>
            {filtered.length} de {items.length} lançamentos visíveis com os filtros atuais.
          </CardDescription>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="grid gap-1.5">
            <Label htmlFor="tx-search" className="sr-only">
              Buscar
            </Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" aria-hidden />
              <Input
                id="tx-search"
                className="pl-9"
                placeholder="Buscar por nome ou descrição"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="grid w-full gap-1.5 sm:w-44">
            <Label htmlFor="tx-filter">Categoria</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as FilterValue)}>
              <SelectTrigger id="tx-filter" aria-label="Filtrar por categoria">
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {ALL_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {CATEGORY_META[c].label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
          >
            <Filter className="size-4" aria-hidden />
            Limpar
          </Button>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="pt-6">
        {!filtered.length ? (
          <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            Nenhum lançamento corresponde à busca. Ajuste os filtros ou limpe para ver tudo.
          </div>
        ) : (
          <ul className="space-y-1">
            {filtered.map((tx) => {
              const meta = CATEGORY_META[tx.category];
              const incoming = tx.direction === "credit";
              return (
                <li
                  key={tx.id}
                  className="group flex flex-col gap-3 rounded-xl border border-transparent px-3 py-4 transition-colors duration-200 first:pt-3 last:pb-3 hover:border-border/80 hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex gap-3">
                    <div
                      className={
                        incoming
                          ? "mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-success/12 text-success shadow-sm transition-transform duration-200 group-hover:scale-105"
                          : "mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-primary/12 text-primary shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-primary/18"
                      }
                      aria-hidden
                    >
                      {incoming ? (
                        <ArrowDownLeft className="size-5" />
                      ) : (
                        <ArrowUpRight className="size-5" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium leading-tight">{tx.title}</p>
                        <Badge variant={meta.variant}>{meta.label}</Badge>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">{tx.counterparty}</p>
                      {tx.description ? (
                        <p className="mt-1 text-xs text-muted-foreground">{tx.description}</p>
                      ) : null}
                      <p className="mt-2 text-xs text-muted-foreground">
                        {formatTransactionDate(tx.occurredAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p
                      className={
                        incoming
                          ? "font-display text-lg font-bold tabular-nums text-success"
                          : "font-display text-lg font-bold tabular-nums text-foreground"
                      }
                    >
                      {incoming ? "+" : "−"}
                      {formatBRL(tx.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {incoming ? "Entrada" : "Saída"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
