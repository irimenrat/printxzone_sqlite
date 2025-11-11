import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  const personal = await db.license.upsert({
    where: { code: "PERSONAL" },
    update: {},
    create: { code: "PERSONAL", title: "Personal Use", terms: "No commercial use." }
  });

  const passHash = "$2a$10$LV4b8X5lJcicr4et4oWw9u6i9Y8qVg1dJfE4Zk6bH2sMZ8b8o9m6K"; // dummy

  const user = await db.user.upsert({
    where: { email: "demo@pxz.test" },
    update: {},
    create: { email: "demo@pxz.test", passwordHash: passHash, role: "DESIGNER" }
  });

  const designer = await db.designerProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id, displayName: "Printito", kycStatus: "APPROVED" }
  });

  await db.product.create({
    data: {
      slug: "axis-curve-v2",
      title: "Axis Curve v2",
      description: "Parametric comfort model.",
      priceCents: 990,
      category: "Toys",
      difficulty: "Intermediate",
      licenseId: personal.id,
      authorId: designer.id,
      published: true
    }
  });
}

main().finally(() => db.$disconnect());
