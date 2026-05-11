'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Star } from 'lucide-react'
import Image from 'next/image'

const HERO_IMAGES = [
  '/images/hero/hero-home-1.jpg',
  '/images/hero/hero-home-2.jpg',
  '/images/hero/hero-home-3.jpg',
]

const DEFAULT_DATA = {
  label: 'EST. 1979 • FOREST PARK, ILLINOIS',
  heading: 'Landscapes That Stand The Test of Time',
  subheading:
    "Full-service landscape design, installation, and maintenance for Chicago’s western suburbs. Family-owned for over 47 years.",
  ctaPrimary: { text: 'Get a Free Estimate', href: '#contact' },
  ctaSecondary: { text: 'View Our Work', href: '/portfolio' },
  badge: '5/5 on Houzz',
}

export default function HeroSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    fetch('/api/sections/hero')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  const advance = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_IMAGES.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(advance, 6000)
    return () => clearInterval(timer)
  }, [advance])

  const words = data.heading.split(' ')

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Slideshow background with Ken Burns */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.5 }, scale: { duration: 8, ease: 'linear' } }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[current]}
            alt="McAdam Landscape"
            fill
            sizes="100vw"
            className="object-cover"
            priority={current === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.25em' }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6 font-label text-xs font-medium text-white/90 uppercase"
        >
          {data.label}
        </motion.p>

        {/* Heading - word by word */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-white/80 font-body leading-relaxed mb-10"
        >
          {data.subheading}
        </motion.p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href={data.ctaPrimary.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.7 }}
            className="btn-shimmer rounded-full bg-sage px-8 py-4 text-base font-label font-semibold text-white hover:bg-moss transition-all hover:shadow-xl hover:shadow-sage/20"
          >
            <span className="btn-shimmer-overlay" />
            {data.ctaPrimary.text}
          </motion.a>
          <motion.a
            href={data.ctaSecondary.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.9 }}
            className="rounded-full border-2 border-white/30 px-8 py-4 text-base font-label font-semibold text-white hover:bg-white/10 hover:border-white/60 transition-all"
          >
            {data.ctaSecondary.text}
          </motion.a>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              i === current ? 'w-8 bg-sage' : 'w-3 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-label text-white/50 uppercase tracking-widest">
          Scroll
        </span>
        <ChevronDown className="h-5 w-5 text-white/50 animate-bounce-down" />
      </motion.div>

      {/* Houzz badge */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="absolute bottom-12 right-6 md:right-12 hidden md:flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2"
      >
        <Star className="h-4 w-4 text-gold fill-gold" />
        <span className="text-sm font-label font-semibold text-white">
          {data.badge}
        </span>
      </motion.div>
    </section>
  )
}
