'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { X, Cookie } from 'lucide-react'
import Link from 'next/link'

export function CookiesConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already accepted cookies (only on client)
    if (typeof window === 'undefined') return
    
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (!cookieConsent) {
      // Show after a short delay
      setTimeout(() => setIsVisible(true), 1000)
    }
  }, [])

  const acceptCookies = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cookieConsent', 'accepted')
    }
    setIsVisible(false)
  }

  const declineCookies = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cookieConsent', 'declined')
    }
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="glass-card backdrop-blur-xl bg-white/95 border border-white/50 shadow-2xl rounded-3xl p-6 md:p-8 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#99d5cd]/10 rounded-2xl flex-shrink-0">
                <Cookie className="w-6 h-6 text-[#99d5cd]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-black text-gray-900 mb-2 -skew-x-3 text-[#99d5cd]">
                  Cookie Consent
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed text-sm md:text-base">
                  We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
                  By clicking "Accept All", you consent to our use of cookies. You can learn more in our{' '}
                  <Link href="/privacy-policy" className="text-[#99d5cd] hover:text-[#7ac4ba] underline">
                    Privacy Policy
                  </Link>.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={acceptCookies}
                    className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-3 px-6 rounded-full shadow-xl transition-all duration-300"
                  >
                    Accept All
                  </Button>
                  <Button
                    onClick={declineCookies}
                    variant="outline"
                    className="border-white/50 bg-white/70 backdrop-blur-xl hover:bg-white/90 text-gray-700 font-semibold py-3 px-6 rounded-full"
                  >
                    Decline
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-gray-600 hover:text-[#99d5cd] font-semibold py-3 px-6"
                  >
                    <Link href="/privacy-policy">Learn More</Link>
                  </Button>
                </div>
              </div>
              <button
                onClick={declineCookies}
                className="p-2 hover:bg-white/50 rounded-full transition-colors flex-shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

