'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Users, Award } from 'lucide-react'

const DEFAULT_TRUST = [
  { icon: 'Shield', text: 'Licensed & Insured' },
  { icon: 'Users', text: 'Family-Owned' },
  { icon: 'Award', text: 'Est. 1979' },
]

const TRUST_ICONS: Record<string, React.ElementType> = { Shield, Users, Award }

const DEFAULT_DATA = {
  heading: "Let's Bring Your Vision to Life",
  subtext:
    'Schedule a free on-site consultation with our design team. No pressure, no obligation — just expert advice for your outdoor space.',
  ctaText: 'Schedule Your Free Consultation',
  ctaHref: '#contact',
  trust: DEFAULT_TRUST,
}

export default function CtaBanner() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  useEffect(() => {
    fetch('/api/sections/cta-banner')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-r from-forest via-pine to-moss"
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:24px_24px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4"
        >
          {data.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-white/80 text-lg max-w-xl mx-auto leading-relaxed mb-8"
        >
          {data.subtext}
        </motion.p>

        <motion.a
          href={data.ctaHref}
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="inline-block rounded-full bg-white px-9 py-4 text-base font-label font-bold text-forest hover:bg-cream hover:shadow-xl transition-all btn-shimmer"
        >
          <span className="btn-shimmer-overlay" />
          {data.ctaText}
        </motion.a>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {data.trust.map((item) => {
            const Icon = TRUST_ICONS[item.icon] || Shield
            return (
              <div
                key={item.text}
                className="flex items-center gap-2 text-white/70"
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-label font-medium">
                  {item.text}
                </span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
