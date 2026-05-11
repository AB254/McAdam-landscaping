import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const post = await prisma.newsPost.findUnique({ where: { slug } })
    if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 })

    const { name, email, content } = await req.json()
    if (!name || !email || !content) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    const comment = await prisma.newsComment.create({
      data: { postId: post.id, name, email, content },
    })
    return NextResponse.json(comment, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
