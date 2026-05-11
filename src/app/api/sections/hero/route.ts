import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const hero = await prisma.heroSection.findFirst()

    if (!hero) {
      return NextResponse.json({
        backgroundUrl: null,
        backgroundType: 'image',
        label: 'EST. 1979 • FOREST PARK, ILLINOIS',
        heading: 'Landscapes That Stand The Test of Time',
        subheading: 'For 47 years, the McAdam family has transformed Chicago\'s outdoor spaces with designs that endure.',
        ctaPrimaryText: 'Schedule a Consultation',
        ctaPrimaryLink: '#contact',
        ctaSecondaryText: 'View Our Work',
        ctaSecondaryLink: '#portfolio',
        showBadge: true,
        badgeText: '5/5 on Houzz',
        isVisible: true,
      })
    }

    return NextResponse.json(hero)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
