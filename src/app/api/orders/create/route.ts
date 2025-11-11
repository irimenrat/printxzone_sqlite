import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const Body = z.object({
  items: z.array(z.object({ productId: z.string().cuid() })),
  gateway: z.enum(["ccbill","segpay"]),
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const products = await prisma.product.findMany({
    where: { id: { in: parsed.data.items.map(i => i.productId) }, published: true },
    select: { id: true, priceCents: true },
  });
  const total = products.reduce((s,p)=> s + p.priceCents, 0);
  const order = await prisma.order.create({ data: {
    userId: "guest",
    totalCents: total,
    gateway: parsed.data.gateway,
    items: { create: products.map(p => ({ productId: p.id, priceCents: p.priceCents })) },
  }});
  return NextResponse.json({ id: order.id, totalCents: order.totalCents });
}
