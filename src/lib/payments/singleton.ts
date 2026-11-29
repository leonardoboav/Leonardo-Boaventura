import { FakeAcquirer } from "./acquirer-fake.ts";
import { InMemoryStore } from "./store.ts";
import { PaymentService } from "./service.ts";

type Holder = { service: PaymentService };
const globalForPayments = globalThis as unknown as { __payments?: Holder };

/** Mantém uma única instância mesmo com hot reload do Next em dev. */
export function getPaymentService(): PaymentService {
  if (!globalForPayments.__payments) {
    const store = new InMemoryStore();
    globalForPayments.__payments = { service: new PaymentService(store, new FakeAcquirer()) };
  }
  return globalForPayments.__payments.service;
}
