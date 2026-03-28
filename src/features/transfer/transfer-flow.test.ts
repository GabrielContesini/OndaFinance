import { transferSchema, withBalanceGuard } from "@/schemas/transfer";
import { BankingRepository } from "@/services/mock/banking-repository";
import { beforeEach, describe, expect, it } from "vitest";

/**
 * Fluxo crítico do desafio: transferência válida atualiza saldo e histórico;
 * saldo insuficiente falha de forma previsível no domínio e no schema com guard.
 */
describe("transferência (domínio mock + validação)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("realiza débito, retorna novo saldo e insere transação no topo do extrato", () => {
    const repo = new BankingRepository({
      balance: 1_000,
      transactions: [],
    });

    const result = repo.transfer({
      recipientName: "Fulano de Tal",
      institutionCode: "260",
      amount: 250.5,
      description: "Presente — Vitest",
    });

    expect(result.newBalance).toBe(749.5);
    expect(result.transaction.direction).toBe("debit");
    expect(result.transaction.amount).toBe(250.5);
    expect(result.transaction.counterparty).toContain("Nubank");

    const snapshot = repo.snapshot();
    expect(snapshot.balance).toBe(749.5);
    expect(snapshot.transactions[0]?.id).toBe(result.transaction.id);
  });

  it("lança erro determinístico quando saldo é insuficiente (camada de persistência)", () => {
    const repo = new BankingRepository({
      balance: 40,
      transactions: [],
    });

    expect(() =>
      repo.transfer({
        recipientName: "Maria",
        institutionCode: "001",
        amount: 80,
      }),
    ).toThrowError("INSUFFICIENT_FUNDS");
  });

  it("withBalanceGuard impede parse quando valor ultrapassa saldo informado (pré-submit)", () => {
    const guarded = withBalanceGuard(transferSchema, () => 120);
    const parsed = guarded.safeParse({
      recipientName: "João Silva",
      institution: "077",
      amount: 500,
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const amountIssue = parsed.error.flatten().fieldErrors.amount?.[0];
      expect(amountIssue).toMatch(/Saldo insuficiente/i);
    }
  });

  it("permite parse quando saldo cobre o valor", () => {
    const guarded = withBalanceGuard(transferSchema, () => 900);
    const parsed = guarded.safeParse({
      recipientName: "João Silva",
      institution: "077",
      amount: 500,
      description: "Aluguel",
    });
    expect(parsed.success).toBe(true);
  });
});
