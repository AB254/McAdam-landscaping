import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const category = searchParams.get('category')

    const where: Record<string, unknown> = { isVisible: true }
    if (featured === 'true') where.isFeatured = true
    if (category) where.category = category

    const projects = await prisma.project.findMany({
      where,
      orderBy: { sortOrder: 'asc' },
    })

    return NextResponse.json(projects)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
