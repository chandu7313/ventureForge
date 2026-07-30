const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function run() {
  const report = await prisma.report.findUnique({ where: { id: 'cms4uo1a10007gikjwqwh4k0q' } })
  console.log('Fields present:')
  for (const key of Object.keys(report)) {
    if (report[key] !== null && report[key] !== undefined) {
      console.log(`- ${key}`)
    }
  }
}
run().finally(() => prisma.$disconnect())
