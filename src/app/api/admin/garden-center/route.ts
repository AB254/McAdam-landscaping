import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const gardenCenter = await prisma.gardenCenterSection.findFirst()
    return NextResponse.json(gardenCenter)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const existing = await prisma.gardenCenterSection.findFirst()

    const gardenCenter = existing
      ? await prisma.gardenCenterSection.update({ where: { id: existing.id }, data: body })
      : await prisma.gardenCenterSection.create({ data: body })

    return NextResponse.json(gardenCenter)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
