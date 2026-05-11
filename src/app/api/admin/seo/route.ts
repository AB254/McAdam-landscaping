import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const seo = await prisma.seoSettings.findMany({ orderBy: { page: 'asc' } })
    return NextResponse.json(seo)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const seo = await prisma.seoSettings.upsert({
      where: { page: body.page },
      update: { metaTitle: body.metaTitle, metaDesc: body.metaDesc, ogImageUrl: body.ogImageUrl },
      create: body,
    })
    return NextResponse.json(seo)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
