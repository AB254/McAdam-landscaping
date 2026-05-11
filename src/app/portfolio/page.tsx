'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, ArrowRight, X, ChevronLeft, ChevronRight, Award, Images } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

interface Project {
  id: string
  title: string
  slug: string
  category: string
  location: string | null
  description: string | null
  images: string[] | null
  year: string | null
  isFeatured: boolean
}

const FILTERS = ['All', 'Residential', 'Commercial', 'Seasonal Color']

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: gridRef, inView: gridInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [lightbox, setLightbox] = useState<{ project: Project; imageIdx: number } | null>(null)

  useEffect(() => {
    fetch('/api/portfolio')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  const getThumb = (p: Project) => {
    const imgs = p.images as string[] | null
    return imgs?.[0] || '/images/portfolio/portfolio-banner.jpg'
  }

  const openLightbox = (project: Project, idx = 0) => {
    setLightbox({ project, imageIdx: idx })
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightbox(null)
    document.body.style.overflow = ''
  }

  const navigateLightbox = (dir: number) => {
    if (!lightbox) return
    const imgs = (lightbox.project.images as string[]) || []
    const next = (lightbox.imageIdx + dir + imgs.length) % imgs.length
    setLightbox({ ...lightbox, imageIdx: next })
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') navigateLightbox(-1)
      if (e.key === 'ArrowRight') navigateLightbox(1)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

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
                Browse our landscape projects across Chicago&apos;s western suburbs — from award-winning residential gardens to LEED-certified commercial installations.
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

          {/* Loading skeleton */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-sm">
                  <div className="aspect-[4/3] bg-gray-200 animate-pulse" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4" />
                    <div className="h-4 bg-gray-100 rounded animate-pulse w-1/2" />
                    <div className="h-4 bg-gray-100 rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Grid */}
          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => {
                  const imgCount = (project.images as string[])?.length || 0
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                      className="group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500"
                      onClick={() => openLightbox(project)}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={getThumb(project)}
                          alt={project.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-label font-medium text-forest">
                            {project.category}
                          </span>
                          {project.isFeatured && (
                            <span className="rounded-full bg-sage/90 backdrop-blur-sm px-2.5 py-1 text-xs font-label font-medium text-white flex items-center gap-1">
                              <Award className="h-3 w-3" /> Featured
                            </span>
                          )}
                        </div>
                        {imgCount > 1 && (
                          <div className="absolute bottom-4 right-4 rounded-full bg-black/50 backdrop-blur-sm px-3 py-1 text-xs font-label text-white flex items-center gap-1">
                            <Images className="h-3.5 w-3.5" /> {imgCount}
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg font-bold text-charcoal mb-1 group-hover:text-forest transition-colors">
                          {project.title}
                        </h3>
                        {project.location && (
                          <div className="flex items-center gap-1 text-stone text-sm mb-2">
                            <MapPin className="h-3.5 w-3.5" />
                            {project.location}
                          </div>
                        )}
                        {project.description && (
                          <p className="text-stone text-sm line-clamp-2">{project.description}</p>
                        )}
                        <div className="mt-3 flex items-center gap-1 text-moss text-sm font-label font-medium opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                          View Gallery <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-stone text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Gallery */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <div className="absolute inset-0 flex flex-col" onClick={(e) => e.stopPropagation()}>
              {/* Top bar */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 shrink-0">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {lightbox.project.title}
                  </h3>
                  <div className="flex items-center gap-3 text-white/60 text-sm">
                    {lightbox.project.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {lightbox.project.location}
                      </span>
                    )}
                    <span>
                      {lightbox.imageIdx + 1} / {(lightbox.project.images as string[]).length}
                    </span>
                  </div>
                </div>
                <button
                  onClick={closeLightbox}
                  className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Image area */}
              <div className="flex-1 relative flex items-center justify-center px-4 sm:px-16 pb-4 min-h-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={lightbox.imageIdx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={(lightbox.project.images as string[])[lightbox.imageIdx]}
                      alt={`${lightbox.project.title} - Image ${lightbox.imageIdx + 1}`}
                      fill
                      sizes="100vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Nav arrows */}
                {(lightbox.project.images as string[]).length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigateLightbox(-1) }}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigateLightbox(1) }}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {(lightbox.project.images as string[]).length > 1 && (
                <div className="shrink-0 px-4 pb-4">
                  <div className="flex gap-2 justify-center overflow-x-auto py-2 scrollbar-thin">
                    {(lightbox.project.images as string[]).map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setLightbox({ ...lightbox, imageIdx: idx })}
                        className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                          idx === lightbox.imageIdx
                            ? 'ring-2 ring-sage ring-offset-2 ring-offset-black opacity-100'
                            : 'opacity-50 hover:opacity-80'
                        }`}
                      >
                        <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Description panel */}
              {lightbox.project.description && (
                <div className="shrink-0 px-4 sm:px-6 pb-4">
                  <p className="text-white/70 text-sm max-w-3xl mx-auto text-center line-clamp-3">
                    {lightbox.project.description}
                  </p>
                </div>
              )}
            </div>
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
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 text-base font-label font-semibold text-white hover:bg-moss transition-colors btn-shimmer"
            >
              <span className="btn-shimmer-overlay" />
              Request Free Consultation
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
