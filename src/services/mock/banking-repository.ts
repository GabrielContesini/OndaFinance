import { createId } from "@/lib/id";
import type {
  BankingDashboard,
  BankingTransaction,
  TransferRequest,
  TransferResponse,
} from "@/types/banking";
import { getBankLabel, INITIAL_BALANCE, INITIAL_TRANSACTIONS } from "./seed";

export type PersistedBankingState = {
  balance: number;
  transactions: BankingTransaction[];
};

const STORAGE_KEY = "orbis-banking-state-v1";

function isBrowser() {
  return typeof globalThis !== "undefined" && "localStorage" in globalThis;
}

function sortTransactions(items: BankingTransaction[]) {
  return [...items].sort(
    (a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime(),
  );
}

function readFromStorage(): PersistedBankingState | null {
  if (!isBrowser()) return null;
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedBankingState;
    if (typeof parsed.balance !== "number" || !Array.isArray(parsed.transactions)) {
      return null;
    }
    return {
      balance: parsed.balance,
      transactions: parsed.transactions,
    };
  } catch {
    return null;
  }
}

function writeToStorage(state: PersistedBankingState) {
  if (!isBrowser()) return;
  globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getSeedState(): PersistedBankingState {
  return {
    balance: INITIAL_BALANCE,
    transactions: sortTransactions(INITIAL_TRANSACTIONS),
  };
}

/**
 * In-memory banking persistence with optional localStorage mirror.
 * Designed to read through the same code path as a future HTTP API.
 */
export class BankingRepository {
  private state: PersistedBankingState;

  constructor(initial?: PersistedBankingState) {
    const stored = readFromStorage();
    this.state = initial ?? stored ?? getSeedState();
    if (!stored && isBrowser()) {
      writeToStorage(this.state);
    }
  }

  snapshot(): PersistedBankingState {
    return {
      balance: this.state.balance,
      transactions: [...this.state.transactions],
    };
  }

  reset(seed: PersistedBankingState = getSeedState()) {
    this.state = {
      balance: seed.balance,
      transactions: sortTransactions(seed.transactions),
    };
    writeToStorage(this.state);
  }

  getDashboard(): BankingDashboard {
    return {
      balance: this.state.balance,
      availableLimit: 3500,
      currency: "BRL",
      transactions: sortTransactions(this.state.transactions),
    };
  }

  transfer(request: TransferRequest): TransferResponse {
    if (request.amount > this.state.balance) {
      throw new Error("INSUFFICIENT_FUNDS");
    }

    const institutionLabel = getBankLabel(request.institutionCode);

    const transaction: BankingTransaction = {
      id: createId("tx"),
      occurredAt: new Date().toISOString(),
      title: "Transferência enviada",
      description: request.description?.trim() || null,
      amount: request.amount,
      direction: "debit",
      category: "pix",
      counterparty: `${request.recipientName} · ${institutionLabel}`,
    };

    const nextBalance = Math.round((this.state.balance - request.amount) * 100) / 100;
    this.state = {
      balance: nextBalance,
      transactions: sortTransactions([transaction, ...this.state.transactions]),
    };
    writeToStorage(this.state);

    return { transaction, newBalance: nextBalance };
  }
}

let singleton: BankingRepository | null = null;

export function getBankingRepository() {
  if (!singleton) singleton = new BankingRepository();
  return singleton;
}

export function __resetBankingRepositoryForTests(repo?: BankingRepository) {
  singleton = repo ?? new BankingRepository(getSeedState());
  return singleton;
}
