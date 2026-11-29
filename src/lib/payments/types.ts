export type PaymentStatus =
  | "pending"
  | "authorized"
  | "declined"
  | "captured"
  | "refunded";

export type Payment = {
  id: string;
  amountCents: number;
  currency: "BRL";
  status: PaymentStatus;
  /** Token do cartão gerado pelo SDK/checkout da adquirente. Nunca o PAN. */
  cardToken: string;
  authorizationId: string | null;
  declineReason: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PaymentEvent = {
  id: string;
  type: `payment.${PaymentStatus}`;
  paymentId: string;
  createdAt: string;
};

export type AcquirerResult =
  | { approved: true; authorizationId: string }
  | { approved: false; reason: string };

/** Contrato que qualquer adquirente real (ou fake) precisa implementar. */
export interface Acquirer {
  authorize(input: {
    paymentId: string;
    amountCents: number;
    cardToken: string;
  }): Promise<AcquirerResult>;
  capture(authorizationId: string, amountCents: number): Promise<boolean>;
  refund(authorizationId: string, amountCents: number): Promise<boolean>;
}
