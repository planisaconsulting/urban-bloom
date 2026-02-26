'use client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, MapPin, Mail, MessageCircle, Facebook, Instagram } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('Error submitting contact form:', error)
      alert('Failed to send message. Please try again or contact us directly at info@urban-bloom.co.za')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const whatsappNumber = '27605317048'
  const whatsappLink = `https://wa.me/${whatsappNumber}`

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
              CONTACT US
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Get in touch with us! We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <h2 className="text-3xl font-black text-gray-900 mb-6 -skew-x-3 text-[#99d5cd]">
                  Send Us a Message
                </h2>
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-xl text-gray-700 font-semibold">Message sent successfully!</p>
                    <p className="text-gray-600 mt-2">We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#99d5cd] transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#99d5cd] transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#99d5cd] transition-all"
                        placeholder="+27 12 345 6789"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 backdrop-blur-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#99d5cd] transition-all"
                      >
                        <option value="">Select a subject</option>
                        <option value="booking">Booking Inquiry</option>
                        <option value="event">Event Rental</option>
                        <option value="general">General Inquiry</option>
                        <option value="technique">Technique Question</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 backdrop-blur-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#99d5cd] transition-all resize-none"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 rounded-2xl shadow-xl transition-all duration-300 disabled:opacity-70"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <h2 className="text-3xl font-black text-gray-900 mb-8 -skew-x-3 text-[#99d5cd]">
                  Get in Touch
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-[#99d5cd] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Address</p>
                      <p className="text-gray-700 leading-relaxed">
                        37 Theo Str, Wilkoppies<br />
                        Klerksdorp, South Africa
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Phone</p>
                      <Link href="tel:+27605317048" className="text-[#99d5cd] hover:text-[#7ac4ba] transition-colors">
                        +27 60 531 7048
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-[#99d5cd] flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Email</p>
                      <Link href="mailto:info@urbanbloom.co.za" className="text-[#99d5cd] hover:text-[#7ac4ba] transition-colors">
                        info@urbanbloom.co.za
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/30">
                  <h3 className="font-semibold text-gray-900 mb-4">Chat with us on WhatsApp</h3>
                  <Button
                    asChild
                    className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-6 rounded-2xl shadow-xl transition-all duration-300"
                  >
                    <Link href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Start WhatsApp Chat
                    </Link>
                  </Button>
                </div>

                <div className="mt-6 pt-6 border-t border-white/30">
                  <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <Link
                      href="https://www.facebook.com/UrbanBloomCeramicCafe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/50 rounded-full hover:bg-white/70 transition-colors"
                    >
                      <Facebook className="w-6 h-6 text-[#99d5cd]" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/urban_bloomsa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/50 rounded-full hover:bg-white/70 transition-colors"
                    >
                      <Instagram className="w-6 h-6 text-[#99d5cd]" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                <h2 className="text-2xl font-black text-gray-900 mb-6 -skew-x-3 text-[#99d5cd]">
                  Opening Hours
                </h2>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span className="font-semibold">Monday - Saturday</span>
                    <span>9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}


