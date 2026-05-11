import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const posts = await prisma.newsPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
      include: {
        _count: { select: { comments: true } },
      },
    })
    return NextResponse.json(posts)
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Server error' }, { status: 500 })
  }
}
