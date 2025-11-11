import { NextResponse } from "next/server";
import { verifyCCBillSignature } from "@/lib/payments/ccbill";
export async function POST(req: Request) {
  const form = await req.formData();
  const params: Record<string,string> = {};
  form.forEach((v, k) => (params[k] = String(v)));
  if (!verifyCCBillSignature(params)) return NextResponse.json({ ok: false }, { status: 400 });
  // TODO: mark order state based on event
  return NextResponse.json({ ok: true });
}
