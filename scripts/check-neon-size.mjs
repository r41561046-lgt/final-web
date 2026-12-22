/**
 * Check Neon DB table sizes
 * Run after switching to PostgreSQL schema
 */
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// Use raw query to check table sizes in PostgreSQL
const sizes = await prisma.$queryRaw`
  SELECT
    relname AS table_name,
    pg_size_pretty(pg_total_relation_size(oid)) AS total_size,
    pg_total_relation_size(oid) AS size_bytes
  FROM pg_class
  WHERE relkind = 'r'
    AND relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
  ORDER BY pg_total_relation_size(oid) DESC;
`

console.log('\n=== NEON DB TABLE SIZES ===\n')
for (const row of sizes) {
  console.log(`  ${row.table_name.padEnd(30)} ${row.total_size}`)
}

const total = await prisma.$queryRaw`
  SELECT pg_size_pretty(pg_database_size(current_database())) AS db_size;
`
console.log(`\n  TOTAL DB SIZE: ${total[0].db_size}`)

await prisma.$disconnect()
