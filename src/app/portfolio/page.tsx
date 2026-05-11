'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

interface Project {
  id: string
  title: string
  category: string
  location: string
  description: string
  imageUrl: string
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Patio Retreat',
    category: 'Residential',
    location: 'Oak Park, IL',
    description: 'A complete backyard transformation featuring a natural stone patio, custom pergola, and native garden beds.',
    imageUrl: '/images/portfolio/patio-retreat.jpg',
  },
  {
    id: '2',
    title: 'Corporate Campus Grounds',
    category: 'Commercial',
    location: 'Elmhurst, IL',
    description: 'Full grounds management including seasonal color rotations, irrigation, and lawn care for a 15-acre office park.',
    imageUrl: '/images/portfolio/corporate-grounds.jpg',
  },
  {
    id: '3',
    title: 'Natural Stone Walkway',
    category: 'Hardscape',
    location: 'Hinsdale, IL',
    description: 'Custom flagstone walkway with integrated landscape lighting and border plantings.',
    imageUrl: '/images/portfolio/stone-walkway.jpg',
  },
  {
    id: '4',
    title: 'Backyard Transformation',
    category: 'Residential',
    location: 'River Forest, IL',
    description: 'From bare yard to lush garden sanctuary with a bluestone terrace, water feature, and privacy screening.',
    imageUrl: '/images/portfolio/backyard.jpg',
  },
  {
    id: '5',
    title: 'Retail Center Renovation',
    category: 'Commercial',
    location: 'La Grange, IL',
    description: 'Complete landscape renovation for a retail center including new plantings, hardscape, and irrigation.',
    imageUrl: '/images/portfolio/retail-center.jpg',
  },
  {
    id: '6',
    title: 'Flagstone Patio & Fire Pit',
    category: 'Hardscape',
    location: 'Western Springs, IL',
    description: 'A custom flagstone patio with built-in fire pit, seating walls, and outdoor lighting.',
    imageUrl: '/images/portfolio/firepit.jpg',
  },
  {
    id: '7',
    title: 'Estate Garden Design',
    category: 'Residential',
    location: 'Riverside, IL',
    description: 'Comprehensive estate landscape design with formal gardens, specimen plantings, and a meandering stone path.',
    imageUrl: '/images/services/residential-design.jpg',
  },
  {
    id: '8',
    title: 'Municipal Park Beautification',
    category: 'Municipal',
    location: 'Forest Park, IL',
    description: 'Streetscape and park improvements including new plantings, seasonal displays, and sustainable maintenance.',
    imageUrl: '/images/services/municipal-services.jpg',
  },
  {
    id: '9',
    title: 'Outdoor Kitchen & Living Space',
    category: 'Hardscape',
    location: 'Brookfield, IL',
    description: 'Full outdoor kitchen with granite countertops, built-in grill, and a matching paver patio.',
    imageUrl: '/images/services/hardscape.jpg',
  },
]

const FILTERS = ['All', 'Residential', 'Commercial', 'Hardscape', 'Municipal']

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: gridRef, inView: gridInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[45vh] min-h-[350px] max-h-[500px]">
          <Image
            src="/images/portfolio/portfolio-banner.jpg"
            alt="McAdam Landscape portfolio"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div ref={heroRef} className="relative h-full flex items-end">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-10">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-4"
              >
                OUR WORK
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Portfolio
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="mt-4 text-lg md:text-xl text-white/75 max-w-2xl"
              >
                Browse our recent landscape projects across Chicago&apos;s western suburbs.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-16 md:py-24 bg-cream">
        <div ref={gridRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={gridInView ? { opacity: 1, y: 0 } : {}}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`rounded-full px-6 py-2.5 text-sm font-label font-medium transition-all cursor-pointer ${
                  activeFilter === f
                    ? 'bg-forest text-white shadow-md'
                    : 'bg-white text-graphite hover:bg-forest/5 border border-pebble'
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-label font-medium text-forest">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-charcoal mb-1 group-hover:text-forest transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 text-stone text-sm mb-2">
                      <MapPin className="h-3.5 w-3.5" />
                      {project.location}
                    </div>
                    <p className="text-stone text-sm line-clamp-2">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-label font-medium text-forest mb-2">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-charcoal">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="shrink-0 p-2 rounded-lg hover:bg-gray-100 text-stone transition-colors cursor-pointer"
                  >
                    &times;
                  </button>
                </div>
                <div className="flex items-center gap-1 text-stone text-sm mb-3">
                  <MapPin className="h-4 w-4" />
                  {selectedProject.location}
                </div>
                <p className="text-graphite leading-relaxed">{selectedProject.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-forest">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Your Project Could Be Next
          </h2>
          <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
            Let us bring your outdoor vision to life. Schedule a free consultation with our team.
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
