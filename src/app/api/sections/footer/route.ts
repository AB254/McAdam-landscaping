import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const footer = await prisma.footerContent.findFirst()
    return NextResponse.json(footer)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
