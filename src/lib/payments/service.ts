import { randomUUID } from "node:crypto";
import type { Acquirer, Payment, PaymentEvent } from "./types.ts";
import { canTransition } from "./state.ts";
import { PaymentError } from "./errors.ts";
import { InMemoryStore } from "./store.ts";

const MAX_AMOUNT_CENTS = 1_000_000_00; // R$ 1.000.000,00

/** Corpo bruto da requisição. Validado em validateCreate. */
export type CreatePaymentInput = Record<string, unknown>;

export class PaymentService {
  private readonly store: InMemoryStore;
  private readonly acquirer: Acquirer;

  constructor(store: InMemoryStore, acquirer: Acquirer) {
    this.store = store;
    this.acquirer = acquirer;
  }

  async create(input: CreatePaymentInput, idempotencyKey: string): Promise<Payment> {
    if (!idempotencyKey) {
      throw new PaymentError("Header Idempotency-Key é obrigatório.", 400, "missing_idempotency_key");
    }
    const { amountCents, cardToken } = validateCreate(input);
    const fingerprint = JSON.stringify({ amountCents, cardToken });

    // Idempotência: mesma chave + mesmo corpo devolve o mesmo pagamento.
    // A chave é reservada ANTES de qualquer await, então duas chamadas
    // simultâneas com a mesma chave não criam duas cobranças.
    const seen = this.store.idempotency.get(idempotencyKey);
    if (seen) {
      if (seen.fingerprint !== fingerprint) {
        throw new PaymentError("Chave de idempotência reutilizada com outro corpo.", 422, "idempotency_key_reused");
      }
      return this.getOrThrow(seen.paymentId);
    }

    const now = new Date().toISOString();
    const payment: Payment = {
      id: `pay_${randomUUID()}`,
      amountCents,
      currency: "BRL",
      status: "pending",
      cardToken,
      authorizationId: null,
      declineReason: null,
      createdAt: now,
      updatedAt: now,
    };
    this.store.payments.set(payment.id, payment);
    this.store.idempotency.set(idempotencyKey, { fingerprint, paymentId: payment.id });

    const result = await this.acquirer.authorize({
      paymentId: payment.id,
      amountCents,
      cardToken,
    });

    if (result.approved) {
      this.transition(payment, "authorized");
      payment.authorizationId = result.authorizationId;
    } else {
      this.transition(payment, "declined");
      payment.declineReason = result.reason;
    }
    return payment;
  }

  /** Confirma a cobrança de um pagamento autorizado. */
  async capture(paymentId: string): Promise<Payment> {
    const payment = this.getOrThrow(paymentId);
    if (!canTransition(payment.status, "captured") || !payment.authorizationId) {
      throw new PaymentError(`Não é possível capturar um pagamento ${payment.status}.`, 409, "invalid_state");
    }
    const ok = await this.acquirer.capture(payment.authorizationId, payment.amountCents);
    if (!ok) throw new PaymentError("A adquirente recusou a captura.", 502, "acquirer_error");
    this.transition(payment, "captured");
    return payment;
  }

  /** Estorno total. Estorno parcial fica como próximo passo. */
  async refund(paymentId: string): Promise<Payment> {
    const payment = this.getOrThrow(paymentId);
    if (!canTransition(payment.status, "refunded") || !payment.authorizationId) {
      throw new PaymentError(`Não é possível estornar um pagamento ${payment.status}.`, 409, "invalid_state");
    }
    const ok = await this.acquirer.refund(payment.authorizationId, payment.amountCents);
    if (!ok) throw new PaymentError("A adquirente recusou o estorno.", 502, "acquirer_error");
    this.transition(payment, "refunded");
    return payment;
  }

  get(paymentId: string): Payment | undefined {
    return this.store.payments.get(paymentId);
  }

  private getOrThrow(paymentId: string): Payment {
    const payment = this.store.payments.get(paymentId);
    if (!payment) throw new PaymentError("Pagamento não encontrado.", 404, "not_found");
    return payment;
  }

  private transition(payment: Payment, to: Payment["status"]): void {
    if (!canTransition(payment.status, to)) {
      throw new PaymentError(`Transição inválida: ${payment.status} -> ${to}.`, 409, "invalid_state");
    }
    payment.status = to;
    payment.updatedAt = new Date().toISOString();
    const event: PaymentEvent = {
      id: `evt_${randomUUID()}`,
      type: `payment.${to}`,
      paymentId: payment.id,
      createdAt: payment.updatedAt,
    };
    // Em produção: gravar o evento na mesma transação e enviar via webhook (outbox).
    this.store.events.push(event);
  }
}

function validateCreate(input: CreatePaymentInput): { amountCents: number; cardToken: string } {
  if ("cardNumber" in input || "cvv" in input) {
    // Nunca aceite dados brutos de cartão no seu servidor. Use tokenização.
    throw new PaymentError("Dados de cartão brutos não são aceitos. Use o token.", 400, "raw_card_data");
  }
  const amountCents = input.amountCents;
  const cardToken = input.cardToken;
  if (typeof amountCents !== "number" || !Number.isSafeInteger(amountCents) || amountCents <= 0 || amountCents > MAX_AMOUNT_CENTS) {
    throw new PaymentError("amountCents deve ser um inteiro entre 1 e 100000000.", 400, "invalid_amount");
  }
  if (typeof cardToken !== "string" || cardToken.length === 0) {
    throw new PaymentError("cardToken é obrigatório.", 400, "invalid_card_token");
  }
  return { amountCents, cardToken };
}
