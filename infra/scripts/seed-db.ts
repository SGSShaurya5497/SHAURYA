import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seed() {
  console.log("🌱 Seeding database...");

  const passwordHash = await bcrypt.hash("Password123!", 12);
  const apiKey = `tsl_${crypto.randomUUID().replace(/-/g, "")}`;

  // ── Seed a demo brand ───────────────────────────────────────────────────────
  const brand = await prisma.brand.upsert({
    where: { email: "demo@acmestone.com" },
    update: {
      name: "Acme Stone Co.",
      plan: "growth",
    },
    create: {
      name: "Acme Stone Co.",
      email: "demo@acmestone.com",
      passwordHash,
      plan: "growth",
      apiKeys: {
        create: {
          key: apiKey,
          usageCount: 0,
          monthlyLimit: 500,
        },
      },
    },
  });

  console.log("✅ Brand created:", brand.id);

  // ── Seed demo slabs ─────────────────────────────────────────────────────────
  const slabs = [
    {
      brandId: brand.id,
      name: "Calacatta Gold",
      category: "marble" as const,
      sku: "CAL-001",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
      active: true,
    },
    {
      brandId: brand.id,
      name: "Black Granite Absolute",
      category: "granite" as const,
      sku: "GRN-002",
      imageUrl: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800",
      active: true,
    },
  ];

  for (const slab of slabs) {
    const existing = await prisma.slab.findFirst({
      where: { brandId: slab.brandId, sku: slab.sku },
      select: { id: true },
    });

    if (existing) {
      await prisma.slab.update({
        where: { id: existing.id },
        data: {
          name: slab.name,
          category: slab.category,
          imageUrl: slab.imageUrl,
          active: slab.active,
        },
      });
    } else {
      await prisma.slab.create({ data: slab });
    }
  }

  console.log(`✅ ${slabs.length} slabs seeded`);
  console.log(`🔑 Demo API key: ${apiKey}`);
  console.log("🎉 Seed complete!");
}

seed()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
