const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const idea = await prisma.idea.findFirst({ orderBy: { createdAt: 'desc' } });
  console.log("LAST IDEA:", idea);
  const user = await prisma.user.findUnique({ where: { id: idea.userId } });
  console.log("USER:", user);
  const usage = await prisma.usageLog.findFirst({ orderBy: { timestamp: 'desc' } });
  console.log("USAGE LOG:", usage);
  const reports = await prisma.report.findMany({ where: { ideaId: idea.id } });
  console.log("REPORTS:", reports);
}
main().catch(console.error).finally(() => prisma.$disconnect());
