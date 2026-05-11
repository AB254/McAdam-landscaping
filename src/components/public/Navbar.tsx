'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Phone, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const DEFAULT_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Garden Center', href: '/garden-center' },
  { label: 'Contact', href: '/contact' },
]

const DEFAULT_DATA = {
  phone: '(708) 771-2299',
  ctaText: 'Free Consultation',
  ctaHref: '/contact',
  links: DEFAULT_NAV_LINKS,
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [data, setData] = useState(DEFAULT_DATA)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    fetch('/api/sections/navbar')
      .then((r) => r.ok ? r.json() : null)
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const showSolid = !isHome || scrolled

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showSolid
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Leaf
                className={`h-7 w-7 transition-colors ${
                  showSolid ? 'text-forest' : 'text-sage'
                } group-hover:text-moss`}
              />
              <span
                className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                  showSolid ? 'text-forest' : 'text-white'
                }`}
              >
                McAdam
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-8">
              {data.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-label font-medium tracking-wide transition-colors hover:text-sage ${
                    showSolid ? 'text-graphite' : 'text-white/90'
                  } ${pathname === link.href ? 'text-sage' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${data.phone.replace(/[^0-9]/g, '')}`}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-label font-medium transition-all ${
                  showSolid
                    ? 'bg-mint text-forest hover:bg-sage/20'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <Phone className="h-4 w-4" />
                {data.phone}
              </a>
              <Link
                href={data.ctaHref}
                className="rounded-full bg-sage px-5 py-2.5 text-sm font-label font-semibold text-white transition-all hover:bg-moss hover:shadow-lg btn-shimmer"
              >
                <span className="btn-shimmer-overlay" />
                {data.ctaText}
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                showSolid ? 'text-forest' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-forest/98 backdrop-blur-sm flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {data.links.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl font-display font-semibold text-white hover:text-sage transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: data.links.length * 0.08, duration: 0.3 }}
                className="mt-6 flex flex-col items-center gap-4"
              >
                <a
                  href={`tel:${data.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-2 text-sage font-label text-lg"
                >
                  <Phone className="h-5 w-5" />
                  {data.phone}
                </a>
                <Link
                  href={data.ctaHref}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-sage px-8 py-3 text-lg font-label font-semibold text-white hover:bg-moss transition-colors"
                >
                  {data.ctaText}
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
