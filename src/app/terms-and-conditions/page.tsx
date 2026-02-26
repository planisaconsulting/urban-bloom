'use client'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#E3E2DC] overflow-x-hidden flex flex-col">
      <Header compact={false} />
      <WhatsAppButton />

      <section className="relative pt-[140px] md:pt-[180px] pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3 text-center"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              TERMS AND CONDITIONS
            </motion.h1>

            <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
              <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    1. General Information
                  </h2>
                  <p className="leading-relaxed">
                    Welcome to Urban Bloom Ceramic Café. These Terms and Conditions govern your use of our services, 
                    including ceramic painting, venue rental, and cafe services. By using our services, you agree to 
                    be bound by these terms.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    2. Services
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Urban Bloom Ceramic Café offers the following services:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Ceramic painting with bisque pieces</li>
                    <li>Cafe menu and beverages</li>
                    <li>Venue rental for events (up to 35 guests)</li>
                    <li>Workshops and creative sessions</li>
                    <li>Kids parties and special events</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    3. Booking and Reservations
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Bookings can be made via phone, in-person, or through our website. We recommend booking in advance, 
                    especially for events and parties.
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>All bookings are subject to availability</li>
                    <li>Deposits may be required for event bookings</li>
                    <li>Cancellations must be made at least 48 hours in advance for a full refund</li>
                    <li>No-shows may be charged a cancellation fee</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    4. Ceramic Painting Process
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Our ceramic painting process includes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Selection of bisque pieces (prices start from R55)</li>
                    <li>All painting materials provided (underglazes, brushes, water, sponges)</li>
                    <li>Average painting time: 1.5 hours</li>
                    <li>Additional R20/hour studio fee after 2 hours</li>
                    <li>Firing process: 4-5 weeks (subject to load shedding delays)</li>
                    <li>Collection within 3 months of notification</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    5. Payment Terms
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Payment terms and conditions:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Payment is due at the time of service unless otherwise arranged</li>
                    <li>We accept cash and card payments</li>
                    <li>Event bookings may require a deposit (non-refundable if cancelled less than 48 hours before)</li>
                    <li>All prices are in South African Rand (ZAR) and include VAT where applicable</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    6. Liability and Damages
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Urban Bloom Ceramic Café is not liable for:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Damage to personal belongings brought into the studio</li>
                    <li>Accidents resulting from misuse of materials or equipment</li>
                    <li>Delays in firing due to load shedding or equipment failure</li>
                    <li>Loss or damage to pieces during the firing process (we take all reasonable care)</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    We recommend that guests supervise children at all times and follow staff instructions.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    7. Event Rental Terms
                  </h2>
                  <p className="leading-relaxed mb-3">
                    For venue rental events:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Maximum capacity: 35 guests</li>
                    <li>Rental includes use of studio space and ceramic painting activities</li>
                    <li>Additional catering and decorations can be arranged</li>
                    <li>Event duration and pricing to be confirmed at booking</li>
                    <li>Guests are responsible for any damage to venue property</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    8. Collection of Finished Pieces
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Collection terms:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>You will be notified via SMS/Email when your piece is ready</li>
                    <li>Collection hours: Monday-Saturday, 9am-5pm</li>
                    <li>Pieces must be collected within 3 months of notification</li>
                    <li>Uncollected pieces may be disposed of after 3 months</li>
                    <li>Please bring proof of purchase or identification when collecting</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    9. Changes to Terms
                  </h2>
                  <p className="leading-relaxed">
                    Urban Bloom Ceramic Café reserves the right to modify these terms and conditions at any time. 
                    Changes will be effective immediately upon posting. Continued use of our services constitutes 
                    acceptance of the modified terms.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    10. Contact Information
                  </h2>
                  <p className="leading-relaxed">
                    For questions about these Terms and Conditions, please contact us:
                  </p>
                  <p className="leading-relaxed mt-2">
                    <strong>Urban Bloom Ceramic Café</strong><br />
                    37 Theo Str, Wilkoppies, Klerksdorp<br />
                    Phone: +27 60 531 7048<br />
                    Email: info@urbanbloom.co.za
                  </p>
                </div>

                <div className="pt-6 border-t border-white/30">
                  <p className="text-sm text-gray-600 italic">
                    Last updated: December 2024
                  </p>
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

