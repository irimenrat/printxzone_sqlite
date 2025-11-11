import { NextResponse } from "next/server";
export async function POST(req: Request) {
  // TODO: verify HMAC per Segpay docs using SEGPAY_WEBHOOK_SECRET
  const _body = await req.text();
  return NextResponse.json({ ok: true });
}
