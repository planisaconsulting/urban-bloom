'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { MessageSquare, Star, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function FeedbackPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    experience: '',
    suggestions: '',
    visitDate: '',
    wouldRecommend: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // Check if user is logged in and pre-fill name and email (only on client)
    if (typeof window === 'undefined') return
    
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true'
    setIsLoggedIn(loggedIn)
    
    if (loggedIn) {
      const profile = localStorage.getItem('userProfile')
      if (profile) {
        const parsedProfile = JSON.parse(profile)
        setFormData(prev => ({
          ...prev,
          name: `${parsedProfile.name} ${parsedProfile.surname}`,
          email: parsedProfile.email
        }))
      }
    }
  }, [])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (formData.rating === 0) newErrors.rating = 'Please select a rating'
    if (!formData.experience.trim()) newErrors.experience = 'Please share your experience'
    if (!formData.wouldRecommend) newErrors.wouldRecommend = 'Please let us know if you would recommend us'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit feedback')
      }

      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting feedback:', error)
      setErrors({ submit: 'An error occurred. Please try again or contact us at info@urban-bloom.co.za' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleStarClick = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }))
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }))
    }
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
        <Header compact={false} />
        <WhatsAppButton />

        <section className="relative pt-[140px] md:pt-[180px] pb-16 px-6 flex-1">
          <div className="container mx-auto max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-xl text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="mb-6 flex justify-center"
              >
                <div className="w-20 h-20 bg-[#99d5cd] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
              </motion.div>
              
              <h2 className="text-4xl font-black text-[#99d5cd] mb-4 -skew-x-3">
                Thank You!
              </h2>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                Your feedback has been submitted successfully. We appreciate you taking the time to share your experience with us!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormData({
                      name: isLoggedIn ? formData.name : '',
                      email: isLoggedIn ? formData.email : '',
                      rating: 0,
                      experience: '',
                      suggestions: '',
                      visitDate: '',
                      wouldRecommend: ''
                    })
                  }}
                  className="bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold px-8 py-6 rounded-2xl shadow-xl transition-all duration-300"
                >
                  Submit Another Feedback
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/50 bg-white/70 backdrop-blur-xl hover:bg-white/90 text-gray-700 font-semibold px-8 py-6 rounded-2xl transition-all duration-300"
                >
                  <Link href="/">
                    Go to Home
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

  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header compact={false} />
      <WhatsAppButton />

      <section className="relative pt-[140px] md:pt-[180px] pb-16 px-6 flex-1">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-block"
            >
              <MessageSquare className="w-16 h-16 text-[#99d5cd] mx-auto" />
            </motion.div>
            <h1 className="text-5xl lg:text-7xl font-black text-[#99d5cd] leading-tight mb-6 -skew-x-3">
              SHARE YOUR EXPERIENCE
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
              We'd love to hear about your experience at Urban Bloom Ceramic Café. Your feedback helps us improve and serve you better.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-900 font-semibold mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isLoggedIn}
                      className={`w-full glass-card p-4 rounded-2xl backdrop-blur-xl bg-white/80 border ${
                        errors.name ? 'border-red-500' : 'border-white/50'
                      } outline-none text-gray-900 placeholder:text-gray-500 transition-all ${isLoggedIn ? 'opacity-70' : ''}`}
                      placeholder="Enter your name"
                      required
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-900 font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isLoggedIn}
                      className={`w-full glass-card p-4 rounded-2xl backdrop-blur-xl bg-white/80 border ${
                        errors.email ? 'border-red-500' : 'border-white/50'
                      } outline-none text-gray-900 placeholder:text-gray-500 transition-all ${isLoggedIn ? 'opacity-70' : ''}`}
                      placeholder="your.email@example.com"
                      required
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="visit-date" className="block text-gray-900 font-semibold mb-2">
                    Date of Visit (Optional)
                  </label>
                  <input
                    type="date"
                    id="visit-date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleChange}
                    className="w-full glass-card p-4 rounded-2xl backdrop-blur-xl bg-white/80 border border-white/50 outline-none text-gray-900 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-3">
                    Overall Rating *
                  </label>
                  <div className="flex items-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleStarClick(star)}
                        className={`transition-all duration-200 ${
                          star <= formData.rating
                            ? 'text-yellow-400 scale-110'
                            : 'text-gray-300 hover:text-yellow-200'
                        }`}
                      >
                        <Star
                          className={`w-10 h-10 ${star <= formData.rating ? 'fill-current' : ''}`}
                        />
                      </button>
                    ))}
                    {formData.rating > 0 && (
                      <span className="ml-2 text-gray-700 font-semibold">
                        {formData.rating} / 5
                      </span>
                    )}
                  </div>
                  {errors.rating && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.rating}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="experience" className="block text-gray-900 font-semibold mb-2">
                    Tell us about your experience *
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    rows={6}
                    className={`w-full glass-card p-4 rounded-2xl backdrop-blur-xl bg-white/80 border ${
                      errors.experience ? 'border-red-500' : 'border-white/50'
                    } outline-none text-gray-900 placeholder:text-gray-500 transition-all resize-none`}
                    placeholder="What did you enjoy most? How was the service? Share your thoughts..."
                    required
                  />
                  {errors.experience && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="suggestions" className="block text-gray-900 font-semibold mb-2">
                    Suggestions for Improvement (Optional)
                  </label>
                  <textarea
                    id="suggestions"
                    name="suggestions"
                    value={formData.suggestions}
                    onChange={handleChange}
                    rows={4}
                    className="w-full glass-card p-4 rounded-2xl backdrop-blur-xl bg-white/80 border border-white/50 outline-none text-gray-900 placeholder:text-gray-500 transition-all resize-none"
                    placeholder="How can we make your next visit even better?"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">
                    Would you recommend us to friends and family? *
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="wouldRecommend"
                        value="yes"
                        checked={formData.wouldRecommend === 'yes'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#99d5cd]"
                      />
                      <span className="text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="wouldRecommend"
                        value="no"
                        checked={formData.wouldRecommend === 'no'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#99d5cd]"
                      />
                      <span className="text-gray-700">No</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="wouldRecommend"
                        value="maybe"
                        checked={formData.wouldRecommend === 'maybe'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#99d5cd]"
                      />
                      <span className="text-gray-700">Maybe</span>
                    </label>
                  </div>
                  {errors.wouldRecommend && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.wouldRecommend}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <div className="p-4 bg-red-100 border border-red-500 rounded-2xl text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{errors.submit}</p>
                  </div>
                )}

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#99d5cd] hover:bg-[#7ac4ba] text-white font-semibold py-6 rounded-2xl shadow-xl transition-all duration-300 disabled:opacity-70 text-lg"
                  >
                    {isSubmitting ? 'Submitting Feedback...' : 'Submit Feedback'}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

