import { NextResponse } from "next/server";
import { getPaymentService } from "@/lib/payments/singleton";
import { errorResponse, toPaymentResponse } from "@/lib/payments/http";

type Params = { params: Promise<{ id: string; action: string }> };

/** POST /api/payments/{id}/capture  |  POST /api/payments/{id}/refund */
export async function POST(_request: Request, { params }: Params): Promise<NextResponse> {
  const { id, action } = await params;
  const service = getPaymentService();
  try {
    if (action === "capture") return toPaymentResponse(await service.capture(id));
    if (action === "refund") return toPaymentResponse(await service.refund(id));
    return NextResponse.json({ error: "Ação desconhecida.", code: "unknown_action" }, { status: 404 });
  } catch (error) {
    return errorResponse(error);
  }
}
