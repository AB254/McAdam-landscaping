import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const [bar, stats] = await Promise.all([
      prisma.socialProofBar.findFirst(),
      prisma.statItem.findMany({ orderBy: { sortOrder: 'asc' } }),
    ])

    return NextResponse.json({ bar, stats })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const { bar: barData, stats: statsData } = body

    // Upsert the social proof bar
    let bar = null
    if (barData) {
      const existing = await prisma.socialProofBar.findFirst()
      bar = existing
        ? await prisma.socialProofBar.update({ where: { id: existing.id }, data: barData })
        : await prisma.socialProofBar.create({ data: barData })
    }

    // Update stat items if provided
    let stats = null
    if (statsData && Array.isArray(statsData)) {
      await Promise.all(
        statsData.map((stat: { id?: string; number: string; label: string; icon?: string; sortOrder?: number; isVisible?: boolean }) =>
          stat.id
            ? prisma.statItem.update({ where: { id: stat.id }, data: stat })
            : prisma.statItem.create({ data: stat })
        )
      )
      stats = await prisma.statItem.findMany({ orderBy: { sortOrder: 'asc' } })
    }

    return NextResponse.json({ bar, stats })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
