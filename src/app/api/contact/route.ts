import { NextRequest, NextResponse } from 'next/server'

const RECIPIENT_EMAIL = 'info@urban-bloom.co.za'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Format email content
    const emailSubject = `Contact Form: ${subject}`
    const emailBody = `
New contact form submission from Urban Bloom website:

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Subject: ${subject}

Message:
${message}

---
This email was sent from the Urban Bloom contact form.
`

    // In production, you would send this email using a service like:
    // - Resend (recommended for Next.js)
    // - SendGrid
    // - Nodemailer with SMTP
    // - AWS SES
    
    // For now, we'll log it and return success
    // You can integrate an email service here
    console.log('Contact form submission:')
    console.log('To:', RECIPIENT_EMAIL)
    console.log('Subject:', emailSubject)
    console.log('Body:', emailBody)

    // TODO: Integrate email service (Resend, SendGrid, etc.)
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'contact@urban-bloom.co.za',
    //   to: RECIPIENT_EMAIL,
    //   subject: emailSubject,
    //   text: emailBody,
    //   replyTo: email,
    // })

    return NextResponse.json(
      { message: 'Contact form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Failed to process contact form' },
      { status: 500 }
    )
  }
}



