import { NextResponse } from "next/server";
import { PaymentError } from "./errors.ts";
import type { Payment } from "./types.ts";

export function toPaymentResponse(payment: Payment, status = 200): NextResponse {
  return NextResponse.json(payment, { status });
}

export function errorResponse(error: unknown): NextResponse {
  if (error instanceof PaymentError) {
    return NextResponse.json({ error: error.message, code: error.code }, { status: error.status });
  }
  console.error("[payments] erro inesperado:", error);
  return NextResponse.json({ error: "Erro interno.", code: "internal" }, { status: 500 });
}
