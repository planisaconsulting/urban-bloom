import { NextRequest, NextResponse } from 'next/server'

const RECIPIENT_EMAIL = 'info@urban-bloom.co.za'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, rating, experience, suggestions, visitDate, wouldRecommend } = body

    // Validate required fields
    if (!name || !email || !rating || !experience || !wouldRecommend) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Format email content
    const emailSubject = `Feedback Form: ${rating}/5 stars from ${name}`
    const emailBody = `
New feedback submission from Urban Bloom website:

Name: ${name}
Email: ${email}
Rating: ${rating}/5 stars
Visit Date: ${visitDate || 'Not provided'}
Would Recommend: ${wouldRecommend}

Experience:
${experience}

${suggestions ? `Suggestions for Improvement:
${suggestions}` : ''}

---
This email was sent from the Urban Bloom feedback form.
`

    // In production, you would send this email using a service like:
    // - Resend (recommended for Next.js)
    // - SendGrid
    // - Nodemailer with SMTP
    // - AWS SES
    
    // For now, we'll log it and return success
    // You can integrate an email service here
    console.log('Feedback form submission:')
    console.log('To:', RECIPIENT_EMAIL)
    console.log('Subject:', emailSubject)
    console.log('Body:', emailBody)

    // TODO: Integrate email service (Resend, SendGrid, etc.)
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'feedback@urban-bloom.co.za',
    //   to: RECIPIENT_EMAIL,
    //   subject: emailSubject,
    //   text: emailBody,
    //   replyTo: email,
    // })

    return NextResponse.json(
      { message: 'Feedback submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing feedback form:', error)
    return NextResponse.json(
      { error: 'Failed to process feedback form' },
      { status: 500 }
    )
  }
}



