import { randomUUID } from "node:crypto";
import type { Acquirer, AcquirerResult } from "./types.ts";

/**
 * Adquirente falsa para desenvolvimento e testes.
 * Tokens de teste:
 *   tok_approved  -> aprovada
 *   tok_declined  -> recusada (saldo insuficiente)
 * Qualquer outro token é recusado como inválido.
 */
export class FakeAcquirer implements Acquirer {
  async authorize(input: {
    paymentId: string;
    amountCents: number;
    cardToken: string;
  }): Promise<AcquirerResult> {
    if (input.cardToken === "tok_approved") {
      return { approved: true, authorizationId: `auth_${randomUUID()}` };
    }
    if (input.cardToken === "tok_declined") {
      return { approved: false, reason: "saldo insuficiente" };
    }
    return { approved: false, reason: "token inválido" };
  }

  async capture(): Promise<boolean> {
    return true;
  }

  async refund(): Promise<boolean> {
    return true;
  }
}
