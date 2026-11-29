import { NextResponse } from "next/server";
import { getPaymentService } from "@/lib/payments/singleton";
import { errorResponse, toPaymentResponse } from "@/lib/payments/http";

/** POST /api/payments  — header Idempotency-Key obrigatório. */
export async function POST(request: Request): Promise<NextResponse> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON inválido.", code: "invalid_json" }, { status: 400 });
  }
  try {
    // Repassa o corpo inteiro: o serviço valida e recusa dados brutos de cartão.
    const payment = await getPaymentService().create(
      body,
      request.headers.get("Idempotency-Key") ?? "",
    );
    return toPaymentResponse(payment, payment.status === "declined" ? 402 : 201);
  } catch (error) {
    return errorResponse(error);
  }
}
