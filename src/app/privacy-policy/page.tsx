'use client'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function PrivacyPolicyPage() {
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
              PRIVACY POLICY
            </motion.h1>

            <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
              <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    1. Introduction
                  </h2>
                  <p className="leading-relaxed">
                    Urban Bloom Ceramic Café ("we", "our", "us") is committed to protecting your privacy. This Privacy 
                    Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
                    website and use our services.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    2. Information We Collect
                  </h2>
                  <p className="leading-relaxed mb-3">
                    We may collect the following types of information:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Personal Information:</strong> Name, email address, phone number, and contact details</li>
                    <li><strong>Booking Information:</strong> Event details, guest counts, special requirements</li>
                    <li><strong>Payment Information:</strong> Payment method details (processed securely through payment processors)</li>
                    <li><strong>Usage Data:</strong> Website usage patterns, IP address, browser type, device information</li>
                    <li><strong>Communication Data:</strong> Correspondence with us via email, phone, or contact forms</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    3. How We Use Your Information
                  </h2>
                  <p className="leading-relaxed mb-3">
                    We use collected information for the following purposes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>To process bookings and reservations</li>
                    <li>To communicate with you about your bookings and services</li>
                    <li>To send newsletters and promotional materials (with your consent)</li>
                    <li>To improve our services and website experience</li>
                    <li>To comply with legal obligations</li>
                    <li>To prevent fraud and ensure security</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    4. Cookies and Tracking Technologies
                  </h2>
                  <p className="leading-relaxed mb-3">
                    We use cookies and similar tracking technologies to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Remember your preferences and settings</li>
                    <li>Analyze website traffic and usage patterns</li>
                    <li>Improve website functionality and user experience</li>
                    <li>Provide personalized content and advertisements</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    You can control cookies through your browser settings. However, disabling cookies may affect 
                    website functionality.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    5. Data Sharing and Disclosure
                  </h2>
                  <p className="leading-relaxed mb-3">
                    We do not sell your personal information. We may share your information with:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Service Providers:</strong> Third-party vendors who assist in operations (payment processors, email services)</li>
                    <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    All third parties are required to maintain the confidentiality of your information.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    6. Data Security
                  </h2>
                  <p className="leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your personal information 
                    against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                    over the internet is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    7. Your Rights
                  </h2>
                  <p className="leading-relaxed mb-3">
                    Under South African data protection laws, you have the right to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Access your personal information</li>
                    <li>Correct inaccurate or incomplete information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Object to processing of your information</li>
                    <li>Withdraw consent for marketing communications</li>
                    <li>Lodge a complaint with the Information Regulator</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    8. Data Retention
                  </h2>
                  <p className="leading-relaxed">
                    We retain your personal information only for as long as necessary to fulfill the purposes outlined 
                    in this Privacy Policy, unless a longer retention period is required by law. Booking information 
                    is typically retained for 3 years after the last interaction.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    9. Children's Privacy
                  </h2>
                  <p className="leading-relaxed">
                    Our services are family-friendly, but we do not knowingly collect personal information from children 
                    under 13 without parental consent. Parents or guardians should supervise children's use of our services 
                    and website.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    10. Third-Party Links
                  </h2>
                  <p className="leading-relaxed">
                    Our website may contain links to third-party websites (e.g., Facebook, Instagram). We are not 
                    responsible for the privacy practices of these external sites. We encourage you to review their 
                    privacy policies.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    11. Changes to This Privacy Policy
                  </h2>
                  <p className="leading-relaxed">
                    We may update this Privacy Policy from time to time. Changes will be posted on this page with an 
                    updated revision date. We encourage you to review this policy periodically.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-4 -skew-x-3 text-[#99d5cd]">
                    12. Contact Us
                  </h2>
                  <p className="leading-relaxed">
                    If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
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

