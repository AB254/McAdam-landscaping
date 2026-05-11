import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const settings = await prisma.generalSettings.findFirst()
    return NextResponse.json(settings)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const existing = await prisma.generalSettings.findFirst()

    const settings = existing
      ? await prisma.generalSettings.update({ where: { id: existing.id }, data: body })
      : await prisma.generalSettings.create({ data: body })

    return NextResponse.json(settings)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
