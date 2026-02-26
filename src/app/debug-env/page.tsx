'use client'

export default function DebugEnv() {
  // Get from window (injected by server)
  const windowEnv = typeof window !== 'undefined' ? (window as any).__SUPABASE_ENV__ : null
  
  return (
    <div className="min-h-screen bg-[#E3E2DC] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-[#99d5cd] mb-8 -skew-x-3">
          Environment Variables Debug
        </h1>
        <div className="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-xl">
          <pre className="bg-gray-900 text-green-400 p-6 rounded-2xl overflow-auto text-sm">
            {JSON.stringify(
              {
                fromWindow: {
                  url: windowEnv?.url || 'not found',
                  key: windowEnv?.anonKey?.slice(0, 10) || 'not found',
                  hasUrl: !!windowEnv?.url,
                  hasKey: !!windowEnv?.anonKey,
                  urlLength: windowEnv?.url?.length || 0,
                  keyLength: windowEnv?.anonKey?.length || 0,
                },
                fromProcessEnv: {
                  url: process.env.NEXT_PUBLIC_SUPABASE_URL || 'not found',
                  key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.slice(0, 10) || 'not found',
                  hasUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
                  hasKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
                  urlLength: process.env.NEXT_PUBLIC_SUPABASE_URL?.length || 0,
                  keyLength: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length || 0,
                },
              },
              null,
              2
            )}
          </pre>
          <div className="mt-6 p-4 bg-blue-100 border border-blue-500 rounded-2xl">
            <h2 className="font-bold text-gray-900 mb-2">What to look for:</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li><strong>Values visible</strong>: Env is loaded → bug is elsewhere</li>
              <li><strong>null / undefined</strong>: Env is NOT loaded → config issue</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

