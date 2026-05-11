import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const [section, areas] = await Promise.all([
      prisma.serviceAreaSection.findFirst(),
      prisma.serviceArea.findMany({
        where: { isVisible: true },
        orderBy: { sortOrder: 'asc' },
      }),
    ])

    return NextResponse.json({ section, areas })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
