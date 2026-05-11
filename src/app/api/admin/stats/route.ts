import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const [services, projects, testimonials, newSubmissions, totalSubmissions] =
      await Promise.all([
        prisma.service.count(),
        prisma.project.count(),
        prisma.testimonial.count(),
        prisma.contactSubmission.count({ where: { status: 'new' } }),
        prisma.contactSubmission.count(),
      ])

    return NextResponse.json({
      services,
      projects,
      testimonials,
      newSubmissions,
      totalSubmissions,
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
