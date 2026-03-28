import type { BankingTransaction } from "@/types/banking";

export const INITIAL_BALANCE = 8427.55;

export const INITIAL_TRANSACTIONS: BankingTransaction[] = [
  {
    id: "tx_demo_01",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    title: "PIX recebido",
    description: "Maria Souza · Aluguel devolvido",
    amount: 1800,
    direction: "credit",
    category: "pix",
    counterparty: "Maria Souza",
  },
  {
    id: "tx_demo_02",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    title: "Pagamento com cartão",
    description: "Supermercado Central",
    amount: 236.9,
    direction: "debit",
    category: "card",
    counterparty: "Supermercado Central",
  },
  {
    id: "tx_demo_03",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    title: "TED enviada",
    description: "Carlos Mendes · Ordem 884190",
    amount: 950,
    direction: "debit",
    category: "ted",
    counterparty: "Carlos Mendes",
  },
  {
    id: "tx_demo_04",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
    title: "Salário",
    description: "Acme Brasil Ltda.",
    amount: 6200,
    direction: "credit",
    category: "salary",
    counterparty: "Acme Brasil Ltda.",
  },
  {
    id: "tx_demo_05",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 168).toISOString(),
    title: "Tarifa de manutenção",
    description: "Pacote Orbis Essencial — ciclo mensal",
    amount: 12.9,
    direction: "debit",
    category: "fee",
    counterparty: "Orbis",
  },
  {
    id: "tx_demo_06",
    occurredAt: new Date(Date.now() - 1000 * 60 * 60 * 240).toISOString(),
    title: "Aplicação em renda fixa",
    description: "Resgate programado · CDB",
    amount: 500,
    direction: "debit",
    category: "investment",
    counterparty: "Orbis Investimentos",
  },
];

export const BANK_OPTIONS = [
  { value: "001", label: "Banco do Brasil" },
  { value: "033", label: "Santander" },
  { value: "041", label: "Banrisul" },
  { value: "077", label: "Banco Inter" },
  { value: "104", label: "Caixa Econômica Federal" },
  { value: "237", label: "Bradesco" },
  { value: "260", label: "Nubank" },
  { value: "341", label: "Itaú Unibanco" },
  { value: "756", label: "Sicoob" },
] as const;

export function getBankLabel(code: string) {
  const match = BANK_OPTIONS.find((b) => b.value === code);
  return match?.label ?? code;
}
