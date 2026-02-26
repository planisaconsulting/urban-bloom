'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Brush, Palette, Sparkles, Layers } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const techniques = [
  {
    id: 1,
    title: 'Solid Color Application',
    description: 'Apply underglaze evenly across the entire surface for a smooth, uniform finish. Use broad, overlapping strokes.',
    icon: Palette,
    steps: [
      'Choose your color',
      'Load brush with underglaze',
      'Apply in thin, even coats',
      'Allow to dry between coats if needed'
    ]
  },
  {
    id: 2,
    title: 'Blending & Gradients',
    description: 'Create smooth color transitions by blending wet underglazes together. Perfect for sunsets, skies, and gradients.',
    icon: Brush,
    steps: [
      'Apply base color',
      'While wet, add second color',
      'Blend with a clean, damp brush',
      'Work quickly before it dries'
    ]
  },
  {
    id: 3,
    title: 'Stippling & Texture',
    description: 'Use the tip of your brush to create texture and patterns. Great for adding detail and visual interest.',
    icon: Sparkles,
    steps: [
      'Dip brush tip in underglaze',
      'Tap lightly on surface',
      'Build up pattern gradually',
      'Vary pressure for texture'
    ]
  },
  {
    id: 4,
    title: 'Layering & Depth',
    description: 'Build up colors in layers to create depth and dimension. Darker colors underneath show through lighter top layers.',
    icon: Layers,
    steps: [
      'Start with darkest base layer',
      'Let dry completely',
      'Add lighter colors on top',
      'Build up to desired effect'
    ]
  },
  {
    id: 5,
    title: 'Sponging Techniques',
    description: 'Use a natural sea sponge to create unique textures and patterns. Excellent for creating organic, natural effects.',
    icon: Brush,
    steps: [
      'Dampen sponge slightly',
      'Dip in underglaze',
      'Pat or dab on surface',
      'Rotate sponge for variation'
    ]
  },
  {
    id: 6,
    title: 'Fine Detail Work',
    description: 'Use smaller brushes for intricate details, outlines, and fine lines. Practice steady hand movements for precision.',
    icon: Sparkles,
    steps: [
      'Choose appropriate brush size',
      'Use minimal underglaze',
      'Work from top to bottom',
      'Take your time with details'
    ]
  }
]

export default function TechniquesPage() {
  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header compact={false} />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative pt-[140px] md:pt-[180px] pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h1
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              PAINTING TECHNIQUES
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
              Master the art of ceramic painting with these helpful techniques. Our friendly staff is always available to assist you!
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button asChild size="lg" className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 px-8 rounded-full shadow-xl">
                <Link href="/contact">Need Help? Ask Our Staff</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Techniques Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techniques.map((technique, index) => {
              const IconComponent = technique.icon
              return (
                <motion.div
                  key={technique.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl group-hover:shadow-2xl group-hover:bg-white/90 transition-all duration-500 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-[#99d5cd]/10 rounded-2xl group-hover:bg-[#99d5cd]/20 transition-colors">
                        <IconComponent className="w-8 h-8 text-[#99d5cd] group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="text-2xl font-black text-gray-900 group-hover:text-[#99d5cd] transition-colors">
                        {technique.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                      {technique.description}
                    </p>
                    <div className="space-y-2">
                      <p className="font-semibold text-gray-900 text-sm mb-2">Steps:</p>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                        {technique.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <div className="glass-card p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl max-w-4xl mx-auto">
              <h2 className="text-4xl font-black text-gray-900 mb-8 text-center -skew-x-3 text-[#99d5cd]">
                Pro Tips
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Always start with lighter colors and work towards darker ones</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Apply underglaze in thin coats for best results</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Let each layer dry slightly before adding details</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Use a damp sponge to correct mistakes while paint is wet</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Experiment with brush sizes for different effects</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#99d5cd] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">Take your time - there's no rush! Enjoy the creative process</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}




