import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { PaymentService } from "./service.ts";
import { InMemoryStore } from "./store.ts";
import { FakeAcquirer } from "./acquirer-fake.ts";
import { PaymentError } from "./errors.ts";
import { signWebhook, verifyWebhook } from "./webhook.ts";

function setup() {
  const store = new InMemoryStore();
  const service = new PaymentService(store, new FakeAcquirer());
  return { store, service };
}

describe("fluxo de pagamento", () => {
  test("autoriza, captura e estorna um pagamento aprovado", async () => {
    const { service, store } = setup();
    const p = await service.create({ amountCents: 1500, cardToken: "tok_approved" }, "key-1");
    assert.equal(p.status, "authorized");
    assert.ok(p.authorizationId);

    const captured = await service.capture(p.id);
    assert.equal(captured.status, "captured");

    const refunded = await service.refund(p.id);
    assert.equal(refunded.status, "refunded");

    assert.deepEqual(
      store.events.map((e) => e.type),
      ["payment.authorized", "payment.captured", "payment.refunded"],
    );
  });

  test("pagamento recusado vai para declined com motivo", async () => {
    const { service } = setup();
    const p = await service.create({ amountCents: 900, cardToken: "tok_declined" }, "key-2");
    assert.equal(p.status, "declined");
    assert.equal(p.declineReason, "saldo insuficiente");
  });
});

describe("idempotência", () => {
  test("mesma chave e mesmo corpo devolve o mesmo pagamento sem cobrar de novo", async () => {
    const { service, store } = setup();
    const a = await service.create({ amountCents: 1000, cardToken: "tok_approved" }, "same");
    const b = await service.create({ amountCents: 1000, cardToken: "tok_approved" }, "same");
    assert.equal(a.id, b.id);
    assert.equal(store.payments.size, 1);
  });

  test("chamadas simultâneas com a mesma chave criam um único pagamento", async () => {
    const { service, store } = setup();
    const body = { amountCents: 1000, cardToken: "tok_approved" };
    const [a, b] = await Promise.all([
      service.create(body, "race"),
      service.create(body, "race"),
    ]);
    assert.equal(a.id, b.id);
    assert.equal(store.payments.size, 1);
  });

  test("mesma chave com corpo diferente é rejeitada", async () => {
    const { service } = setup();
    await service.create({ amountCents: 1000, cardToken: "tok_approved" }, "k");
    await assert.rejects(
      service.create({ amountCents: 2000, cardToken: "tok_approved" }, "k"),
      (err: unknown) => err instanceof PaymentError && err.code === "idempotency_key_reused",
    );
  });

  test("Idempotency-Key ausente é rejeitada", async () => {
    const { service } = setup();
    await assert.rejects(
      service.create({ amountCents: 1000, cardToken: "tok_approved" }, ""),
      (err: unknown) => err instanceof PaymentError && err.code === "missing_idempotency_key",
    );
  });
});

describe("transições e validação", () => {
  test("não captura pagamento recusado", async () => {
    const { service } = setup();
    const p = await service.create({ amountCents: 900, cardToken: "tok_declined" }, "k3");
    await assert.rejects(service.capture(p.id), { code: "invalid_state" });
  });

  test("não estorna antes de capturar", async () => {
    const { service } = setup();
    const p = await service.create({ amountCents: 900, cardToken: "tok_approved" }, "k4");
    await assert.rejects(service.refund(p.id), { code: "invalid_state" });
  });

  test("rejeita valor inválido (zero, decimal, string)", async () => {
    const { service } = setup();
    for (const amountCents of [0, -1, 10.5, "100"]) {
      await assert.rejects(
        service.create({ amountCents, cardToken: "tok_approved" }, `bad-${String(amountCents)}`),
        { code: "invalid_amount" },
      );
    }
  });

  test("rejeita dados brutos de cartão", async () => {
    const { service } = setup();
    await assert.rejects(
      service.create({ amountCents: 1000, cardToken: "tok_approved", cardNumber: "4111111111111111" }, "raw"),
      { code: "raw_card_data" },
    );
  });

  test("pagamento inexistente retorna not_found", async () => {
    const { service } = setup();
    await assert.rejects(service.capture("pay_nope"), { code: "not_found" });
  });
});

describe("webhook", () => {
  const secret = "whsec_test";
  const body = JSON.stringify({ type: "payment.captured" });

  test("assinatura válida é aceita", () => {
    const ts = 1_700_000_000;
    const sig = signWebhook(secret, ts, body);
    assert.equal(verifyWebhook(secret, ts, body, sig, 300, ts + 10), true);
  });

  test("corpo adulterado é rejeitado", () => {
    const ts = 1_700_000_000;
    const sig = signWebhook(secret, ts, body);
    assert.equal(verifyWebhook(secret, ts, body + " ", sig, 300, ts), false);
  });

  test("timestamp fora da tolerância é rejeitado (replay)", () => {
    const ts = 1_700_000_000;
    const sig = signWebhook(secret, ts, body);
    assert.equal(verifyWebhook(secret, ts, body, sig, 300, ts + 3600), false);
  });
});

describe("entrada HTTP", () => {
  test("dados brutos de cartão são rejeitados mesmo sem o campo amountCents explícito", async () => {
    const { service } = setup();
    await assert.rejects(
      service.create({ amountCents: 100, cardToken: "tok_approved", cvv: "123" } as never, "raw2"),
      { code: "raw_card_data" },
    );
  });
});
