import { prisma } from "../lib/prisma";

async function main() {
  const r = await prisma.$queryRaw`SELECT now(), version()`;
  console.log(r);
}

main().finally(() => prisma.$disconnect());
