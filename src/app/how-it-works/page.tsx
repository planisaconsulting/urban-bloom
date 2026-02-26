'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Sparkles, Flame } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header showTracking={false} compact={true} />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col pt-[140px] md:pt-[180px] pb-16">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              4 SIMPLE STEPS TO YOUR MASTERPIECE
            </motion.h1>
            <motion.p 
              className="text-3xl lg:text-4xl font-bold text-gray-700 mb-12 -skew-x-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Choose - Paint - Fire - Collect
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: 0.4 }}
              >
                <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
                  <Link href="tel:+27605317048">
                    BOOK NOW
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: 0.5 }}
              >
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step 1: Choose Your Piece */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80"
                alt="Studio shelves with bisque pottery pieces"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="glass-card p-10 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#99d5cd] flex items-center justify-center text-white font-black text-2xl">1</div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 -skew-x-3">BROWSE OUR STUDIO</h2>
                </div>
                <p className="text-xl text-gray-700 mb-4 leading-relaxed">
                  Choose from over 100 bisque pieces - mugs, plates, figurines, money boxes, and more!
                </p>
                <p className="text-lg font-semibold text-[#5bb3a7] mb-8">
                  Prices start from R55
                </p>
                <Button asChild className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl">
                  <Link href="#gallery">View Gallery</Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Step 2: Paint Your Piece */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#E3E2DC]/40 to-[#E3E2DC]/80">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card p-10 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#99d5cd] flex items-center justify-center text-white font-black text-2xl">2</div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 -skew-x-3">LET YOUR CREATIVITY FLOW</h2>
                </div>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    All painting materials provided - underglazes in every colour, brushes, water, sponges
                  </p>
                  <p>
                    Take as long as you need (avg. 1.5hrs). Additional R20/hour studio fee after 2hrs
                  </p>
                  <p className="font-semibold text-[#5bb3a7]">
                    Our friendly staff available to help
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden order-1 md:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Image
                src="https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/ladies_painting.png"
                alt="Customer painting ceramics at table"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Step 3: Leave to be Fired */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80"
                alt="Kiln room or firing process"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="glass-card p-10 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#99d5cd] flex items-center justify-center text-white font-black text-2xl">3</div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 -skew-x-3">WE TAKE CARE OF THE REST</h2>
                </div>
                <div className="space-y-3 text-lg text-gray-700 leading-relaxed">
                  <p>Write your name & contact number on the bottom</p>
                  <p>We photograph your piece for reference</p>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="font-semibold mb-2">Firing Schedule:</p>
                    <p>First firing (bisque to cone 04): 24-48hrs</p>
                    <p>Glaze firing (cone 06): 24-48hrs</p>
                    <p className="font-bold text-[#5bb3a7] mt-4">Total process: 4-5 weeks*</p>
                    <p className="text-sm text-gray-600 italic">*Load shedding may cause delays</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Step 4: Collect Your Masterpiece */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#E3E2DC]/40 to-[#E3E2DC]/80">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card p-10 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#99d5cd] flex items-center justify-center text-white font-black text-2xl">4</div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 -skew-x-3">COLLECT FROM CAFÉ</h2>
                </div>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    SMS/Email notification when ready (scan QR code at table to track)
                  </p>
                  <p className="font-semibold text-[#5bb3a7]">
                    Collect within 3 months
                  </p>
                  <div className="flex items-center gap-2 pt-4">
                    <Clock className="w-5 h-5 text-[#99d5cd]" />
                    <p className="font-semibold">Collection hours: 9am-5pm Mon-Sat</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden order-1 md:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80"
                alt="Finished glazed pottery display"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Important Info Block - Firing Process Explained */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-black text-center text-gray-900 mb-12 -skew-x-3 text-[#99d5cd]"
              initial={{ scaleX: 0.9 }}
              whileInView={{ scaleX: 1 }}
            >
              FIRING PROCESS EXPLAINED
            </motion.h2>
            <div className="glass-card p-10 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <motion.div
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <Flame className="w-6 h-6 text-[#99d5cd] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-lg text-gray-900 mb-1">First firing: 950-1000°C (bisque)</p>
                    <p className="text-gray-600">Initial firing to harden the clay</p>
                  </div>
                </motion.div>
                <motion.div
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <Sparkles className="w-6 h-6 text-[#99d5cd] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-lg text-gray-900 mb-1">Glaze firing: 950-1000°C (glossy finish)</p>
                    <p className="text-gray-600">Final firing to create the glossy glaze</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ready to Create? CTA */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#E3E2DC] to-[#E3E2DC]/60">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="glass-card p-16 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl text-center"
              whileHover={{ scale: 1.02 }}
            >
              <motion.h2 
                className="text-5xl md:text-6xl font-black text-gray-900 mb-8 -skew-x-3 text-[#99d5cd]"
                initial={{ scaleX: 0.9 }}
                whileInView={{ scaleX: 1 }}
              >
                READY TO CREATE?
              </motion.h2>
              <motion.p 
                className="text-2xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Book your creative session today!
              </motion.p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: 0.3 }}
                >
                  <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
                    <Link href="tel:+27605317048" className="flex items-center gap-2">
                      <Phone className="w-6 h-6" />
                      Call +27 60 531 7048
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button asChild variant="outline" size="lg" className="border-white/50 bg-white/70 backdrop-blur-xl text-xl px-12 py-8 font-bold rounded-3xl hover:bg-white/90 text-gray-700">
                    <Link 
                      href="https://www.google.com/maps/dir/?api=1&destination=37+Theo+Str,+Wilkoppies,+Klerksdorp,+South+Africa" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <MapPin className="w-6 h-6" />
                      Get Directions
                    </Link>
                  </Button>
                </motion.div>
              </div>
              <motion.div
                className="flex items-center justify-center gap-2 text-lg text-gray-600"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <MapPin className="w-5 h-5 text-[#99d5cd]" />
                <p className="font-semibold text-[#5bb3a7]">37 Theo Str, Wilkoppies, Klerksdorp</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
