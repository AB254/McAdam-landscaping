'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  category: string
  location: string
  gradient: string
  imageUrl: string | null
}

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Patio Retreat',
    category: 'Residential',
    location: 'Oak Park, IL',
    gradient: 'from-forest to-moss',
    imageUrl: '/images/portfolio/patio-retreat.jpg',
  },
  {
    id: '2',
    title: 'Corporate Campus Grounds',
    category: 'Commercial',
    location: 'Elmhurst, IL',
    gradient: 'from-pine to-sage',
    imageUrl: '/images/portfolio/corporate-grounds.jpg',
  },
  {
    id: '3',
    title: 'Natural Stone Walkway',
    category: 'Hardscape',
    location: 'Hinsdale, IL',
    gradient: 'from-walnut to-bark',
    imageUrl: '/images/portfolio/stone-walkway.jpg',
  },
  {
    id: '4',
    title: 'Backyard Transformation',
    category: 'Residential',
    location: 'River Forest, IL',
    gradient: 'from-moss to-sage',
    imageUrl: '/images/portfolio/backyard.jpg',
  },
  {
    id: '5',
    title: 'Retail Center Renovation',
    category: 'Commercial',
    location: 'La Grange, IL',
    gradient: 'from-graphite to-stone',
    imageUrl: '/images/portfolio/retail-center.jpg',
  },
  {
    id: '6',
    title: 'Flagstone Patio & Fire Pit',
    category: 'Hardscape',
    location: 'Western Springs, IL',
    gradient: 'from-bark to-clay',
    imageUrl: '/images/portfolio/firepit.jpg',
  },
]

const FILTERS = ['All', 'Residential', 'Commercial', 'Hardscape']

const DEFAULT_DATA = {
  label: 'PORTFOLIO',
  heading: 'Our Work Speaks for Itself',
  subtitle: 'Browse a selection of our recent landscape projects across the western suburbs.',
  projects: DEFAULT_PROJECTS,
  ctaText: 'View Full Portfolio',
  ctaHref: '/portfolio',
}

export default function PortfolioSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    fetch('/api/sections/portfolio')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  const filtered =
    activeFilter === 'All'
      ? data.projects
      : data.projects.filter((p) => p.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-charcoal">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-3">
            {data.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {data.heading}
          </h2>
          <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-sage" />
          <p className="mt-4 text-lg text-clay max-w-2xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-label font-medium transition-all cursor-pointer ${
                activeFilter === f
                  ? 'bg-sage text-white'
                  : 'bg-graphite text-pebble hover:bg-stone/30'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                  />
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-500" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-label font-medium text-white">
                    {project.category}
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-lg font-bold text-white mb-1">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1 text-white/70 text-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Link
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-full border border-sage/40 px-7 py-3 text-sm font-label font-semibold text-sage hover:bg-sage hover:text-white transition-all"
          >
            {data.ctaText}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
