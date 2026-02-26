'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

// Placeholder gallery images - replace with actual images
const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Finished ceramic pieces',
    category: 'Completed Works'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Ceramic painting in progress',
    category: 'In Progress'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Colorful ceramic mugs',
    category: 'Completed Works'
  },
  {
    id: 4,
    src: 'https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/ladies_painting.png',
    alt: 'Guests painting ceramics',
    category: 'Studio'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Ceramic plates and bowls',
    category: 'Completed Works'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Glazed ceramic figurines',
    category: 'Completed Works'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Ceramic workshop',
    category: 'Workshops'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Birthday party event',
    category: 'Events'
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    alt: 'Custom ceramic creations',
    category: 'Completed Works'
  }
]

const categories = ['All', 'Completed Works', 'Studio', 'Workshops', 'Events', 'In Progress']

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header compact={false} />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-[140px] md:pt-[180px] pb-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              OUR GALLERY
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Explore the beautiful creations from our studio and see what our guests have painted!
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#99d5cd] text-white shadow-xl'
                    : 'bg-white/80 text-gray-700 hover:bg-white/90 backdrop-blur-sm border border-white/50'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="group relative overflow-hidden rounded-3xl glass-card backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl cursor-pointer"
              >
                <div className="aspect-square relative">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-semibold">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

