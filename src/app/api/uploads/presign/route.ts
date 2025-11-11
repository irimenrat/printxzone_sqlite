import { NextResponse } from "next/server";
import { presignUpload } from "@/lib/s3";
export async function POST(req: Request) {
  const { key, contentType } = await req.json();
  if (!key || !contentType) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const url = await presignUpload(key, contentType);
  return NextResponse.json({ url });
}
