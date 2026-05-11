'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Clock,
  Phone,
  MapPin,
  TreePine,
  Flower2,
  Shovel,
  Sprout,
  Leaf,
  Sun,
  Droplets,
  ChevronRight,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

const CATEGORIES = [
  { icon: TreePine, title: 'Trees & Shrubs', description: 'Shade trees, ornamental trees, evergreens, and flowering shrubs perfect for the Chicago climate.', color: 'from-forest to-pine' },
  { icon: Flower2, title: 'Perennials & Annuals', description: 'Seasonal color, native wildflowers, and perennial favorites for beds, borders, and containers.', color: 'from-pine to-moss' },
  { icon: Sprout, title: 'Soils & Mulch', description: 'Premium topsoil, compost, hardwood mulch, and specialty blends for every garden need.', color: 'from-moss to-sage' },
  { icon: Shovel, title: 'Tools & Supplies', description: 'Hand tools, fertilizers, pest control, planters, and everything to keep your garden thriving.', color: 'from-walnut to-bark' },
]

const TIPS = [
  { icon: Sun, title: 'Know Your Zone', desc: 'Chicago is USDA Zone 5b. Choose plants rated for zones 5 or lower for best winter survival.' },
  { icon: Droplets, title: 'Water Smart', desc: 'Deep, infrequent watering encourages deeper roots. Morning watering reduces disease risk.' },
  { icon: Leaf, title: 'Go Native', desc: 'Native plants require less maintenance and support local pollinators and wildlife.' },
]

const DEFAULT_HOURS = [
  { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
  { day: 'Saturday', time: '8:00 AM - 3:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

const SEASONAL_PICKS = [
  'Spring bulbs & perennials',
  'Summer annuals & hanging baskets',
  'Fall mums & ornamental grasses',
  'Winter evergreens & holiday décor',
]

export default function GardenCenterPage() {
  const [hours, setHours] = useState(DEFAULT_HOURS)
  const [activeCategory, setActiveCategory] = useState(0)
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: catRef, inView: catInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const { ref: tipsRef, inView: tipsInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: infoRef, inView: infoInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    fetch('/api/sections/garden-center')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.hours) setHours(d.hours) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % CATEGORIES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <Navbar />

      {/* Hero with parallax-style layers */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[55vh] min-h-[420px] max-h-[600px]">
          <Image
            src="/images/garden-center/garden.jpg"
            alt="McAdam Garden Center"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

          {/* Floating decorative leaves */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-[15%] hidden md:block"
          >
            <Leaf className="h-8 w-8 text-sage/30" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-32 right-[25%] hidden md:block"
          >
            <Leaf className="h-6 w-6 text-sage/20" />
          </motion.div>

          <div ref={heroRef} className="relative h-full flex items-end">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-10">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={heroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-4"
              >
                GARDEN CENTER
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white"
              >
                Visit Our Garden Center
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl"
              >
                Explore our curated selection of plants, trees, and garden supplies with expert guidance from our knowledgeable staff.
              </motion.p>

              {/* Animated seasonal ticker */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                {SEASONAL_PICKS.map((pick, i) => (
                  <motion.span
                    key={pick}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1.5 text-xs font-label font-medium text-white/90"
                  >
                    <Flower2 className="h-3 w-3 text-sage" />
                    {pick}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Categories with card flip animation */}
      <section className="py-20 md:py-28 bg-cream">
        <div ref={catRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={catInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
              WHAT WE CARRY
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Everything Your Garden Needs
            </h2>
            <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Category selector sidebar */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {CATEGORIES.map((cat, i) => (
                <motion.button
                  key={cat.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={catInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setActiveCategory(i)}
                  className={`flex items-center gap-4 rounded-2xl p-5 text-left transition-all duration-300 min-w-[200px] lg:min-w-0 cursor-pointer ${
                    activeCategory === i
                      ? 'bg-forest text-white shadow-lg shadow-forest/20 scale-[1.02]'
                      : 'bg-white text-charcoal hover:bg-forest/5 shadow-sm'
                  }`}
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    activeCategory === i ? 'bg-white/20' : 'bg-mint'
                  }`}>
                    <cat.icon className={`h-6 w-6 ${activeCategory === i ? 'text-white' : 'text-moss'}`} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm">{cat.title}</h3>
                    <p className={`text-xs mt-0.5 hidden lg:block ${
                      activeCategory === i ? 'text-white/70' : 'text-stone'
                    }`}>
                      Tap to explore
                    </p>
                  </div>
                  <ChevronRight className={`h-4 w-4 ml-auto hidden lg:block transition-transform ${
                    activeCategory === i ? 'translate-x-1 text-white' : 'text-stone'
                  }`} />
                </motion.button>
              ))}
            </div>

            {/* Category detail card with AnimatePresence */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl bg-white shadow-lg overflow-hidden"
                >
                  <div className={`h-3 bg-gradient-to-r ${CATEGORIES[activeCategory].color}`} />
                  <div className="p-8 md:p-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${CATEGORIES[activeCategory].color}`}
                    >
                      {(() => {
                        const Icon = CATEGORIES[activeCategory].icon
                        return <Icon className="h-8 w-8 text-white" />
                      })()}
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-charcoal mb-3">
                      {CATEGORIES[activeCategory].title}
                    </h3>
                    <p className="text-graphite leading-relaxed text-lg">
                      {CATEGORIES[activeCategory].description}
                    </p>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3.8, ease: 'linear' }}
                      className="mt-6 h-0.5 bg-gradient-to-r from-sage to-transparent rounded-full"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Garden Tips with staggered cards */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div ref={tipsRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={tipsInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
              GREEN THUMB TIPS
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Expert Advice From Our Team
            </h2>
            <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TIPS.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 40, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                animate={tipsInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative rounded-2xl bg-cream p-8 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-sage via-moss to-forest opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-mint"
                >
                  <tip.icon className="h-7 w-7 text-moss" />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-charcoal mb-2">
                  {tip.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {tip.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section with reveal animations */}
      <section className="py-20 md:py-28 bg-cream overflow-hidden">
        <div ref={infoRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={infoInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <Image
                src="/images/garden-center/garden.jpg"
                alt="Garden center plants and flowers"
                width={700}
                height={500}
                className="rounded-2xl w-full h-auto object-cover"
              />
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={infoInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 rounded-2xl bg-forest text-white p-4 shadow-xl"
              >
                <p className="font-display text-2xl font-bold">30+</p>
                <p className="text-white/70 text-xs font-label">Years Serving<br />Gardeners</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={infoInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Expert Advice, Quality Plants
              </h2>
              <motion.div
                initial={{ width: 0 }}
                animate={infoInView ? { width: 64 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="h-1 rounded-full bg-moss mb-6"
              />
              <p className="text-graphite leading-relaxed mb-4">
                Our Garden Center has been a destination for plant lovers since 1995.
                Whether you&apos;re an experienced gardener or just starting out, our
                team is here to help you find the perfect plants for your space.
              </p>
              <p className="text-graphite leading-relaxed mb-8">
                We source our stock from trusted local and regional growers, ensuring
                that every plant is healthy, hardy, and suited to thrive in the
                Chicagoland climate.
              </p>

              {/* Hours with stagger */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="rounded-2xl bg-white p-6 mb-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-moss" />
                  <h3 className="font-label font-semibold text-charcoal uppercase tracking-wider text-sm">
                    Hours
                  </h3>
                </div>
                <div className="space-y-2">
                  {hours.map((h, i) => (
                    <motion.div
                      key={h.day}
                      initial={{ opacity: 0, x: 20 }}
                      animate={infoInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-graphite font-label">{h.day}</span>
                      <span className="text-charcoal font-label font-medium">{h.time}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
                className="flex items-start gap-3 mb-6"
              >
                <MapPin className="h-5 w-5 text-moss mt-0.5 shrink-0" />
                <div>
                  <p className="text-charcoal font-label font-medium">517 Des Plaines Ave</p>
                  <p className="text-stone text-sm">Forest Park, IL 60130</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={infoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-label font-semibold text-white hover:bg-pine transition-colors btn-shimmer"
                >
                  <span className="btn-shimmer-overlay" />
                  Plan Your Visit
                </Link>
                <a
                  href="tel:7087712299"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest px-7 py-3 text-sm font-label font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  (708) 771-2299
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-forest relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/5"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full border border-white/5"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Planting?
          </h2>
          <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
            Stop by our Garden Center or give us a call. Our experts are ready to help you find exactly what you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 text-base font-label font-semibold text-white hover:bg-moss transition-colors btn-shimmer"
            >
              <span className="btn-shimmer-overlay" />
              Get Directions
            </Link>
            <a
              href="tel:7087712299"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-8 py-3.5 text-base font-label font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <Phone className="h-4 w-4" />
              (708) 771-2299
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
