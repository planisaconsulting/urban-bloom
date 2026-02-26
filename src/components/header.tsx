'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, MapPin, UserRound } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'

type HeaderProps = {
  showTracking?: boolean
  compact?: boolean
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/events', label: 'Events' },
  { href: '/contact', label: 'Contact' },
  { href: '/feedback', label: 'Feedback' },
]

export function Header({ showTracking = true, compact = false }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const padding = compact ? 'py-4' : 'py-6 md:py-8'

  const closeMenu = () => setOpen(false)
  const adminLink = '/admin/login'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-white/50 ${padding}`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Urban Bloom</p>
            <p className="text-sm font-semibold text-gray-800 -mt-1">Ceramic Café</p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#99d5cd] transition-colors">
              {link.label}
            </Link>
          ))}
          {showTracking && (
            <Link href="/tracking" className="hover:text-[#99d5cd] transition-colors">
              Track My Item
            </Link>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={adminLink}
            className="w-11 h-11 rounded-full border border-[#99d5cd]/60 bg-white/80 backdrop-blur-xl shadow-sm flex items-center justify-center text-gray-700 hover:text-[#5bb3a7] hover:border-[#5bb3a7] transition-colors"
            aria-label="Open admin menu"
          >
            <UserRound className="w-5 h-5" />
          </Link>
          <Button asChild variant="outline" className="border-[#99d5cd]/60 text-[#5bb3a7] hover:bg-[#99d5cd]/10">
            <Link href="tel:+27605317048" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Call
            </Link>
          </Button>
          <Button asChild className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white shadow-lg">
            <Link href="/#location" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Visit Us
            </Link>
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-3">
          <Link
            href={adminLink}
            className="w-11 h-11 rounded-full border border-[#99d5cd]/60 bg-white/80 backdrop-blur-xl shadow-sm flex items-center justify-center text-gray-700 hover:text-[#5bb3a7] hover:border-[#5bb3a7] transition-colors"
            aria-label="Open admin menu"
          >
            <UserRound className="w-5 h-5" />
          </Link>
          <Button asChild size="sm" variant="outline" className="border-[#99d5cd]/60 text-[#5bb3a7] hover:bg-[#99d5cd]/10">
            <Link href="tel:+27605317048" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Call
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-white/60 bg-white/60 shadow-sm text-gray-700 hover:text-[#99d5cd] transition-colors"
            aria-label="Toggle navigation"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-t border-white/50 bg-white/80 backdrop-blur-xl"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3 text-gray-800 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="py-2 hover:text-[#99d5cd] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {showTracking && (
                <Link
                  href="/tracking"
                  onClick={closeMenu}
                  className="py-2 hover:text-[#99d5cd] transition-colors"
                >
                  Track My Item
                </Link>
              )}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button asChild className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white w-full" onClick={closeMenu}>
                  <Link href="tel:+27605317048" className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Us
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full border-[#99d5cd]/60 text-[#5bb3a7]" onClick={closeMenu}>
                  <Link href="/#location" className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Directions
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
