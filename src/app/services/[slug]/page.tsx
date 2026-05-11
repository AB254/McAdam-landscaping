'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Home,
  Building2,
  Landmark,
  TreePine,
  Snowflake,
  Layers,
  ArrowLeft,
  ArrowRight,
  Phone,
  CheckCircle,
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

const FALLBACK_SERVICES: Service[] = [
  {
    id: '1', title: 'Residential Design', slug: 'residential-design',
    shortDesc: 'Custom landscape designs that transform your outdoor living space into a personal sanctuary.',
    fullDesc: 'At McAdam Landscape Professionals, our residential design services blend artistry with horticultural expertise to create outdoor spaces that reflect your lifestyle. Whether you envision a serene garden retreat, a vibrant entertaining area, or a complete property transformation, our designers work closely with you from concept to completion.\n\nWe begin every project with a thorough site analysis, considering soil conditions, sun exposure, drainage patterns, and your home\'s architecture. Our designs incorporate native and adaptive plantings that thrive in the Chicago climate while reducing maintenance and water needs.\n\nFrom intimate courtyard gardens to expansive estate landscapes, we create cohesive outdoor environments that extend your living space and add lasting value to your property.',
    iconName: 'Home', imageUrl: '/images/services/residential-design.jpg',
    bgImageUrl: '/images/services/residential-design.jpg',
    features: ['Custom 3D Design Renderings', 'Native Plant Selection', 'Irrigation System Design', 'Outdoor Lighting Plans', 'Seasonal Color Programs', 'Property Value Enhancement'],
    sortOrder: 0,
  },
  {
    id: '2', title: 'Commercial Services', slug: 'commercial-services',
    shortDesc: 'Professional grounds management that enhances curb appeal and property value for businesses.',
    fullDesc: 'First impressions matter. McAdam Landscape Professionals provides comprehensive commercial landscape services that keep your business property looking its absolute best year-round.\n\nOur commercial division manages properties of all sizes — from office parks and retail centers to healthcare facilities and multi-family housing. We understand the unique requirements of commercial properties: strict timelines, budget management, and the need for a consistent, professional appearance.\n\nOur proactive maintenance approach prevents costly problems before they start, while our enhancement programs keep your property evolving and improving season after season.',
    iconName: 'Building2', imageUrl: '/images/services/commercial-services.jpg',
    bgImageUrl: '/images/services/commercial-services.jpg',
    features: ['Year-Round Grounds Maintenance', 'Seasonal Color Rotations', 'Irrigation Management', 'Snow & Ice Response Plans', 'Budget Forecasting', 'ADA Compliance'],
    sortOrder: 1,
  },
  {
    id: '3', title: 'Municipal Services', slug: 'municipal-services',
    shortDesc: 'Beautifying public spaces, parks, and municipal properties with sustainable landscaping.',
    fullDesc: 'McAdam Landscape Professionals partners with municipalities across the western suburbs to create and maintain vibrant public spaces that serve and inspire communities.\n\nOur municipal services team understands the unique challenges of public landscape management — from meeting accessibility requirements to managing large-scale seasonal plantings within budget constraints. We work collaboratively with parks departments, village boards, and community organizations.\n\nWe specialize in sustainable practices that reduce long-term costs while enhancing the beauty and functionality of parks, streetscapes, public buildings, and community gathering spaces.',
    iconName: 'Landmark', imageUrl: '/images/services/municipal-services.jpg',
    bgImageUrl: '/images/services/municipal-services.jpg',
    features: ['Park & Streetscape Design', 'Public Garden Maintenance', 'Sustainable Planting Programs', 'Stormwater Management', 'Community Space Enhancement', 'Seasonal Display Programs'],
    sortOrder: 2,
  },
  {
    id: '4', title: 'Landscape Maintenance', slug: 'landscape-maintenance',
    shortDesc: 'Year-round care programs to keep your property looking its best through every season.',
    fullDesc: 'A beautiful landscape requires consistent, knowledgeable care. McAdam Landscape Professionals offers comprehensive maintenance programs tailored to your property\'s specific needs and your expectations.\n\nOur trained crews follow detailed maintenance protocols for each property, ensuring nothing is overlooked. From spring cleanups to fall preparations, every visit is purposeful and thorough.\n\nWe go beyond basic mowing and trimming — our maintenance programs include plant health monitoring, soil testing, pest management, and proactive recommendations to keep your landscape thriving and evolving year after year.',
    iconName: 'TreePine', imageUrl: '/images/services/landscape-maintenance.jpg',
    bgImageUrl: '/images/services/landscape-maintenance.jpg',
    features: ['Weekly Lawn Care', 'Pruning & Trimming', 'Fertilization Programs', 'Weed & Pest Control', 'Spring & Fall Cleanups', 'Mulch & Bed Maintenance'],
    sortOrder: 3,
  },
  {
    id: '5', title: 'Snow & Ice Management', slug: 'snow-ice-management',
    shortDesc: 'Reliable snow removal and ice management to keep your property safe all winter long.',
    fullDesc: 'When winter arrives in Chicago, you need a snow management partner you can count on. McAdam Landscape Professionals provides comprehensive snow and ice management services that keep your property safe and accessible throughout the harshest winter conditions.\n\nOur snow management team monitors weather conditions around the clock during the winter season. We deploy the right equipment and materials at the right time, minimizing disruption to your business or daily life.\n\nWith detailed service records, real-time GPS tracking, and proactive communication, we deliver the reliability and accountability you deserve.',
    iconName: 'Snowflake', imageUrl: '/images/services/snow-management.jpg',
    bgImageUrl: '/images/services/snow-management.jpg',
    features: ['24/7 Weather Monitoring', 'Commercial Plowing & Salting', 'Sidewalk & Entrance Clearing', 'Anti-Icing Applications', 'Loader & Hauling Services', 'Detailed Service Reports'],
    sortOrder: 4,
  },
  {
    id: '6', title: 'Hardscape Installation', slug: 'hardscape-installation',
    shortDesc: 'Patios, retaining walls, walkways, and outdoor kitchens built with precision craftsmanship.',
    fullDesc: 'Transform your outdoor space with expertly crafted hardscape features that blend beauty with functionality. McAdam Landscape Professionals specializes in designing and building custom hardscape elements that complement your landscape and extend your living space.\n\nFrom natural stone patios and elegant walkways to structural retaining walls and complete outdoor kitchens, our hardscape team brings decades of experience to every project. We use premium materials and proven construction methods to ensure lasting durability.\n\nEvery hardscape project begins with careful planning — considering drainage, frost lines, load requirements, and aesthetic integration with your existing landscape.',
    iconName: 'Layers', imageUrl: '/images/services/hardscape.jpg',
    bgImageUrl: '/images/services/hardscape.jpg',
    features: ['Custom Patio Design', 'Retaining Walls', 'Walkways & Steps', 'Outdoor Kitchens & Fire Pits', 'Driveway Installation', 'Natural Stone & Pavers'],
    sortOrder: 5,
  },
]

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>()
  const [service, setService] = useState<Service | null>(null)
  const [allServices, setAllServices] = useState<Service[]>(FALLBACK_SERVICES)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const { ref: contentRef, inView: contentInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: relatedRef, inView: relatedInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    if (!params.slug) return

    const fallback = FALLBACK_SERVICES.find((s) => s.slug === params.slug)

    Promise.all([
      fetch(`/api/sections/services/${params.slug}`).then((r) => (r.ok ? r.json() : null)),
      fetch('/api/sections/services').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([svc, all]) => {
        if (svc) {
          setService(svc)
        } else if (fallback) {
          setService(fallback)
        } else {
          setNotFound(true)
        }
        if (Array.isArray(all) && all.length > 0) setAllServices(all)
      })
      .catch(() => {
        if (fallback) {
          setService(fallback)
        } else {
          setNotFound(true)
        }
      })
      .finally(() => setLoading(false))
  }, [params.slug])

  if (loading) {
    return (
      <main>
        <Navbar />
        <div className="pt-32 pb-20 bg-cream min-h-screen">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-8" />
            <div className="h-96 bg-gray-200 rounded-2xl animate-pulse mb-8" />
            <div className="space-y-4">
              <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
              <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (notFound || !service) {
    return (
      <main>
        <Navbar />
        <div className="pt-32 pb-20 bg-cream min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold text-charcoal mb-4">Service Not Found</h1>
            <p className="text-stone mb-8">The service you&apos;re looking for doesn&apos;t exist.</p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-white font-label font-semibold hover:bg-pine transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              View All Services
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const Icon = SERVICE_ICONS[service.iconName || ''] || Home
  const otherServices = allServices.filter((s) => s.slug !== service.slug).slice(0, 3)
  const features: string[] = Array.isArray(service.features) ? service.features : []

  return (
    <main>
      <Navbar />

      {/* Hero with image */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[50vh] min-h-[400px] max-h-[550px]">
          {service.imageUrl || service.bgImageUrl ? (
            <Image
              src={service.bgImageUrl || service.imageUrl!}
              alt={service.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-forest to-pine" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

          <div className="relative h-full flex items-end">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-label font-medium text-white/80 hover:text-white transition-colors mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                All Services
              </Link>
              <div className="flex items-center gap-4 mb-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  {service.title}
                </h1>
              </div>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl">
                {service.shortDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-cream">
        <div ref={contentRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              {service.fullDesc ? (
                <div className="prose prose-lg max-w-none">
                  {service.fullDesc.split('\n').map((paragraph, i) => (
                    <p key={i} className="text-graphite leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-graphite text-lg leading-relaxed">
                  {service.shortDesc}
                </p>
              )}

              {features.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-10"
                >
                  <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
                    What&apos;s Included
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white">
                        <CheckCircle className="h-5 w-5 text-moss mt-0.5 shrink-0" />
                        <span className="text-graphite text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Inline image */}
              {service.imageUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-10 rounded-2xl overflow-hidden"
                >
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    width={900}
                    height={500}
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sticky top-28 space-y-6">
                {/* CTA Card */}
                <div className="rounded-2xl bg-forest p-8 text-center">
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    Ready to Get Started?
                  </h3>
                  <p className="text-sm text-white/70 mb-6">
                    Schedule a free consultation and let us create a custom plan for your property.
                  </p>
                  <a
                    href="/contact"
                    className="block w-full rounded-full bg-sage px-6 py-3 text-sm font-label font-semibold text-white hover:bg-moss transition-colors btn-shimmer mb-3"
                  >
                    <span className="btn-shimmer-overlay" />
                    Request Free Consultation
                  </a>
                  <a
                    href="tel:7087712299"
                    className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-white/10 px-6 py-3 text-sm font-label font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    (708) 771-2299
                  </a>
                </div>

                {/* Quick Stats */}
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <h4 className="font-label text-xs font-bold tracking-[0.15em] uppercase text-moss mb-4">
                    Why McAdam
                  </h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Years of Experience', value: '47+' },
                      { label: 'Projects Completed', value: '5,000+' },
                      { label: 'Satisfaction Rate', value: '99%' },
                    ].map((stat) => (
                      <div key={stat.label} className="flex items-center justify-between">
                        <span className="text-sm text-stone">{stat.label}</span>
                        <span className="font-display text-lg font-bold text-charcoal">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {otherServices.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <div ref={relatedRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={relatedInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
                Explore More Services
              </h2>
              <div className="mt-3 mx-auto h-1 w-16 rounded-full bg-moss" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherServices.map((svc, i) => {
                const SvcIcon = SERVICE_ICONS[svc.iconName || ''] || Home
                return (
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Link
                      href={`/services/${svc.slug}`}
                      className="group block rounded-2xl overflow-hidden bg-cream shadow-sm hover:shadow-lg transition-all duration-500"
                    >
                      {svc.imageUrl ? (
                        <div className="relative h-44 overflow-hidden">
                          <Image
                            src={svc.imageUrl}
                            alt={svc.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                      ) : (
                        <div className="h-3 bg-gradient-to-r from-forest to-moss" />
                      )}
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <SvcIcon className="h-5 w-5 text-moss" />
                          <h3 className="font-display text-lg font-bold text-charcoal group-hover:text-forest transition-colors">
                            {svc.title}
                          </h3>
                        </div>
                        <p className="text-stone text-sm line-clamp-2">{svc.shortDesc}</p>
                        <div className="mt-3 flex items-center gap-1 text-moss font-label text-sm font-medium group-hover:gap-2 transition-all">
                          Learn more <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
