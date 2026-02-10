require('dotenv').config();

const { PrismaClient } = require('../dist/generated/prisma/client');

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$executeRawUnsafe(
    "UPDATE KaracsonyiAjandek SET updatedAt = NOW() WHERE updatedAt IS NULL OR updatedAt = '0000-00-00 00:00:00' OR DATE_FORMAT(updatedAt,'%m')='00' OR DATE_FORMAT(updatedAt,'%d')='00'"
  );
  console.log('updated', result);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
