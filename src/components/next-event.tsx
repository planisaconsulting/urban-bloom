'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, ArrowRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

interface Event {
  id: string
  title: string
  description: string | null
  event_date: string
  event_time: string | null
  location: string | null
  capacity: number | null
  image_url: string | null
}

export function NextEvent() {
  const [nextEvent, setNextEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNextEvent()
  }, [])

  const fetchNextEvent = async () => {
    try {
      // Check if environment variables are available
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        console.warn('Supabase environment variables not loaded. Please restart the dev server.')
        setLoading(false)
        return
      }

      const supabase = createClient()
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_active', true)
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date', { ascending: true })
        .limit(1)
        .maybeSingle()

      if (error) {
        console.error('Error fetching next event:', error)
        setNextEvent(null)
        return
      }
      setNextEvent(data || null)
    } catch (error) {
      console.error('Error fetching next event:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-ZA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeString: string | null) => {
    if (!timeString) return ''
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  if (loading) {
    return (
      <section className="py-32 px-6 bg-[#E3E2DC]/60">
        <div className="container mx-auto max-w-5xl">
          <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl text-center">
            <p className="text-xl text-gray-600">Loading upcoming events...</p>
          </div>
        </div>
      </section>
    )
  }

  // Show placeholder if no events
  if (!nextEvent) {
    return (
      <section className="py-32 px-6 bg-[#E3E2DC]/60">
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
            Upcoming Events
          </motion.h2>

          <motion.div 
            className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Calendar className="w-24 h-24 text-[#99d5cd] mx-auto mb-6 opacity-50" />
            <h3 className="text-3xl font-black text-gray-900 mb-4 -skew-x-3">
              Stay Tuned!
            </h3>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
              We're planning some amazing events for you. Check back soon for workshops, themed sessions, and special creative experiences.
            </p>
            <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
              <Link href="/events" className="flex items-center gap-2 justify-center">
                View All Events <ArrowRight className="w-6 h-6" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="py-32 px-6 bg-[#E3E2DC]/60">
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
          Upcoming Event
        </motion.h2>

        <motion.div 
          className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {nextEvent.image_url && (
              <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden">
                <Image
                  src={nextEvent.image_url}
                  alt={nextEvent.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            
            <div className="space-y-6">
              <div>
                <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 -skew-x-3">
                  {nextEvent.title}
                </h3>
                {nextEvent.description && (
                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    {nextEvent.description}
                  </p>
                )}
              </div>

              <div className="space-y-3 text-gray-700">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                  <span className="text-lg font-semibold">{formatDate(nextEvent.event_date)}</span>
                </div>
                {nextEvent.event_time && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                    <span className="text-lg">{formatTime(nextEvent.event_time)}</span>
                  </div>
                )}
                {nextEvent.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                    <span className="text-lg">{nextEvent.location}</span>
                  </div>
                )}
                {nextEvent.capacity && (
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                    <span className="text-lg">Up to {nextEvent.capacity} guests</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="glass-button-cta bg-[#99d5cd]/90 backdrop-blur-xl border-white/50 text-xl px-12 py-8 font-bold rounded-3xl shadow-2xl hover:shadow-[#99d5cd]/50 transition-all duration-500 text-white hover:bg-[#7ac4ba]/90">
                  <Link href="/events" className="flex items-center gap-2">
                    View All Events <ArrowRight className="w-6 h-6" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white/50 bg-white/70 backdrop-blur-xl text-xl px-12 py-8 font-bold rounded-3xl hover:bg-white/90 text-gray-700">
                  <Link href={`/events#event-${nextEvent.id}`}>Enquire Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

