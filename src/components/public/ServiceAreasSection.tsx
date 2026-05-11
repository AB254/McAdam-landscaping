'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin } from 'lucide-react'

const DEFAULT_AREAS = [
  'Forest Park',
  'Oak Park',
  'River Forest',
  'Riverside',
  'Brookfield',
  'La Grange',
  'Western Springs',
  'Hinsdale',
  'Elmhurst',
  'Berwyn',
  'Maywood',
  'Cicero',
]

const DEFAULT_DATA = {
  label: 'SERVICE AREAS',
  heading: "Proudly Serving Chicago's Western Suburbs",
  subtitle:
    'We bring professional landscape services to communities throughout the western suburbs of Chicago.',
  areas: DEFAULT_AREAS,
}

export default function ServiceAreasSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  useEffect(() => {
    fetch('/api/sections/service-areas')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          const section = d.section || {}
          const areas = d.areas
            ? d.areas.map((a: any) => (typeof a === 'string' ? a : a.name))
            : DEFAULT_AREAS
          setData({
            ...DEFAULT_DATA,
            ...section,
            areas,
          })
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section className="py-20 md:py-28 bg-white">
      <div ref={ref} className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-moss mb-3">
            {data.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
            {data.heading}
          </h2>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-moss" />
          <p className="mt-4 text-lg text-stone max-w-2xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Area chips */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {data.areas.map((area, i) => (
            <motion.span
              key={`${area}-${i}`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-moss/20 bg-mint/50 px-4 py-2 text-sm font-label font-medium text-forest hover:bg-sage hover:text-white hover:border-sage transition-all cursor-default"
            >
              <MapPin className="h-3.5 w-3.5" />
              {area}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
