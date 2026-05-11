'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Calendar, Hammer, Star, MessageSquare } from 'lucide-react'

const ICONS: Record<string, React.ElementType> = {
  Calendar,
  Hammer,
  Star,
  MessageSquare,
}

interface StatItem {
  icon: string
  value: number
  suffix: string
  label: string
}

const DEFAULT_STATS: StatItem[] = [
  { icon: 'Calendar', value: 47, suffix: '', label: 'Years in Business' },
  { icon: 'Hammer', value: 1000, suffix: '+', label: 'Projects Completed' },
  { icon: 'Star', value: 5, suffix: '/5', label: 'Houzz Rating' },
  { icon: 'MessageSquare', value: 54, suffix: '', label: 'Google Reviews' },
]

const DEFAULT_DATA = {
  description:
    'Trusted by homeowners, businesses, and municipalities across the western suburbs.',
  stats: DEFAULT_STATS,
}

export default function SocialProofBar() {
  const [data, setData] = useState(DEFAULT_DATA)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  useEffect(() => {
    fetch('/api/sections/social-proof')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          const description = d.bar?.description || DEFAULT_DATA.description
          const stats = d.stats?.length
            ? d.stats.map((s: any) => {
                const raw = String(s.number || '0')
                const numMatch = raw.match(/[\d,]+/)
                const value = numMatch ? parseInt(numMatch[0].replace(/,/g, ''), 10) : 0
                const suffix = raw.replace(/[\d,]+/, '')
                return {
                  icon: s.icon || 'Calendar',
                  value,
                  suffix,
                  label: s.label,
                }
              })
            : DEFAULT_STATS
          setData({ description, stats })
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section ref={ref} className="relative bg-forest py-16 md:py-20 overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-white/60 font-label text-sm uppercase tracking-[0.15em] mb-12"
        >
          {data.description}
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-white/10">
          {data.stats.map((stat, i) => {
            const Icon = ICONS[stat.icon] || Calendar
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col items-center text-center px-4 md:px-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 mb-4">
                  <Icon className="h-5 w-5 text-sage" />
                </div>
                <div className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                  {inView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      separator=","
                      suffix={stat.suffix}
                    />
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                <div className="mt-2 h-px w-8 bg-sage/40 rounded-full" />
                <span className="mt-2 text-sm font-label text-white/50 tracking-wide">
                  {stat.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
