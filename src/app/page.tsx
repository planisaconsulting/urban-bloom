'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Palette, Coffee, PartyPopper, Calendar, Cake, Baby, Users, UsersRound, Phone } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { NextEvent } from '@/components/next-event'

export default function LandingPage() {
  return (
    <main className="min-h-[200vh] bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header showTracking={false} />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col pt-[140px] md:pt-[180px]">
        {/* Hero Image - Full Width */}
        <motion.div 
          className="relative w-full h-[60vh] md:h-[70vh]"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="https://qwiygtpzqfplqdxainsf.supabase.co/storage/v1/object/public/app_images/ladies_painting.png"
            alt="Ladies painting ceramics at Urban Bloom Ceramic Café"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Overlay gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#E3E2DC]/0 via-[#E3E2DC]/20 to-[#E3E2DC]/80" />
        </motion.div>

        {/* Hero Content - Overlay on image */}
        <div className="container mx-auto px-6 lg:px-12 -mt-32 md:-mt-48 relative z-10">
          <motion.div 
            className="max-w-4xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              Unleash Your Creativity
            </motion.h1>
            <motion.p 
              className="text-2xl text-gray-700 mb-12 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Paint ceramics • Enjoy cafe menu • Host kids parties • Creative workshops
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ delay: 0.4 }}
              >
                <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
                  <Link href="tel:+27605317048" className="flex items-center gap-2">
                    BOOK NOW <span className="text-lg">→</span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Grid */}
      <section className="py-32 px-6">
        <motion.div 
          className="container mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-6xl font-black text-center text-gray-900 mb-24 -skew-x-3"
            initial={{ scaleX: 0.9 }}
            whileInView={{ scaleX: 1 }}
          >
            Your Creative Escape
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              { icon: Palette, title: 'Ceramic Painting', desc: '100+ bisque pieces. All materials included.' },
              { icon: Coffee, title: 'Cafe Menu', desc: 'Craft coffee, milkshakes, cakes, light meals.' },
              { icon: PartyPopper, title: 'Kids Parties', desc: 'Turntable parties, painting included.' },
              { icon: Calendar, title: 'Workshops', desc: 'Team building, date nights, art classes.' }
            ].map((feature, i) => {
              const IconComponent = feature.icon
              return (
                <motion.div 
                  key={feature.title}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="glass-card p-8 rounded-3xl text-center backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl group-hover:shadow-2xl group-hover:bg-white/90 transition-all duration-500 h-full">
                    <div className="flex justify-center mb-6">
                      <IconComponent className="w-16 h-16 text-[#99d5cd] group-hover:scale-110 group-hover:text-[#7ac4ba] transition-all duration-300" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[#99d5cd]">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* Next Event */}
      <NextEvent />

      {/* Facebook Feed */}
      <section id="facebook-feed" className="py-32 px-6 bg-[#E3E2DC]/80">
        <motion.div 
          className="container mx-auto max-w-5xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-6xl font-black text-center text-gray-900 mb-12 -skew-x-3 text-[#99d5cd]"
            initial={{ scaleX: 0.9 }}
            whileInView={{ scaleX: 1 }}
          >
            Follow Our Journey
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Stay connected with our latest creations, workshops, and cafe specials
          </motion.p>
          <motion.div 
            className="glass-card p-6 sm:p-8 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-full flex justify-center overflow-hidden rounded-2xl">
              <div className="w-full max-w-[500px]">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FUrbanBloomCeramicCafe&tabs=timeline&width=500&height=800&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                  width="500"
                  height="800"
                  style={{ border: 'none', overflow: 'hidden', borderRadius: '16px', width: '100%', minHeight: '500px' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Urban Bloom Ceramic Café Facebook Feed"
                  className="w-full"
                />
              </div>
            </div>
            <div className="text-center mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline" className="border-[#99d5cd]/50 bg-white/70 backdrop-blur-xl hover:bg-[#99d5cd]/10 text-[#5bb3a7] font-semibold px-8 py-6">
                <Link href="https://www.facebook.com/UrbanBloomCeramicCafe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Visit Our Facebook Page <span className="text-lg">→</span>
                </Link>
              </Button>
              <Button asChild className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold px-8 py-6 rounded-full shadow-xl">
                <Link href="/gallery" className="flex items-center gap-2">
                  View Full Gallery <span className="text-lg">→</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Events Section - Venue Rental */}
      <section id="events" className="py-32 px-6 bg-[#E3E2DC]/60">
        <motion.div 
          className="container mx-auto max-w-7xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-6xl font-black text-center text-gray-900 mb-12 -skew-x-3 text-[#99d5cd]"
            initial={{ scaleX: 0.9 }}
            whileInView={{ scaleX: 1 }}
          >
            Host Your Special Event
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-700 text-center mb-16 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Rent our beautiful venue for your celebrations and gatherings. Perfect for intimate events up to 35 guests.
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { 
                icon: Cake, 
                title: 'Birthday Parties', 
                desc: 'Celebrate special milestones with a creative and fun atmosphere.',
                color: 'text-pink-500'
              },
              { 
                icon: Baby, 
                title: 'Baby Showers', 
                desc: 'Joyful gatherings for expecting parents and their loved ones.',
                color: 'text-blue-400'
              },
              { 
                icon: UsersRound, 
                title: 'Gatherings', 
                desc: 'Family reunions, friend get-togethers, and social events.',
                color: 'text-purple-500'
              },
              { 
                icon: Users, 
                title: 'Meetings', 
                desc: 'Corporate events, team building, and professional gatherings.',
                color: 'text-indigo-500'
              }
            ].map((event, i) => {
              const IconComponent = event.icon
              return (
                <motion.div 
                  key={event.title}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="glass-card p-8 rounded-3xl text-center backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl group-hover:shadow-2xl group-hover:bg-white/90 transition-all duration-500 h-full">
                    <div className="flex justify-center mb-6">
                      <IconComponent className={`w-16 h-16 ${event.color} group-hover:scale-110 transition-all duration-300`} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[#99d5cd]">{event.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{event.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div 
            className="glass-card p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users className="w-8 h-8 text-[#99d5cd]" />
              <h3 className="text-3xl font-black text-gray-900 -skew-x-3">
                Capacity: Up to 35 Guests
              </h3>
            </div>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Our cozy and creative space is perfect for intimate celebrations. Includes ceramic painting activities, 
              cafe menu options, and flexible seating arrangements to make your event memorable.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
                <Link href="tel:+27605317048" className="flex items-center gap-2">
                  <Phone className="w-6 h-6" />
                  Book Your Event
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/50 bg-white/70 backdrop-blur-xl text-xl px-12 py-8 font-bold rounded-3xl hover:bg-white/90 text-gray-700">
                <Link href="/#location">View Venue</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Location - Last Section Before Footer */}
      <section id="location" className="py-32 px-6 bg-[#E3E2DC]/80">
        <motion.div 
          className="container mx-auto max-w-4xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <motion.h2 className="text-6xl font-black text-center text-gray-900 mb-12 -skew-x-3">
            Find Us in Klerksdorp
          </motion.h2>
          <div className="glass-card p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl">
            <div className="text-center mb-8">
              <p className="text-xl text-gray-600 mb-6">+27 60 531 7048</p>
              <Button asChild variant="outline" className="border-[#99d5cd]/50 bg-white/70 backdrop-blur-xl hover:bg-[#99d5cd]/10 text-[#5bb3a7] font-semibold px-8 py-6">
                <Link 
                  href="https://www.google.com/maps/place/37+Theo+Str,+Wilkoppies,+Klerksdorp,+2571/@-26.8314266,26.6676355,17z/data=!3m1!4b1!4m6!3m5!1s0x1eefb0b0b0b0b0b1:0x1eefb0b0b0b0b0b1!8m2!3d-26.8314266!4d26.6676355!16s%2Fg%2F11c0v0v0v0?entry=ttu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Open in Google Maps →
                </Link>
              </Button>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2278.4788130004254!2d26.66763547122974!3d-26.83142657479292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDQ5JzUzLjEiUyAyNsKwNDAnMDYuMiJF!5e1!3m2!1sen!2sza!4v1768042582105!5m2!1sen!2sza"
              width="100%" height="500" style={{borderRadius: '24px', border: 'none'}} 
              allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </section>
      <Footer />
    </main>
  )
}

