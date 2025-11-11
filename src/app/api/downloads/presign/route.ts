import { NextResponse } from "next/server";
import { presignDownload } from "@/lib/s3";
import { getSession } from "@/lib/auth";
export async function POST(req: Request) {
  if (!getSession()) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { key } = await req.json();
  if (!key) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const url = await presignDownload(key);
  return NextResponse.json({ url });
}
