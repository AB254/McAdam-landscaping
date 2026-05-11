import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const about = await prisma.aboutSection.findFirst()
    return NextResponse.json(about)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const existing = await prisma.aboutSection.findFirst()

    const about = existing
      ? await prisma.aboutSection.update({ where: { id: existing.id }, data: body })
      : await prisma.aboutSection.create({ data: body })

    return NextResponse.json(about)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
