import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const gardenCenter = await prisma.gardenCenterSection.findFirst()
    return NextResponse.json(gardenCenter)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
