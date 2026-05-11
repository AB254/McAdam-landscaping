import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const [bar, stats] = await Promise.all([
      prisma.socialProofBar.findFirst(),
      prisma.statItem.findMany({
        where: { isVisible: true },
        orderBy: { sortOrder: 'asc' },
      }),
    ])

    return NextResponse.json({ bar, stats })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
