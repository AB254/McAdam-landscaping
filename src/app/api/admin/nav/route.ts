import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const navItems = await prisma.navMenu.findMany({
      orderBy: { sortOrder: 'asc' },
    })
    return NextResponse.json(navItems)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const navItem = await prisma.navMenu.create({ data: body })
    return NextResponse.json(navItem, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const { items } = body as { items: { id: string; sortOrder: number }[] }

    await Promise.all(
      items.map((item) =>
        prisma.navMenu.update({
          where: { id: item.id },
          data: { sortOrder: item.sortOrder },
        })
      )
    )

    const navItems = await prisma.navMenu.findMany({
      orderBy: { sortOrder: 'asc' },
    })

    return NextResponse.json(navItems)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
