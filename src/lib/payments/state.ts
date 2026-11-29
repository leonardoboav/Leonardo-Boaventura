import type { PaymentStatus } from "./types.ts";

/** Transições permitidas. Qualquer outra é rejeitada pelo serviço. */
const transitions: Record<PaymentStatus, readonly PaymentStatus[]> = {
  pending: ["authorized", "declined"],
  authorized: ["captured"],
  declined: [],
  captured: ["refunded"],
  refunded: [],
};

export function canTransition(from: PaymentStatus, to: PaymentStatus): boolean {
  return transitions[from].includes(to);
}
