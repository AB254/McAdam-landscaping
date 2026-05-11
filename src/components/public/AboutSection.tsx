'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const DEFAULT_BULLETS = [
  'Family-Owned Since 1979',
  'Full Design-Build-Maintain',
  'Active Industry Board Members',
]

const DEFAULT_DATA = {
  label: 'OUR STORY',
  heading: 'A Family Legacy, Rooted in Excellence',
  body: 'Founded in 1979 by brothers Scott and Rob McAdam in Forest Park, Illinois, McAdam Landscape Professionals has grown from a small family operation into one of the western suburbs’ most trusted landscape companies. For over four decades, we’ve been dedicated to creating outdoor spaces that bring lasting value and beauty to our community.',
  bodySecondary:
    'Our commitment to quality craftsmanship, sustainable practices, and genuine customer relationships has made us a cornerstone of the communities we serve.',
  bullets: DEFAULT_BULLETS as (string | { icon: string; text: string })[],
  ctaText: 'Learn Our Full Story',
  ctaHref: '/about',
}

export default function AboutSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  useEffect(() => {
    fetch('/api/sections/about')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setData({
            ...DEFAULT_DATA,
            ...d,
            body: d.bodyText || d.body || DEFAULT_DATA.body,
            bullets: d.bullets || DEFAULT_DATA.bullets,
            ctaText: d.buttonText || d.ctaText || DEFAULT_DATA.ctaText,
            ctaHref: d.buttonLink || d.ctaHref || DEFAULT_DATA.ctaHref,
          })
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div
        ref={ref}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        {/* Image placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
            <Image
              src="/images/about/team.jpg"
              alt="McAdam Landscape team at work"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Decorative accent */}
          <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-xl bg-sage/20 -z-10" />
          <div className="absolute -top-4 -left-4 h-16 w-16 rounded-lg bg-gold/15 -z-10" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
            {data.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-6">
            {data.heading}
          </h2>
          <div className="h-1 w-16 rounded-full bg-moss mb-6" />

          <p className="text-stone leading-relaxed mb-4">{data.body}</p>
          <p className="text-stone leading-relaxed mb-8">{data.bodySecondary}</p>

          {/* Bullets */}
          <ul className="space-y-3 mb-8">
            {data.bullets.map((item, i) => {
              const text = typeof item === 'string' ? item : (item as any).text
              return (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-sage flex-shrink-0" />
                  <span className="font-label font-medium text-charcoal">
                    {text}
                  </span>
                </motion.li>
              )
            })}
          </ul>

          <Link
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-label font-semibold text-white hover:bg-pine transition-colors btn-shimmer"
          >
            <span className="btn-shimmer-overlay" />
            {data.ctaText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
