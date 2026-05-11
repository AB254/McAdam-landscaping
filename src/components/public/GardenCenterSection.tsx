'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Clock, ArrowRight } from 'lucide-react'
import Image from 'next/image'

const DEFAULT_DATA = {
  label: 'GARDEN CENTER',
  heading: 'Visit Our Garden Center',
  description:
    'Explore our curated selection of trees, shrubs, perennials, annuals, and garden supplies. Our knowledgeable staff can help you find exactly what your landscape needs.',
  hours: [
    { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
    { day: 'Saturday', time: '8:00 AM - 3:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  ctaText: 'Plan Your Visit',
  ctaHref: '#contact',
}

export default function GardenCenterSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  useEffect(() => {
    fetch('/api/sections/garden-center')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  return (
    <section
      id="garden-center"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/garden-center/garden.jpg"
          alt="Garden center"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-xl w-full rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 text-center"
        >
          <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-4">
            {data.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
            {data.heading}
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full bg-sage mb-6" />
          <p className="text-white/80 leading-relaxed mb-8">
            {data.description}
          </p>

          {/* Hours */}
          <div className="rounded-xl bg-white/10 border border-white/10 p-5 mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-sage" />
              <span className="font-label font-semibold text-white text-sm uppercase tracking-wider">
                Hours
              </span>
            </div>
            <div className="space-y-2">
              {data.hours.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between text-sm text-white/75"
                >
                  <span className="font-label">{h.day}</span>
                  <span className="font-label font-medium">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3 text-sm font-label font-semibold text-white hover:bg-moss transition-colors btn-shimmer"
          >
            <span className="btn-shimmer-overlay" />
            {data.ctaText}
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
