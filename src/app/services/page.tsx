'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Home,
  Building2,
  Landmark,
  TreePine,
  Snowflake,
  Layers,
  ArrowRight,
  Phone,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Home,
  Building2,
  Landmark,
  TreePine,
  Snowflake,
  Layers,
}

const GRADIENTS: string[] = [
  'from-forest to-pine',
  'from-pine to-moss',
  'from-moss to-sage',
  'from-walnut to-bark',
  'from-stone to-graphite',
  'from-bark to-clay',
]

interface Service {
  id: string
  title: string
  slug: string
  shortDesc: string
  fullDesc: string | null
  iconName: string | null
  imageUrl: string | null
  bgImageUrl: string | null
  features: string[] | null
  sortOrder: number
}

const DEFAULT_SERVICES: Service[] = [
  {
    id: '1', title: 'Residential Design', slug: 'residential-design',
    shortDesc: 'Custom landscape designs that transform your outdoor living space into a personal sanctuary.',
    fullDesc: null, iconName: 'Home', imageUrl: '/images/services/residential-design.jpg',
    bgImageUrl: null, features: null, sortOrder: 0,
  },
  {
    id: '2', title: 'Commercial Services', slug: 'commercial-services',
    shortDesc: 'Professional grounds management that enhances curb appeal and property value for businesses.',
    fullDesc: null, iconName: 'Building2', imageUrl: '/images/services/commercial-services.jpg',
    bgImageUrl: null, features: null, sortOrder: 1,
  },
  {
    id: '3', title: 'Municipal Services', slug: 'municipal-services',
    shortDesc: 'Beautifying public spaces, parks, and municipal properties with sustainable landscaping.',
    fullDesc: null, iconName: 'Landmark', imageUrl: '/images/services/municipal-services.jpg',
    bgImageUrl: null, features: null, sortOrder: 2,
  },
  {
    id: '4', title: 'Landscape Maintenance', slug: 'landscape-maintenance',
    shortDesc: 'Year-round care programs to keep your property looking its best through every season.',
    fullDesc: null, iconName: 'TreePine', imageUrl: '/images/services/landscape-maintenance.jpg',
    bgImageUrl: null, features: null, sortOrder: 3,
  },
  {
    id: '5', title: 'Snow & Ice Management', slug: 'snow-ice-management',
    shortDesc: 'Reliable snow removal and ice management to keep your property safe all winter long.',
    fullDesc: null, iconName: 'Snowflake', imageUrl: '/images/services/snow-management.jpg',
    bgImageUrl: null, features: null, sortOrder: 4,
  },
  {
    id: '6', title: 'Hardscape Installation', slug: 'hardscape-installation',
    shortDesc: 'Patios, retaining walls, walkways, and outdoor kitchens built with precision craftsmanship.',
    fullDesc: null, iconName: 'Layers', imageUrl: '/images/services/hardscape.jpg',
    bgImageUrl: null, features: null, sortOrder: 5,
  },
]

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES)
  const [loading, setLoading] = useState(true)
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: gridRef, inView: gridInView } = useInView({ triggerOnce: true, threshold: 0.05 })

  useEffect(() => {
    fetch('/api/sections/services')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const merged = data.map((svc: Service) => {
            const fallback = DEFAULT_SERVICES.find(ds => ds.slug === svc.slug)
            return {
              ...svc,
              imageUrl: svc.imageUrl || fallback?.imageUrl || null,
              iconName: svc.iconName || fallback?.iconName || 'Home',
            }
          })
          setServices(merged)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[50vh] min-h-[400px] max-h-[550px]">
          <Image
            src="/images/services/services-banner.jpg"
            alt="Landscaping services"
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
                transition={{ duration: 0.5 }}
                className="inline-block text-xs font-label font-bold tracking-[0.2em] uppercase text-sage mb-4"
              >
                WHAT WE DO
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Our Services
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-5 text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed"
              >
                From initial design to ongoing maintenance, we handle every aspect of your outdoor space with care and expertise.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-cream">
        <div ref={gridRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-white rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => {
                const Icon = SERVICE_ICONS[service.iconName || ''] || Home
                const gradient = GRADIENTS[i % GRADIENTS.length]
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={gridInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500"
                    >
                      {/* Image */}
                      <div className="relative h-56 overflow-hidden">
                        {service.imageUrl ? (
                          <Image
                            src={service.imageUrl}
                            alt={service.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="font-display text-xl font-bold text-charcoal group-hover:text-forest transition-colors mb-2">
                          {service.title}
                        </h3>
                        <p className="text-stone text-sm leading-relaxed line-clamp-3">
                          {service.shortDesc}
                        </p>
                        <div className="mt-4 flex items-center gap-1 text-moss font-label text-sm font-medium group-hover:gap-2 transition-all">
                          View Details <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-forest">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Not Sure What You Need?
          </h2>
          <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
            Our team will visit your property and create a custom plan tailored to your goals and budget.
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
