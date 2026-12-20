import { PrismaClient } from '@prisma/client'
const p = new PrismaClient()
try {
  await p.$queryRaw`SELECT 1`
  console.log('DB OK')
} catch(e) {
  console.log('DB ERROR:', e.message)
} finally {
  await p.$disconnect()
}
