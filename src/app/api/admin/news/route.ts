import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function GET() {
  try {
    const posts = await prisma.newsPost.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { comments: true } } },
    })
    return NextResponse.json(posts)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const title = formData.get('title') as string
    const slug = formData.get('slug') as string
    const excerpt = formData.get('excerpt') as string
    const content = formData.get('content') as string
    const author = (formData.get('author') as string) || 'McAdam Landscaping'
    const isPublished = formData.get('isPublished') === 'true'
    const file = formData.get('coverImage') as File | null

    let coverImage = (formData.get('coverImageUrl') as string) || null

    if (file && file.size > 0) {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'news')
      await mkdir(uploadsDir, { recursive: true })
      const ext = path.extname(file.name)
      const fileName = `${slug}-${Date.now()}${ext}`
      const filePath = path.join(uploadsDir, fileName)
      const buffer = Buffer.from(await file.arrayBuffer())
      await writeFile(filePath, buffer)
      coverImage = `/uploads/news/${fileName}`
    }

    const post = await prisma.newsPost.create({
      data: {
        title,
        slug,
        excerpt: excerpt || null,
        content,
        coverImage,
        author,
        isPublished,
        publishedAt: isPublished ? new Date() : null,
      },
    })
    return NextResponse.json(post, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Server error' }, { status: 500 })
  }
}
