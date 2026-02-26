'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export function WhatsAppButton() {
  const phoneNumber = '+27605317048'
  const whatsappLink = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}`
  const whatsappLogoUrl = 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/Whatsapp%20Round.webp'

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
        aria-label="Chat with us on WhatsApp"
      >
        <motion.div
          className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center cursor-pointer backdrop-blur-sm border-2 border-white/30 overflow-hidden"
          whileHover={{ boxShadow: '0 0 30px rgba(37, 211, 102, 0.5)' }}
        >
          <Image
            src={whatsappLogoUrl}
            alt="WhatsApp"
            width={64}
            height={64}
            className="w-full h-full object-cover rounded-full"
            unoptimized
          />
        </motion.div>
        <motion.div
          className="absolute -top-12 right-0 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/20 pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          Chat with us
          <div className="absolute bottom-0 right-4 translate-y-full">
            <div className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-900"></div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
