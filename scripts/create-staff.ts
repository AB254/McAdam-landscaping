import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '../src/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

async function main() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
  const prisma = new PrismaClient({ adapter })

  const hash = await bcrypt.hash('Admin101@2024!', 12)
  const user = await prisma.admin.upsert({
    where: { email: 'admin101@mcadamlandscape.com' },
    update: { password: hash, role: 'staff', name: 'Admin 101' },
    create: {
      email: 'admin101@mcadamlandscape.com',
      password: hash,
      name: 'Admin 101',
      role: 'staff',
    },
  })
  console.log('Staff user created:', user.email, 'role:', user.role)
  await prisma.$disconnect()
}

main().catch((e) => { console.error(e); process.exit(1) })
