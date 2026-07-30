import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.report.updateMany({
    where: { status: 'PROCESSING' },
    data: {
      status: 'FAILED',
      errorMessage: 'Reset stuck report due to missing BullMQ jobs',
      failedSectionIds: ['system_error']
    }
  });

  console.log(`Reset ${result.count} stuck reports to FAILED status so they can be regenerated.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
