import type { Metadata } from 'next'
import './globals.css'
import { CookiesConsent } from '@/components/cookies-consent'

export const metadata: Metadata = {
  title: 'Urban Bloom Ceramic Café',
  description: 'Paint ceramics • Enjoy cafe menu • Host kids parties • Creative workshops',
  icons: {
    icon: [
      {
        url: 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/logo_round.png',
        type: 'image/png',
      },
    ],
    shortcut: 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/logo_round.png',
    apple: [
      {
        url: 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/logo_round.png',
        type: 'image/png',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Server component - can read process.env directly
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  // Debug: log to server console
  if (typeof window === 'undefined') {
    console.log('[SERVER] Env vars:', {
      hasUrl: !!supabaseUrl,
      hasKey: !!supabaseAnonKey,
      urlLength: supabaseUrl.length,
      keyLength: supabaseAnonKey.length,
    })
  }

  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {/* Inject env vars into window BEFORE any client components load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                window.__SUPABASE_ENV__ = {
                  url: ${JSON.stringify(supabaseUrl)},
                  anonKey: ${JSON.stringify(supabaseAnonKey)}
                };
                console.log('[CLIENT] Injected env vars:', {
                  hasUrl: !!window.__SUPABASE_ENV__.url,
                  hasKey: !!window.__SUPABASE_ENV__.anonKey
                });
              })();
            `,
          }}
        />
        {children}
        <CookiesConsent />
      </body>
    </html>
  )
}

