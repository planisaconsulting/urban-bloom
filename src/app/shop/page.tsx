'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Phone, ShoppingBag } from 'lucide-react'

const products = [
  { id: 1, name: 'Small Mug', category: 'Mugs', price: 'R55', sku: 'UB-MUG-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 2, name: 'Large Mug', category: 'Mugs', price: 'R75', sku: 'UB-MUG-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 3, name: 'Dinner Plate', category: 'Plates', price: 'R85', sku: 'UB-PLT-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 4, name: 'Side Plate', category: 'Plates', price: 'R65', sku: 'UB-PLT-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 5, name: 'Money Box - Animal', category: 'Money Boxes', price: 'R95', sku: 'UB-MBX-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 6, name: 'Money Box - Classic', category: 'Money Boxes', price: 'R85', sku: 'UB-MBX-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 7, name: 'Small Figurine', category: 'Figurines', price: 'R75', sku: 'UB-FIG-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 8, name: 'Large Figurine', category: 'Figurines', price: 'R120', sku: 'UB-FIG-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 9, name: 'Bowl - Small', category: 'Bowls', price: 'R70', sku: 'UB-BWL-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 10, name: 'Bowl - Large', category: 'Bowls', price: 'R110', sku: 'UB-BWL-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 11, name: 'Tea Cup & Saucer', category: 'Cups', price: 'R90', sku: 'UB-CUP-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 12, name: 'Casserole Dish', category: 'Dishes', price: 'R130', sku: 'UB-DSH-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 13, name: 'Vase - Small', category: 'Vases', price: 'R100', sku: 'UB-VAS-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 14, name: 'Vase - Large', category: 'Vases', price: 'R150', sku: 'UB-VAS-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 15, name: 'Picture Frame', category: 'Decorative', price: 'R85', sku: 'UB-DEC-001', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
  { id: 16, name: 'Wall Hanging', category: 'Decorative', price: 'R95', sku: 'UB-DEC-002', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header compact={false} />
      <WhatsAppButton />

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
              SHOP
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Browse our collection of ceramic pieces ready for painting. All pieces available in-studio.
              <br />
              <span className="font-semibold text-[#5bb3a7]">Prices start from R55</span>
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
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

          {/* Products Grid - 4 columns */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="glass-card p-6 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl group-hover:shadow-2xl group-hover:bg-white/90 transition-all duration-500 h-full flex flex-col">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs text-[#99d5cd] font-semibold mb-2 uppercase tracking-wide">
                      {product.category}
                    </p>
                    <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-[#99d5cd] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3">
                      SKU: {product.sku}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/30">
                    <span className="text-2xl font-black text-[#99d5cd]">
                      {product.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl max-w-4xl mx-auto text-center"
          >
            <div className="flex justify-center mb-6">
              <ShoppingBag className="w-16 h-16 text-[#99d5cd]" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
              Visit Our Studio
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
              All products shown are available in-studio at Urban Bloom Ceramic Café. 
              Come browse our full collection of over 100 bisque pieces!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 px-8 rounded-full shadow-xl">
                <Link href="/#location" className="flex items-center gap-2">
                  Get Directions
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/50 bg-white/70 backdrop-blur-xl hover:bg-white/90 text-gray-700 font-semibold py-6 px-8 rounded-full">
                <Link href="tel:+27605317048" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call to Inquire
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

