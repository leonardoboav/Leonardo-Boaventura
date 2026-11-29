import type { Payment, PaymentEvent } from "./types.ts";

/**
 * Armazenamento em memória. Serve para protótipo e testes.
 * Em produção, troque por um banco com transações (ex.: Postgres) e
 * uma tabela de chaves de idempotência com restrição UNIQUE.
 */
export class InMemoryStore {
  readonly payments = new Map<string, Payment>();
  readonly events: PaymentEvent[] = [];
  /** idempotencyKey -> { fingerprint, paymentId } */
  readonly idempotency = new Map<string, { fingerprint: string; paymentId: string }>();
}
