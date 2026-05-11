import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const contactInfo = await prisma.contactInfo.findFirst()
    return NextResponse.json(contactInfo)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
