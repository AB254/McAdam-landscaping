'use client'

import { useState, useEffect } from 'react'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const DEFAULT_DATA = {
  tagline: 'Transforming outdoor spaces across Chicago\'s western suburbs since 1979.',
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Garden Center', href: '/garden-center' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Residential Design', href: '/services/residential-design' },
    { label: 'Commercial Services', href: '/services/commercial-services' },
    { label: 'Landscape Maintenance', href: '/services/landscape-maintenance' },
    { label: 'Hardscape Installation', href: '/services/hardscape-installation' },
    { label: 'Snow & Ice Management', href: '/services/snow-ice-management' },
  ],
  contact: {
    address: '517 Des Plaines Ave, Forest Park, IL 60130',
    phone: '(708) 771-2299',
    email: 'info@mcadamlandscape.com',
  },
  social: [
    { icon: 'Facebook', href: '#' },
    { icon: 'Instagram', href: '#' },
    { icon: 'Houzz', href: '#' },
  ],
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  )
}

function HouzzIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.5 0L2 5.5v13l5.25 3V11l5.25-2.5V21.5l5.25-3v-13z"/>
    </svg>
  )
}

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  Houzz: HouzzIcon,
}

export default function Footer() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    fetch('/api/sections/footer')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          const quickLinks = d.quickLinks
            ? d.quickLinks.map((l: any) => ({ label: l.label, href: l.href || l.url || '#' }))
            : DEFAULT_DATA.quickLinks
          setData({
            ...DEFAULT_DATA,
            ...d,
            quickLinks,
          })
        }
      })
      .catch(() => {})
  }, [])

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Logo + tagline + social */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/mcadam-logo.png"
                alt="McAdam Landscape Professionals"
                width={160}
                height={53}
                className="h-11 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {data.tagline}
            </p>
            <div className="flex gap-3">
              {data.social.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon] || FacebookIcon
                return (
                  <a
                    key={s.icon}
                    href={s.href}
                    aria-label={s.icon}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/70 hover:bg-sage hover:text-white transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-label font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {data.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-sage transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-label font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {data.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-sage transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Newsletter */}
          <div>
            <h4 className="font-label font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-white/60 text-sm mb-6">
              <p>{data.contact.address}</p>
              <a
                href={`tel:${data.contact.phone.replace(/[^0-9]/g, '')}`}
                className="block hover:text-sage transition-colors"
              >
                {data.contact.phone}
              </a>
              <a
                href={`mailto:${data.contact.email}`}
                className="block hover:text-sage transition-colors"
              >
                {data.contact.email}
              </a>
            </div>

            <h4 className="font-label font-semibold text-sm uppercase tracking-wider text-white mb-3">
              Newsletter
            </h4>
            {subscribed ? (
              <p className="text-sage text-sm">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 rounded-lg bg-white/10 border border-white/10 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-sage"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-sage px-4 py-2 text-sm font-label font-semibold text-white hover:bg-moss transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} McAdam Landscape Professionals. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="/privacy"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
