'use client'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Coffee, IceCream, Cake, Utensils } from 'lucide-react'

const menuCategories = [
  {
    id: 1,
    title: 'Coffee & Hot Beverages',
    icon: Coffee,
    items: [
      { name: 'Cappuccino', price: 'R35', description: 'Espresso with steamed milk and foam' },
      { name: 'Latte', price: 'R35', description: 'Espresso with steamed milk' },
      { name: 'Americano', price: 'R30', description: 'Espresso with hot water' },
      { name: 'Mocha', price: 'R40', description: 'Espresso with chocolate and steamed milk' },
      { name: 'Flat White', price: 'R35', description: 'Double espresso with microfoam' },
      { name: 'Hot Chocolate', price: 'R30', description: 'Rich chocolate drink topped with cream' },
      { name: 'Tea Selection', price: 'R25', description: 'Various tea options available' },
    ]
  },
  {
    id: 2,
    title: 'Milkshakes & Cold Drinks',
    icon: IceCream,
    items: [
      { name: 'Chocolate Milkshake', price: 'R40', description: 'Rich chocolate milkshake' },
      { name: 'Vanilla Milkshake', price: 'R40', description: 'Classic vanilla milkshake' },
      { name: 'Strawberry Milkshake', price: 'R40', description: 'Fresh strawberry milkshake' },
      { name: 'Caramel Milkshake', price: 'R45', description: 'Salted caramel milkshake' },
      { name: 'Cold Drinks', price: 'R25', description: 'Assorted soft drinks' },
      { name: 'Fresh Juice', price: 'R30', description: 'Freshly squeezed fruit juice' },
    ]
  },
  {
    id: 3,
    title: 'Cakes & Sweet Treats',
    icon: Cake,
    items: [
      { name: 'Chocolate Cake Slice', price: 'R45', description: 'Rich chocolate cake' },
      { name: 'Red Velvet Cake', price: 'R45', description: 'Classic red velvet with cream cheese' },
      { name: 'Carrot Cake', price: 'R45', description: 'Spiced carrot cake with cream cheese frosting' },
      { name: 'Cheesecake Slice', price: 'R50', description: 'New York style cheesecake' },
      { name: 'Brownies', price: 'R35', description: 'Fudgy chocolate brownies' },
      { name: 'Muffins', price: 'R30', description: 'Various flavors available' },
      { name: 'Scones', price: 'R35', description: 'Freshly baked scones with jam and cream' },
    ]
  },
  {
    id: 4,
    title: 'Light Meals',
    icon: Utensils,
    items: [
      { name: 'Sandwich Selection', price: 'R55', description: 'Fresh bread with your choice of fillings' },
      { name: 'Toasted Sandwich', price: 'R50', description: 'Warm toasted sandwich' },
      { name: 'Soup of the Day', price: 'R45', description: 'Homemade soup served with bread' },
      { name: 'Salad Bowl', price: 'R60', description: 'Fresh mixed salad with dressing' },
      { name: 'Quiche Slice', price: 'R50', description: 'Daily selection of quiches' },
      { name: 'Wrap Selection', price: 'R55', description: 'Fresh wraps with various fillings' },
    ]
  }
]

export default function MenuPage() {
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
            className="text-center mb-16"
          >
            <motion.h1
              className="text-6xl lg:text-8xl font-black text-[#99d5cd] leading-tight mb-8 -skew-x-3"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              CAFÉ MENU
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Enjoy our selection of craft coffee, delicious milkshakes, fresh cakes, and light meals 
              while you paint your ceramic masterpiece.
            </p>
          </motion.div>

          {/* Menu Categories */}
          <div className="space-y-12">
            {menuCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 }}
                >
                  <div className="glass-card p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/80 border border-white/50 shadow-xl">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-4 bg-[#99d5cd]/10 rounded-2xl">
                        <IconComponent className="w-8 h-8 text-[#99d5cd]" />
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black text-gray-900 -skew-x-3 text-[#99d5cd]">
                        {category.title}
                      </h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {category.items.map((item, itemIndex) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: (categoryIndex * 0.1) + (itemIndex * 0.05) }}
                          className="flex items-start justify-between gap-4 p-4 rounded-2xl hover:bg-white/50 transition-colors group"
                        >
                          <div className="flex-grow">
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-lg font-black text-gray-900 group-hover:text-[#99d5cd] transition-colors">
                                {item.name}
                              </h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <span className="text-xl font-black text-[#99d5cd] flex-shrink-0">
                            {item.price}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Menu Note */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <div className="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/90 border border-white/50 shadow-xl max-w-4xl mx-auto text-center">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Note:</strong> Menu items are subject to availability. Special dietary requirements 
                can be accommodated - please inform our staff when ordering.
              </p>
              <p className="text-sm text-gray-600 italic">
                All prices are in South African Rand (ZAR) and include VAT where applicable.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

