# Email Setup for Contact & Feedback Forms

Both the contact form (`/contact`) and feedback form (`/feedback`) are configured to send emails to **info@urban-bloom.co.za**.

## Current Status

The forms are currently **logging submissions to the server console**. To actually send emails, you need to integrate an email service.

## Quick Setup with Resend (Recommended)

1. **Sign up for Resend** (free tier available): https://resend.com
2. **Get your API key** from the Resend dashboard
3. **Add to `.env.local`**:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
4. **Install Resend**:
   ```bash
   npm install resend
   ```
5. **Update the API routes** to uncomment the Resend code (already prepared in `src/app/api/contact/route.ts` and `src/app/api/feedback/route.ts`)

## Alternative: Other Email Services

- **SendGrid**: Similar setup, free tier available
- **Nodemailer**: Use with your SMTP server
- **AWS SES**: For AWS infrastructure
- **Mailgun**: Transactional email service

## Files Modified

- ✅ `src/app/api/contact/route.ts` - Contact form API endpoint
- ✅ `src/app/api/feedback/route.ts` - Feedback form API endpoint
- ✅ `src/app/contact/page.tsx` - Updated to call API
- ✅ `src/app/feedback/page.tsx` - Updated to call API

Both forms now send data to: **info@urban-bloom.co.za**



