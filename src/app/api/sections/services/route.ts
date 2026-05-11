import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      where: { isVisible: true, isFeatured: true },
      orderBy: { sortOrder: 'asc' },
    })

    return NextResponse.json(services)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
