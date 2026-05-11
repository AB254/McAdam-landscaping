import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  serviceInterest: z.string().optional(),
  propertyType: z.string().optional(),
  message: z.string().min(1, 'Message is required'),
  preferredContact: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const submission = await prisma.contactSubmission.create({
      data: parsed.data,
    })

    // Optionally send email via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        const contactInfo = await prisma.contactInfo.findFirst()
        const toEmail = contactInfo?.notificationEmail || 'scott@mcadamlandscape.com'

        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'McAdam Landscape <noreply@mcadamlandscape.com>',
            to: toEmail,
            subject: `New Contact Form Submission from ${parsed.data.name}`,
            html: `
              <h2>New Contact Submission</h2>
              <p><strong>Name:</strong> ${parsed.data.name}</p>
              <p><strong>Email:</strong> ${parsed.data.email}</p>
              <p><strong>Phone:</strong> ${parsed.data.phone || 'Not provided'}</p>
              <p><strong>Service Interest:</strong> ${parsed.data.serviceInterest || 'Not specified'}</p>
              <p><strong>Property Type:</strong> ${parsed.data.propertyType || 'Not specified'}</p>
              <p><strong>Message:</strong> ${parsed.data.message}</p>
              <p><strong>Preferred Contact:</strong> ${parsed.data.preferredContact || 'email'}</p>
            `,
          }),
        })
      } catch {
        // Email sending failed but submission was saved — don't fail the request
      }
    }

    return NextResponse.json({ success: true, id: submission.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
