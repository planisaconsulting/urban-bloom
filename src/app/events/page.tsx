'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, DollarSign, Mail, Phone, X } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { createClient } from '@/lib/supabase/client'
import { WhatsAppButton } from '@/components/whatsapp-button'

interface Event {
  id: string
  title: string
  description: string | null
  event_date: string
  event_time: string | null
  end_date: string | null
  location: string | null
  capacity: number | null
  price: number | null
  image_url: string | null
  is_featured: boolean
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    numberOfGuests: 1
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('is_active', true)
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date', { ascending: true })

      if (error) throw error
      setEvents(data || [])
    } catch (error) {
      console.error('Error fetching events:', error)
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

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedEvent) return

    setSubmitting(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('event_inquiries')
        .insert({
          event_id: selectedEvent.id,
          name: inquiryForm.name,
          email: inquiryForm.email,
          phone: inquiryForm.phone,
          message: inquiryForm.message,
          number_of_guests: inquiryForm.numberOfGuests,
          status: 'pending'
        })

      if (error) throw error

      setSubmitted(true)
      setInquiryForm({
        name: '',
        email: '',
        phone: '',
        message: '',
        numberOfGuests: 1
      })
      setTimeout(() => {
        setSelectedEvent(null)
        setSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error('Error submitting inquiry:', error)
      alert('Failed to submit inquiry. Please try again or contact us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-[140px] md:pt-[180px] pb-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-black text-[#99d5cd] mb-8 -skew-x-3">
              Urban Bloom Events
            </h1>
            <div className="space-y-6 text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed text-left">
              <p>
                Creativity is always in season at Urban Bloom. Our events calendar is where inspiration comes to life, so be sure to check back often — seats are limited and bookings fill up quickly.
              </p>
              <p>
                Whether you're planning a relaxed family activity, a memorable date night, or a creative catch-up with friends, our events are designed to suit all ages and occasions. From hands-on ceramic painting sessions to special themed experiences, each event offers a chance to unwind, create, and connect.
              </p>
              <p>
                Urban Bloom Ceramic Café proudly hosts a variety of curated creative events, bringing fresh ideas and artistic energy to Klerksdorp — inspired by creative trends from around the country and reimagined in our own unique way.
              </p>
              <p>
                Looking to host something special? If you'd like to plan a private event, celebration, or group experience at Urban Bloom, get in touch with us to discuss your ideas and requirements — we'd love to help you create something memorable.
              </p>
              <p className="font-semibold text-gray-900 pt-4">
                Explore our upcoming events and secure your spot before they're gone.
              </p>
            </div>
          </motion.div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Loading events...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20">
              <Calendar className="w-24 h-24 text-[#99d5cd] mx-auto mb-6" />
              <h2 className="text-4xl font-black text-gray-900 mb-4">No Upcoming Events</h2>
              <p className="text-xl text-gray-600 mb-8">Check back soon for new events and workshops!</p>
              <Button asChild size="lg" className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white px-12 py-8 text-xl font-bold rounded-3xl">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                  onClick={() => setSelectedEvent(event)}
                >
                  {event.image_url && (
                    <div className="relative w-full h-48 mb-4 rounded-2xl overflow-hidden">
                      <Image
                        src={event.image_url}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-2xl font-black text-gray-900 mb-3">{event.title}</h3>
                  <div className="space-y-2 text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#99d5cd]" />
                      <span>{formatDate(event.event_date)}</span>
                    </div>
                    {event.event_time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#99d5cd]" />
                        <span>{formatTime(event.event_time)}</span>
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[#99d5cd]" />
                        <span>{event.location}</span>
                      </div>
                    )}
                    {event.capacity && (
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#99d5cd]" />
                        <span>Up to {event.capacity} guests</span>
                      </div>
                    )}
                    {event.price !== null && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#99d5cd]" />
                        <span>R{event.price}</span>
                      </div>
                    )}
                  </div>
                  {event.description && (
                    <p className="text-gray-700 mb-4 line-clamp-3">{event.description}</p>
                  )}
                  <Button className="w-full bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 rounded-2xl">
                    Enquire Now
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Inquiry Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/95 border border-white/50 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-4xl font-black text-gray-900 -skew-x-3">{selectedEvent.title}</h2>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4 mb-8 text-gray-700">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#99d5cd]" />
                <span>{formatDate(selectedEvent.event_date)}</span>
                {selectedEvent.event_time && <span className="ml-2">{formatTime(selectedEvent.event_time)}</span>}
              </div>
              {selectedEvent.description && (
                <p className="text-lg leading-relaxed">{selectedEvent.description}</p>
              )}
            </div>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#99d5cd] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Inquiry Sent!</h3>
                <p className="text-gray-600">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#99d5cd]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#99d5cd]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#99d5cd]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    value={inquiryForm.numberOfGuests}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, numberOfGuests: parseInt(e.target.value) || 1 })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#99d5cd]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message</label>
                  <textarea
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#99d5cd]"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 rounded-2xl"
                  >
                    {submitting ? 'Submitting...' : 'Send Inquiry'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedEvent(null)}
                    className="px-8 py-6 rounded-2xl"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

      <Footer />
    </main>
  )
}

