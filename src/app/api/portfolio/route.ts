import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      where: { isVisible: true },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
    })
    return NextResponse.json(projects)
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Server error' }, { status: 500 })
  }
}
