export type TransactionDirection = "credit" | "debit";

export type TransactionCategory =
  | "pix"
  | "ted"
  | "salary"
  | "card"
  | "fee"
  | "investment"
  | "other";

export type BankingTransaction = {
  id: string;
  occurredAt: string;
  title: string;
  description: string | null;
  amount: number;
  direction: TransactionDirection;
  category: TransactionCategory;
  counterparty: string;
};

export type BankingDashboard = {
  balance: number;
  availableLimit: number;
  currency: "BRL";
  transactions: BankingTransaction[];
};

export type TransferRequest = {
  recipientName: string;
  /** Código da instituição (ex.: FEBRABAN) — mock usa lista fixa em `BANK_OPTIONS`. */
  institutionCode: string;
  amount: number;
  description?: string;
};

export type TransferResponse = {
  transaction: BankingTransaction;
  newBalance: number;
};
