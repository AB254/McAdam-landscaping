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
  Briefcase,
  MessageSquare,
} from 'lucide-react'
import Image from 'next/image'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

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
  address: '517 Des Plaines Ave, Forest Park, IL 60130',
  phone: '(708) 771-2299',
  email: 'info@mcadamlandscape.com',
  hours: [
    { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
    { day: 'Saturday', time: '8:00 AM - 3:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
}

const DEPARTMENTS = [
  'Maintenance',
  'Garden Center',
  'Construction',
  'Office',
  'Snow Removal — Shovel',
  'Snow Removal — Plow Driver',
  'Snow Removal — Laborer',
  'Snow Removal — Salt Driver',
]

export default function ContactPage() {
  const [data, setData] = useState(DEFAULT_DATA)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [activeTab, setActiveTab] = useState<'contact' | 'careers'>('contact')
  const [careerSubmitted, setCareerSubmitted] = useState(false)
  const [careerSubmitting, setCareerSubmitting] = useState(false)
  const [careerError, setCareerError] = useState('')
  const [careerForm, setCareerForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: '',
    departments: [] as string[], hasDriversLicense: false, hasCDL: false, liftCapacity: '',
    languages: '', previousExperience: '', otherSkills: '', availability: '',
  })
  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: formRef, inView: formInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: '', propertyType: '', preferredContact: '' },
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

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!careerForm.firstName || !careerForm.lastName || !careerForm.email || !careerForm.phone) {
      setCareerError('Please fill in all required fields.')
      return
    }
    if (careerForm.departments.length === 0) {
      setCareerError('Please select at least one department.')
      return
    }
    setCareerSubmitting(true)
    setCareerError('')
    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(careerForm),
      })
      if (!res.ok) throw new Error()
      setCareerSubmitted(true)
    } catch {
      setCareerError('Something went wrong. Please try again or call us directly.')
    } finally {
      setCareerSubmitting(false)
    }
  }

  const toggleDept = (dept: string) => {
    setCareerForm(prev => ({
      ...prev,
      departments: prev.departments.includes(dept)
        ? prev.departments.filter(d => d !== dept)
        : [...prev.departments, dept],
    }))
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border ${
      hasError ? 'border-red-400' : 'border-pebble'
    } bg-white px-4 py-3 text-sm font-body text-charcoal placeholder:text-stone/50 focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all`

  const careerInputClass = 'w-full rounded-lg border border-pebble bg-white px-4 py-3 text-sm font-body text-charcoal placeholder:text-stone/50 focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all'

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[45vh] min-h-[350px] max-h-[500px]">
          <Image
            src="/images/contact/contact-banner.jpg"
            alt="Contact McAdam Landscape"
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
                CONTACT US
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Get In Touch
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="mt-4 text-lg md:text-xl text-white/75 max-w-2xl"
              >
                Ready to get started? Fill out the form below and we&apos;ll be in touch within 24 hours.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="bg-cream pt-12 pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => setActiveTab('contact')}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-label font-semibold transition-all cursor-pointer ${
                activeTab === 'contact' ? 'bg-forest text-white shadow-lg' : 'bg-white text-graphite hover:bg-gray-50 border border-pebble'
              }`}
            >
              <MessageSquare className="h-4 w-4" /> Contact Us
            </button>
            <button
              onClick={() => setActiveTab('careers')}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-label font-semibold transition-all cursor-pointer ${
                activeTab === 'careers' ? 'bg-forest text-white shadow-lg' : 'bg-white text-graphite hover:bg-gray-50 border border-pebble'
              }`}
            >
              <Briefcase className="h-4 w-4" /> Careers &amp; Employment
            </button>
          </div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="py-16 md:py-24 bg-cream">
        <div ref={formRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              {activeTab === 'careers' ? (
                careerSubmitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-white p-12 shadow-sm text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                      <CheckCircle className="mx-auto h-16 w-16 text-sage mb-4" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-charcoal mb-2">Application Received!</h3>
                    <p className="text-stone">Thank you for your interest in joining the McAdam team. We&apos;ll review your application and contact you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleCareerSubmit} className="rounded-2xl bg-white p-8 md:p-10 shadow-sm space-y-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Briefcase className="h-6 w-6 text-forest" />
                      <h2 className="font-display text-xl font-bold text-charcoal">Employment Application</h2>
                    </div>
                    <p className="text-sm text-stone">Join one of Chicago&apos;s most trusted landscape companies. Fill out the form below to apply.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">First Name *</label>
                        <input value={careerForm.firstName} onChange={e => setCareerForm(p => ({ ...p, firstName: e.target.value }))} placeholder="First name" className={careerInputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Last Name *</label>
                        <input value={careerForm.lastName} onChange={e => setCareerForm(p => ({ ...p, lastName: e.target.value }))} placeholder="Last name" className={careerInputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Email *</label>
                        <input type="email" value={careerForm.email} onChange={e => setCareerForm(p => ({ ...p, email: e.target.value }))} placeholder="you@email.com" className={careerInputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Phone *</label>
                        <input type="tel" value={careerForm.phone} onChange={e => setCareerForm(p => ({ ...p, phone: e.target.value }))} placeholder="(708) 555-1234" className={careerInputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="col-span-2">
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Address</label>
                        <input value={careerForm.address} onChange={e => setCareerForm(p => ({ ...p, address: e.target.value }))} placeholder="Street address" className={careerInputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">City</label>
                        <input value={careerForm.city} onChange={e => setCareerForm(p => ({ ...p, city: e.target.value }))} placeholder="City" className={careerInputClass} />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">State</label>
                          <input value={careerForm.state} onChange={e => setCareerForm(p => ({ ...p, state: e.target.value }))} placeholder="IL" className={careerInputClass} />
                        </div>
                        <div>
                          <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Zip</label>
                          <input value={careerForm.zipCode} onChange={e => setCareerForm(p => ({ ...p, zipCode: e.target.value }))} placeholder="60130" className={careerInputClass} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-2 uppercase tracking-wider">Department(s) of Interest *</label>
                      <div className="flex flex-wrap gap-2">
                        {DEPARTMENTS.map(dept => (
                          <button key={dept} type="button" onClick={() => toggleDept(dept)} className={`rounded-full px-4 py-2 text-sm font-label font-medium transition-all cursor-pointer ${careerForm.departments.includes(dept) ? 'bg-forest text-white' : 'bg-gray-100 text-graphite hover:bg-gray-200 border border-pebble'}`}>
                            {dept}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Lift Capacity</label>
                        <select value={careerForm.liftCapacity} onChange={e => setCareerForm(p => ({ ...p, liftCapacity: e.target.value }))} className={careerInputClass}>
                          <option value="">Select</option>
                          <option value="10 lbs">Up to 10 lbs</option>
                          <option value="25 lbs">Up to 25 lbs</option>
                          <option value="50 lbs">Up to 50 lbs</option>
                          <option value="100 lbs">Up to 100 lbs</option>
                        </select>
                      </div>
                      <div className="flex items-end gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={careerForm.hasDriversLicense} onChange={e => setCareerForm(p => ({ ...p, hasDriversLicense: e.target.checked }))} className="h-4 w-4 rounded border-pebble text-forest focus:ring-sage" />
                          <span className="text-sm font-label text-graphite">Driver&apos;s License</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={careerForm.hasCDL} onChange={e => setCareerForm(p => ({ ...p, hasCDL: e.target.checked }))} className="h-4 w-4 rounded border-pebble text-forest focus:ring-sage" />
                          <span className="text-sm font-label text-graphite">CDL</span>
                        </label>
                      </div>
                      <div>
                        <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Languages</label>
                        <input value={careerForm.languages} onChange={e => setCareerForm(p => ({ ...p, languages: e.target.value }))} placeholder="English, Spanish..." className={careerInputClass} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Previous Experience</label>
                      <textarea rows={3} value={careerForm.previousExperience} onChange={e => setCareerForm(p => ({ ...p, previousExperience: e.target.value }))} placeholder="Previous employers, positions, and dates..." className={careerInputClass} />
                    </div>

                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Other Skills</label>
                      <textarea rows={2} value={careerForm.otherSkills} onChange={e => setCareerForm(p => ({ ...p, otherSkills: e.target.value }))} placeholder="Equipment operation, certifications, etc." className={careerInputClass} />
                    </div>

                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Availability</label>
                      <input value={careerForm.availability} onChange={e => setCareerForm(p => ({ ...p, availability: e.target.value }))} placeholder="e.g. Mon-Fri 7am-4pm, weekends available" className={careerInputClass} />
                    </div>

                    {careerError && <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">{careerError}</p>}

                    <button type="submit" disabled={careerSubmitting} className="w-full flex items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3.5 text-sm font-label font-semibold text-white hover:bg-pine disabled:opacity-60 transition-colors btn-shimmer cursor-pointer">
                      <span className="btn-shimmer-overlay" />
                      {careerSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : <><Briefcase className="h-4 w-4" /> Submit Application</>}
                    </button>
                  </form>
                )
              ) : submitted ? (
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
                    We&apos;ve received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-moss font-label font-medium hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="rounded-2xl bg-white p-8 md:p-10 shadow-sm space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Name *</label>
                      <input {...register('name')} placeholder="Your full name" className={inputClass(!!errors.name)} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Email *</label>
                      <input {...register('email')} type="email" placeholder="you@email.com" className={inputClass(!!errors.email)} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Phone *</label>
                      <input {...register('phone')} type="tel" placeholder="(708) 555-1234" className={inputClass(!!errors.phone)} />
                      {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Service *</label>
                      <select {...register('service')} className={inputClass(!!errors.service)}>
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Property Type *</label>
                      <select {...register('propertyType')} className={inputClass(!!errors.propertyType)}>
                        <option value="">Select type</option>
                        {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                      {errors.propertyType && <p className="mt-1 text-xs text-red-500">{errors.propertyType.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Preferred Contact *</label>
                      <select {...register('preferredContact')} className={inputClass(!!errors.preferredContact)}>
                        <option value="">Select method</option>
                        {CONTACT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                      </select>
                      {errors.preferredContact && <p className="mt-1 text-xs text-red-500">{errors.preferredContact.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Message *</label>
                    <textarea {...register('message')} rows={4} placeholder="Tell us about your project..." className={inputClass(!!errors.message)} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>

                  {submitError && (
                    <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3.5 text-sm font-label font-semibold text-white hover:bg-pine disabled:opacity-60 transition-colors btn-shimmer cursor-pointer"
                  >
                    <span className="btn-shimmer-overlay" />
                    {submitting ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="h-4 w-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint shrink-0">
                    <MapPin className="h-5 w-5 text-moss" />
                  </div>
                  <div>
                    <h4 className="font-label font-semibold text-charcoal text-sm mb-1">Address</h4>
                    <p className="text-stone text-sm leading-relaxed">{data.address}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint shrink-0">
                    <Phone className="h-5 w-5 text-moss" />
                  </div>
                  <div>
                    <h4 className="font-label font-semibold text-charcoal text-sm mb-1">Phone</h4>
                    <a href={`tel:${data.phone.replace(/[^0-9]/g, '')}`} className="text-moss hover:text-forest font-medium text-sm transition-colors">
                      {data.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint shrink-0">
                    <Mail className="h-5 w-5 text-moss" />
                  </div>
                  <div>
                    <h4 className="font-label font-semibold text-charcoal text-sm mb-1">Email</h4>
                    <a href={`mailto:${data.email}`} className="text-moss hover:text-forest font-medium text-sm transition-colors">
                      {data.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mint shrink-0">
                    <Clock className="h-5 w-5 text-moss" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-label font-semibold text-charcoal text-sm mb-2">Business Hours</h4>
                    <div className="space-y-1">
                      {data.hours.map((h) => (
                        <div key={h.day} className="flex justify-between text-sm text-stone">
                          <span>{h.day}</span>
                          <span className="font-medium">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl bg-forest/5 border border-forest/10 p-6 text-center">
                <MapPin className="mx-auto h-8 w-8 text-moss mb-2" />
                <p className="text-sm font-label font-semibold text-charcoal">517 Des Plaines Ave</p>
                <p className="text-sm text-stone">Forest Park, IL 60130</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
