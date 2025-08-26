import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Fieldwire - Construction App on the App Store - Apple", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
