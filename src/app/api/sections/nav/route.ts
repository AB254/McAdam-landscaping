import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const navItems = await prisma.navMenu.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: 'asc' },
    })

    return NextResponse.json(navItems)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
