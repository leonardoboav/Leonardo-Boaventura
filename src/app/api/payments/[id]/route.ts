import { NextResponse } from "next/server";
import { getPaymentService } from "@/lib/payments/singleton";
import { PaymentError } from "@/lib/payments/errors";
import { errorResponse, toPaymentResponse } from "@/lib/payments/http";

/** GET /api/payments/{id} */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;
  const payment = getPaymentService().get(id);
  if (!payment) {
    return errorResponse(new PaymentError("Pagamento não encontrado.", 404, "not_found"));
  }
  return toPaymentResponse(payment);
}
