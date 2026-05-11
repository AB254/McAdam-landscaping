'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  Send,
  Loader2,
} from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(7, 'Valid phone number is required'),
  service: z.string().min(1, 'Please select a service'),
  propertyType: z.string().min(1, 'Please select a property type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  preferredContact: z.string().min(1, 'Please select preferred contact method'),
})

type ContactFormData = z.infer<typeof contactSchema>

const SERVICE_OPTIONS = [
  'Residential Design',
  'Commercial Services',
  'Landscape Maintenance',
  'Hardscape Installation',
  'Snow & Ice Management',
  'Garden Center',
  'Other',
]

const PROPERTY_TYPES = ['Residential', 'Commercial', 'Municipal', 'Other']
const CONTACT_METHODS = ['Phone', 'Email', 'Either']

const DEFAULT_DATA = {
  label: 'CONTACT US',
  heading: 'Get In Touch',
  subtitle: "Ready to get started? Fill out the form below and we'll be in touch within 24 hours.",
  address: '517 Des Plaines Ave, Forest Park, IL 60130',
  phone: '(708) 771-2299',
  email: 'info@mcadamlandscape.com',
  hours: [
    { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
    { day: 'Saturday', time: '8:00 AM - 3:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
}

export default function ContactSection() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: '',
      propertyType: '',
      preferredContact: '',
    },
  })

  useEffect(() => {
    fetch('/api/sections/contact')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setData({ ...DEFAULT_DATA, ...d }) })
      .catch(() => {})
  }, [])

  const onSubmit = async (formData: ContactFormData) => {
    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('Failed to submit')
      setSubmitted(true)
      reset()
    } catch {
      setSubmitError('Something went wrong. Please call us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border ${
      hasError ? 'border-red-400' : 'border-pebble'
    } bg-white px-4 py-3 text-sm font-body text-charcoal placeholder:text-stone/50 focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all`

  return (
    <section id="contact" className="py-20 md:py-28 bg-cream">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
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

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-white p-12 shadow-sm text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <CheckCircle className="mx-auto h-16 w-16 text-sage mb-4" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-charcoal mb-2">
                  Thank You!
                </h3>
                <p className="text-stone">
                  We&apos;ve received your message and will get back to you
                  within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-moss font-label font-medium hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-2xl bg-white p-8 md:p-10 shadow-sm space-y-5"
              >
                {/* Row: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Name *
                    </label>
                    <input
                      {...register('name')}
                      placeholder="Your full name"
                      className={inputClass(!!errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="you@email.com"
                      className={inputClass(!!errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Row: Phone + Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Phone *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="(708) 555-1234"
                      className={inputClass(!!errors.phone)}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Service *
                    </label>
                    <select
                      {...register('service')}
                      className={inputClass(!!errors.service)}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>
                    )}
                  </div>
                </div>

                {/* Row: Property Type + Preferred Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Property Type *
                    </label>
                    <select
                      {...register('propertyType')}
                      className={inputClass(!!errors.propertyType)}
                    >
                      <option value="">Select type</option>
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.propertyType && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.propertyType.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                      Preferred Contact *
                    </label>
                    <select
                      {...register('preferredContact')}
                      className={inputClass(!!errors.preferredContact)}
                    >
                      <option value="">Select method</option>
                      {CONTACT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    {errors.preferredContact && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.preferredContact.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Tell us about your project..."
                    className={inputClass(!!errors.message)}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3.5 text-sm font-label font-semibold text-white hover:bg-pine disabled:opacity-60 transition-colors btn-shimmer"
                >
                  <span className="btn-shimmer-overlay" />
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Address */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint flex-shrink-0">
                  <MapPin className="h-5 w-5 text-moss" />
                </div>
                <div>
                  <h4 className="font-label font-semibold text-charcoal text-sm mb-1">
                    Address
                  </h4>
                  <p className="text-stone text-sm leading-relaxed">
                    {data.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint flex-shrink-0">
                  <Phone className="h-5 w-5 text-moss" />
                </div>
                <div>
                  <h4 className="font-label font-semibold text-charcoal text-sm mb-1">
                    Phone
                  </h4>
                  <a
                    href={`tel:${data.phone.replace(/[^0-9]/g, '')}`}
                    className="text-moss hover:text-forest font-medium text-sm transition-colors"
                  >
                    {data.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint flex-shrink-0">
                  <Mail className="h-5 w-5 text-moss" />
                </div>
                <div>
                  <h4 className="font-label font-semibold text-charcoal text-sm mb-1">
                    Email
                  </h4>
                  <a
                    href={`mailto:${data.email}`}
                    className="text-moss hover:text-forest font-medium text-sm transition-colors"
                  >
                    {data.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint flex-shrink-0">
                  <Clock className="h-5 w-5 text-moss" />
                </div>
                <div className="flex-1">
                  <h4 className="font-label font-semibold text-charcoal text-sm mb-2">
                    Business Hours
                  </h4>
                  <div className="space-y-1">
                    {data.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between text-sm text-stone"
                      >
                        <span>{h.day}</span>
                        <span className="font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
