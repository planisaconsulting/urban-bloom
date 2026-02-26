'use client'

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Get from window (injected by server layout)
  let url = ''
  let anonKey = ''
  
  if (typeof window !== 'undefined') {
    const env = (window as any).__SUPABASE_ENV__
    if (env?.url && env?.anonKey) {
      url = env.url
      anonKey = env.anonKey
    }
  }
  
  // Fallback to process.env (for non-Turbopack builds)
  if (!url || !anonKey) {
    url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
    anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  }

  // Validate
  if (!url || !anonKey) {
    console.error('❌ Supabase env missing', {
      windowEnv: typeof window !== 'undefined' ? (window as any).__SUPABASE_ENV__ : 'N/A',
      processEnv: {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL || 'empty',
        key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'exists' : 'empty',
      },
    })
    throw new Error('Missing Supabase environment variables. Check server console for injection status.')
  }

  return createBrowserClient(url, anonKey)
}

