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
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Home,
  Building2,
  Landmark,
  TreePine,
  Snowflake,
  Layers,
}

interface ServiceFromAPI {
  id: string
  title: string
  slug: string
  shortDesc: string
  iconName: string | null
  imageUrl: string | null
}

interface ServiceCard {
  icon: string
  title: string
  description: string
  gradient: string
  slug: string
  imageUrl: string | null
}

const DEFAULT_SERVICES: ServiceCard[] = [
  {
    icon: 'Home',
    title: 'Residential Design',
    description:
      'Custom landscape designs that transform your outdoor living space into a personal sanctuary.',
    gradient: 'from-forest to-pine',
    slug: 'residential-design',
    imageUrl: '/images/services/residential-design.jpg',
  },
  {
    icon: 'Building2',
    title: 'Commercial Services',
    description:
      'Professional grounds management that enhances curb appeal and property value for businesses.',
    gradient: 'from-pine to-moss',
    slug: 'commercial-services',
    imageUrl: '/images/services/commercial-services.jpg',
  },
  {
    icon: 'Landmark',
    title: 'Municipal Services',
    description:
      'Beautifying public spaces, parks, and municipal properties with sustainable landscaping.',
    gradient: 'from-moss to-sage',
    slug: 'municipal-services',
    imageUrl: '/images/services/municipal-services.jpg',
  },
  {
    icon: 'TreePine',
    title: 'Landscape Maintenance',
    description:
      'Year-round care programs to keep your property looking its best through every season.',
    gradient: 'from-walnut to-bark',
    slug: 'landscape-maintenance',
    imageUrl: '/images/services/landscape-maintenance.jpg',
  },
  {
    icon: 'Snowflake',
    title: 'Snow & Ice Management',
    description:
      'Reliable snow removal and ice management to keep your property safe all winter long.',
    gradient: 'from-stone to-graphite',
    slug: 'snow-ice-management',
    imageUrl: '/images/services/snow-management.jpg',
  },
  {
    icon: 'Layers',
    title: 'Hardscape Installation',
    description:
      'Patios, retaining walls, walkways, and outdoor kitchens built with precision craftsmanship.',
    gradient: 'from-bark to-clay',
    slug: 'hardscape-installation',
    imageUrl: '/images/services/hardscape.jpg',
  },
]

const GRADIENTS = [
  'from-forest to-pine',
  'from-pine to-moss',
  'from-moss to-sage',
  'from-walnut to-bark',
  'from-stone to-graphite',
  'from-bark to-clay',
]

const DEFAULT_DATA = {
  label: 'WHAT WE DO',
  heading: 'Comprehensive Landscape Solutions',
  subtitle:
    'From initial design to ongoing maintenance, we handle every aspect of your outdoor space.',
  services: DEFAULT_SERVICES,
  ctaText: "Not sure what you need? Let's talk.",
  ctaHref: '#contact',
}

export default function ServicesSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    fetch('/api/sections/services')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d)) {
          const mapped: ServiceCard[] = d.map((svc: ServiceFromAPI, i: number) => {
            const fallback = DEFAULT_SERVICES.find(ds => ds.slug === svc.slug)
            return {
              icon: svc.iconName || 'Home',
              title: svc.title,
              description: svc.shortDesc,
              gradient: GRADIENTS[i % GRADIENTS.length],
              slug: svc.slug,
              imageUrl: svc.imageUrl || fallback?.imageUrl || null,
            }
          })
          setData((prev) => ({ ...prev, services: mapped }))
        } else if (d) {
          setData({ ...DEFAULT_DATA, ...d })
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section id="services" className="py-20 md:py-28 bg-cream">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.services.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon] || Home
            return (
              <Link key={service.title} href={`/services/${service.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer h-full"
                >
                  {/* Service image */}
                  {service.imageUrl ? (
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                  ) : (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                  )}

                  <div className="relative p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-mint group-hover:bg-white/20 transition-colors duration-500">
                      <Icon className="h-7 w-7 text-moss group-hover:text-white transition-colors duration-500" />
                    </div>
                    <h3 className={`font-display text-xl font-bold transition-colors duration-500 mb-3 ${service.imageUrl ? 'text-charcoal group-hover:text-forest' : 'text-charcoal group-hover:text-white'}`}>
                      {service.title}
                    </h3>
                    <p className={`text-sm leading-relaxed transition-colors duration-500 ${service.imageUrl ? 'text-stone' : 'text-stone group-hover:text-white/85'}`}>
                      {service.description}
                    </p>
                    <div className={`mt-5 flex items-center gap-1 font-label text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 ${service.imageUrl ? 'text-moss' : 'text-moss group-hover:text-white'}`}>
                      Learn more <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-14 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-base font-label font-semibold text-white hover:bg-pine transition-colors btn-shimmer"
          >
            <span className="btn-shimmer-overlay" />
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
