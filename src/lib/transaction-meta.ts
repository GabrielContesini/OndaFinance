import type { BadgeProps } from "@/components/ui/badge";
import type { TransactionCategory } from "@/types/banking";

export const CATEGORY_META: Record<
  TransactionCategory,
  { label: string; variant: NonNullable<BadgeProps["variant"]> }
> = {
  pix: { label: "PIX", variant: "default" },
  ted: { label: "TED", variant: "secondary" },
  salary: { label: "Salário", variant: "success" },
  card: { label: "Cartão", variant: "outline" },
  fee: { label: "Tarifa", variant: "muted" },
  investment: { label: "Invest.", variant: "secondary" },
  other: { label: "Outros", variant: "muted" },
};

export const ALL_CATEGORIES: TransactionCategory[] = [
  "pix",
  "ted",
  "salary",
  "card",
  "fee",
  "investment",
  "other",
];
