import { PrismaClient } from '@prisma/client'

// Try direct URL
const p = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL
    }
  }
})

try {
  await p.$queryRaw`SELECT 1`
  console.log('Direct URL: DB OK')
} catch(e) {
  console.log('Direct URL ERROR:', e.message)
} finally {
  await p.$disconnect()
}
