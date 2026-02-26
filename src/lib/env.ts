'use client'

// Direct access - Next.js should expose NEXT_PUBLIC_* vars automatically
// If this doesn't work, it's a Turbopack/Next.js config issue
export const SUPABASE_URL = 
  (typeof window !== 'undefined' 
    ? (window as any).__ENV__?.NEXT_PUBLIC_SUPABASE_URL 
    : undefined) || 
  process.env.NEXT_PUBLIC_SUPABASE_URL || 
  ''

export const SUPABASE_ANON_KEY = 
  (typeof window !== 'undefined' 
    ? (window as any).__ENV__?.NEXT_PUBLIC_SUPABASE_ANON_KEY 
    : undefined) || 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
  ''

