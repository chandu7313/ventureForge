const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function run() {
  const report = await prisma.report.findUnique({ where: { id: 'cms4uo1a10007gikjwqwh4k0q' } })
  console.log(Object.keys(report).filter(k => report[k] !== null))
}
run().finally(() => prisma.$disconnect())
