import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const [section, areas] = await Promise.all([
      prisma.serviceAreaSection.findFirst(),
      prisma.serviceArea.findMany({ orderBy: { sortOrder: 'asc' } }),
    ])

    return NextResponse.json({ section, areas })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const area = await prisma.serviceArea.create({ data: body })
    return NextResponse.json(area, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const existing = await prisma.serviceAreaSection.findFirst()

    const section = existing
      ? await prisma.serviceAreaSection.update({ where: { id: existing.id }, data: body })
      : await prisma.serviceAreaSection.create({ data: body })

    return NextResponse.json(section)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
