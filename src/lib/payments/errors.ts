export class PaymentError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code: string) {
    super(message);
    this.name = "PaymentError";
    this.status = status;
    this.code = code;
  }
}
