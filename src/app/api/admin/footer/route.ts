import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const footer = await prisma.footerContent.findFirst()
    return NextResponse.json(footer)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const existing = await prisma.footerContent.findFirst()

    const footer = existing
      ? await prisma.footerContent.update({ where: { id: existing.id }, data: body })
      : await prisma.footerContent.create({ data: body })

    return NextResponse.json(footer)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
