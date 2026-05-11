'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  CheckCircle,
  Award,
  Users,
  TreePine,
  ShieldCheck,
  Phone,
  Leaf,
} from 'lucide-react'
import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Quality Craftsmanship',
    description: 'Every project is built to last, using premium materials and time-tested techniques.',
  },
  {
    icon: Users,
    title: 'Family Values',
    description: 'We treat every client like family — honest communication, fair pricing, and genuine care.',
  },
  {
    icon: TreePine,
    title: 'Sustainability',
    description: 'We use native plants, water-smart irrigation, and eco-friendly practices wherever possible.',
  },
  {
    icon: Award,
    title: 'Industry Leadership',
    description: 'Active board members in ILCA and recognized as leaders in the landscape industry.',
  },
]

const MILESTONES = [
  { year: '1979', event: 'Scott and Rob McAdam found the company in Forest Park, IL' },
  { year: '1985', event: 'Expanded into commercial landscape maintenance' },
  { year: '1995', event: 'Opened the Garden Center to serve retail customers' },
  { year: '2005', event: 'Added municipal services division for public spaces' },
  { year: '2010', event: 'Introduced snow and ice management services' },
  { year: '2020', event: 'Celebrated 40+ years with over 5,000 projects completed' },
  { year: 'Today', event: 'Continuing the legacy as a third-generation family business' },
]

const STATS = [
  { value: '45+', label: 'Years of Service' },
  { value: '5,000+', label: 'Projects Completed' },
  { value: '3', label: 'Generations' },
  { value: '100%', label: 'Satisfaction Goal' },
]

const HIGHLIGHTS = [
  'Family-Owned Since 1979',
  'Full Design-Build-Maintain',
  'Active Industry Board Members',
  '5,000+ Projects Completed',
]

export default function AboutPage() {
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: storyRef, inView: storyInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: valuesRef, inView: valuesInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const { ref: timelineRef, inView: timelineInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const parallaxRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[50vh] min-h-[400px] max-h-[550px]">
          <Image
            src="/images/about/about-banner.jpg"
            alt="McAdam Landscape team"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div ref={heroRef} className="relative h-full flex items-end">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-10">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={heroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-4"
              >
                OUR STORY
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white"
              >
                A Family Legacy,{' '}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={heroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="text-sage"
                >
                  Rooted in Excellence
                </motion.span>
              </motion.h1>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Bar */}
      <section ref={statsRef} className="py-10 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-white/10">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center px-4"
              >
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={statsInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 200 }}
                  className="font-display text-3xl md:text-4xl font-bold text-white"
                >
                  {stat.value}
                </motion.p>
                <p className="text-white/60 text-sm font-label mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story with parallax image */}
      <section className="py-20 md:py-28 bg-cream">
        <div ref={storyRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              ref={parallaxRef}
              initial={{ opacity: 0, x: -40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden">
                <motion.div style={{ y: parallaxY }}>
                  <Image
                    src="/images/about/about-banner.jpg"
                    alt="McAdam team working on a landscape project"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover scale-110"
                  />
                </motion.div>
              </div>
              {/* Floating accent */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={storyInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-4 bg-sage text-white rounded-2xl p-5 shadow-xl"
              >
                <Leaf className="h-6 w-6 mb-1" />
                <p className="font-display text-xl font-bold">Since</p>
                <p className="font-display text-3xl font-bold">1979</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Over Four Decades of Transforming Outdoor Spaces
              </h2>
              <motion.div
                initial={{ width: 0 }}
                animate={storyInView ? { width: 64 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="h-1 rounded-full bg-moss mb-6"
              />
              <p className="text-graphite leading-relaxed mb-4">
                Founded in 1979 by brothers Scott and Rob McAdam in Forest Park, Illinois,
                McAdam Landscape Professionals has grown from a small family operation into one
                of the western suburbs&apos; most trusted landscape companies.
              </p>
              <p className="text-graphite leading-relaxed mb-4">
                For over four decades, we&apos;ve been dedicated to creating outdoor spaces that
                bring lasting value and beauty to our community. From residential gardens to
                corporate campuses, our work reflects a deep commitment to craftsmanship and
                client satisfaction.
              </p>
              <p className="text-graphite leading-relaxed mb-8">
                Today, as a third-generation family business, we continue to uphold the same
                values that built our reputation: honest work, creative design, and genuine
                care for every property we touch.
              </p>

              <ul className="space-y-3">
                {HIGHLIGHTS.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={storyInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={storyInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.6 + i * 0.1, type: 'spring', stiffness: 300 }}
                    >
                      <CheckCircle className="h-5 w-5 text-sage shrink-0" />
                    </motion.div>
                    <span className="font-label font-medium text-charcoal">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values with hover effects */}
      <section className="py-20 md:py-28 bg-white">
        <div ref={valuesRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
              OUR VALUES
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              What Drives Us Every Day
            </h2>
            <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group text-center p-6 rounded-2xl hover:bg-cream transition-colors cursor-default"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-mint group-hover:bg-forest transition-colors"
                >
                  <value.icon className="h-7 w-7 text-moss group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-charcoal mb-2">
                  {value.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline with connected animations */}
      <section className="py-20 md:py-28 bg-cream">
        <div ref={timelineRef} className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
              OUR JOURNEY
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Milestones Along the Way
            </h2>
            <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
          </motion.div>

          <div className="relative">
            {/* Animated line */}
            <motion.div
              initial={{ height: 0 }}
              animate={timelineInView ? { height: '100%' } : {}}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute left-8 top-0 w-px bg-gradient-to-b from-forest via-moss to-sage"
            />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -30 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                  className="relative flex gap-6 items-start group"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={timelineInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.12, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-forest text-white font-display font-bold text-sm shadow-lg group-hover:bg-sage transition-colors"
                  >
                    {m.year}
                  </motion.div>
                  <div className="pt-4">
                    <p className="text-graphite leading-relaxed group-hover:text-charcoal transition-colors">
                      {m.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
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
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
            Let&apos;s bring your outdoor vision to life. Schedule a free consultation with our team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 text-base font-label font-semibold text-white hover:bg-moss transition-colors btn-shimmer"
            >
              <span className="btn-shimmer-overlay" />
              Request Free Consultation
            </a>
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
