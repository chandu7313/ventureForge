const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function run() {
  const report = await prisma.report.findUnique({ where: { id: 'cms4uo1a10007gikjwqwh4k0q' } })
  console.log(JSON.stringify(report.marketData, null, 2))
}
run().finally(() => prisma.$disconnect())
