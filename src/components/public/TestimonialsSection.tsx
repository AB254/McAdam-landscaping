'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Jennifer M.',
    location: 'Oak Park, IL',
    rating: 5,
    text: 'McAdam completely transformed our backyard. From the initial design consultation to the final planting, every step was professional and thoughtful. Our neighbors constantly compliment the results!',
  },
  {
    id: '2',
    name: 'David & Sarah K.',
    location: 'River Forest, IL',
    rating: 5,
    text: "We've worked with McAdam for over 10 years now for both our home and rental properties. Their maintenance crew is reliable, detail-oriented, and always goes the extra mile. Can't recommend them enough.",
  },
  {
    id: '3',
    name: 'Robert T.',
    location: 'Hinsdale, IL',
    rating: 5,
    text: 'The patio and retaining wall McAdam built for us exceeded our expectations. The craftsmanship is exceptional, and they were incredibly responsive throughout the entire project. True professionals.',
  },
]

const DEFAULT_DATA = {
  label: 'TESTIMONIALS',
  heading: 'What Our Clients Say',
  testimonials: DEFAULT_TESTIMONIALS,
}

export default function TestimonialsSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  useEffect(() => {
    fetch('/api/sections/testimonials')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % data.testimonials.length)
  }, [data.testimonials.length])

  useEffect(() => {
    if (paused || !inView) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [paused, inView, next])

  const t = data.testimonials[current]

  return (
    <section className="py-20 md:py-28 bg-sand">
      <div
        ref={ref}
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
            {data.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
            {data.heading}
          </h2>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative">
          {/* Decorative quote */}
          <Quote className="absolute -top-6 left-0 md:left-6 h-16 w-16 text-moss/10 fill-moss/10 rotate-180" />

          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-body text-lg md:text-xl text-graphite leading-relaxed italic mb-8">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div>
                <p className="font-display text-lg font-bold text-charcoal">
                  {t.name}
                </p>
                <p className="text-sm text-stone font-label">{t.location}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {data.testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-moss' : 'w-2.5 bg-pebble hover:bg-stone'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
