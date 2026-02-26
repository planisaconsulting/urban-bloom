'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  href?: string
}

const sizeClasses = {
  sm: { container: 'w-8 h-8', text: 'text-xs' },
  md: { container: 'w-28 h-28 md:w-40 md:h-40', text: 'text-lg md:text-xl' },
  lg: { container: 'w-24 h-24 md:w-[120px] md:h-[120px]', text: 'text-lg md:text-xl' },
}

const LOGO_URL = 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/logo_round.png'

export function Logo({ size = 'md', className = '', href = '/' }: LogoProps) {
  const [imageError, setImageError] = useState(false)

  const logoElement = (
    <motion.div
      className={`relative ${sizeClasses[size].container} rounded-full overflow-hidden flex items-center justify-center`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {!imageError ? (
        <Image
          src={LOGO_URL}
          alt="Urban Bloom Ceramic Café"
          fill
          className="object-cover rounded-full"
          priority={size === 'md'}
          onError={() => setImageError(true)}
          unoptimized={false}
        />
      ) : (
        <div className={`bg-[#99d5cd] rounded-full w-full h-full flex items-center justify-center text-white font-bold ${sizeClasses[size].text}`}>
          UB
        </div>
      )}
    </motion.div>
  )

  if (href) {
    const linkClassName = className ? className : 'flex items-center'
    return (
      <Link href={href} className={linkClassName}>
        {logoElement}
      </Link>
    )
  }

  return className ? (
    <div className={className}>
      {logoElement}
    </div>
  ) : logoElement
}

