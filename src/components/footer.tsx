'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Phone, MapPin, Mail, Facebook, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // TODO: Implement newsletter subscription API
    setTimeout(() => {
      setSubmitted(true)
      setIsSubmitting(false)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }, 500)
  }

  return (
    <footer className="relative backdrop-blur-xl bg-white/20 border-t border-white/30 shadow-xl mt-auto">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Left Column - Logo and Company Details */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Logo size="lg" href="/" className="inline-block mb-6 mx-auto" />
            <h3 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
              Urban Bloom Ceramic Café
            </h3>
            <div className="space-y-3 text-gray-700 flex flex-col items-center">
              <Link 
                href="https://www.google.com/maps/place/37+Theo+Str,+Wilkoppies,+Klerksdorp,+2571/@-26.8314266,26.6676355,17z/data=!3m1!4b1!4m6!3m5!1s0x1eefb0b0b0b0b0b1:0x1eefb0b0b0b0b0b1!8m2!3d-26.8314266!4d26.6676355!16s%2Fg%2F11c0v0v0v0?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 justify-center hover:text-[#99d5cd] transition-colors"
              >
                <MapPin className="w-5 h-5 text-[#99d5cd] mt-1 flex-shrink-0" />
                <p className="leading-relaxed text-center">Find us on Google Maps</p>
              </Link>
              <div className="flex items-center gap-3 justify-center">
                <Phone className="w-5 h-5 text-[#99d5cd] flex-shrink-0" />
                <Link href="tel:+27605317048" className="hover:text-[#99d5cd] transition-colors">
                  +27 60 531 7048
                </Link>
              </div>
              <div className="flex items-center gap-3 justify-center">
                <Mail className="w-5 h-5 text-[#99d5cd] flex-shrink-0" />
                <Link href="mailto:info@urbanbloom.co.za" className="hover:text-[#99d5cd] transition-colors">
                  info@urbanbloom.co.za
                </Link>
              </div>
              <div className="pt-4 space-y-3 flex flex-col items-center">
                <Link 
                  href="https://www.facebook.com/UrbanBloomCeramicCafe" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#99d5cd] hover:text-[#7ac4ba] transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Follow us on Facebook</span>
                </Link>
                <Link 
                  href="https://www.instagram.com/urban_bloomsa" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#99d5cd] hover:text-[#7ac4ba] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  <span>Follow us on Instagram</span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Middle Column - Newsletter Subscription */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
              Subscribe to Newsletter
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Stay updated with our latest workshops, events, and special offers!
            </p>
            <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-center">
              <div className="glass-card p-2 rounded-2xl backdrop-blur-xl bg-white/80 border border-white/50 w-full max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-transparent border-none outline-none px-4 py-3 text-gray-900 placeholder:text-gray-500 text-center"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting || submitted}
                className="w-full max-w-sm bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 rounded-2xl shadow-xl transition-all duration-300 disabled:opacity-70"
              >
                {submitted ? 'Subscribed! ✓' : isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
            <div className="mt-6 pt-6 border-t border-white/30 space-y-2">
              <Link 
                href="/terms-and-conditions"
                className="block text-sm text-gray-600 hover:text-[#99d5cd] transition-colors"
              >
                Terms and Conditions
              </Link>
              <Link 
                href="/privacy-policy"
                className="block text-sm text-gray-600 hover:text-[#99d5cd] transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Quick Links */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
              Quick Links
            </h3>
            <nav className="space-y-3 flex flex-col items-center">
              <Link 
                href="/" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Home
              </Link>
              <Link 
                href="/how-it-works" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                How It Works
              </Link>
              <Link 
                href="/shop" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Shop
              </Link>
              <Link 
                href="/techniques" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Techniques
              </Link>
              <Link 
                href="/gallery" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Gallery
              </Link>
              <Link 
                href="/events" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Events
              </Link>
              <Link 
                href="/#location" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Location & Hours
              </Link>
              <Link 
                href="/contact" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Contact Us
              </Link>
              <Link 
                href="/feedback" 
                className="block text-gray-700 hover:text-[#99d5cd] transition-colors py-2"
              >
                Feedback
              </Link>
            </nav>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-white/30 text-center text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p>© 2024 Urban Bloom Ceramic Café. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
