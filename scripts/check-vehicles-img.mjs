import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
const vehicles = await prisma.vehicle.findMany({ select: { name: true, imageUrl: true, isActive: true } })
console.log(JSON.stringify(vehicles, null, 2))
await prisma.$disconnect()
