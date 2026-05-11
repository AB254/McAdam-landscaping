'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Save, Loader2 } from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface ContactFormData {
  address: string
  phone: string
  email: string
  notificationEmail: string
  mapEmbedUrl: string
  businessHours: string
  instagram: string
  facebook: string
  houzz: string
}

/* ------------------------------------------------------------------
   Contact Info Admin Page
   ------------------------------------------------------------------ */

export default function AdminContactInfoPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ContactFormData>()

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/contact-info')
        if (res.ok) {
          const data = await res.json()
          reset({
            address: data.address || '',
            phone: data.phone || '',
            email: data.email || '',
            notificationEmail: data.notificationEmail || '',
            mapEmbedUrl: data.mapEmbedUrl || '',
            businessHours:
              typeof data.businessHours === 'string'
                ? data.businessHours
                : JSON.stringify(data.businessHours || [], null, 2),
            instagram: data.socialLinks?.instagram || data.instagram || '',
            facebook: data.socialLinks?.facebook || data.facebook || '',
            houzz: data.socialLinks?.houzz || data.houzz || '',
          })
        }
      } catch {
        reset({
          address: '',
          phone: '',
          email: '',
          notificationEmail: '',
          mapEmbedUrl: '',
          businessHours: '[]',
          instagram: '',
          facebook: '',
          houzz: '',
        })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [reset])

  const onSubmit = async (data: ContactFormData) => {
    // Validate business hours JSON
    let parsedHours
    try {
      parsedHours = JSON.parse(data.businessHours)
    } catch {
      addToast('Business hours must be valid JSON', 'error')
      return
    }

    setSaving(true)
    try {
      const payload = {
        address: data.address,
        phone: data.phone,
        email: data.email,
        notificationEmail: data.notificationEmail,
        mapEmbedUrl: data.mapEmbedUrl,
        businessHours: parsedHours,
        socialLinks: {
          instagram: data.instagram,
          facebook: data.facebook,
          houzz: data.houzz,
        },
      }

      const res = await fetch('/api/admin/contact-info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        const updated = await res.json()
        reset({
          address: updated.address || '',
          phone: updated.phone || '',
          email: updated.email || '',
          notificationEmail: updated.notificationEmail || '',
          mapEmbedUrl: updated.mapEmbedUrl || '',
          businessHours:
            typeof updated.businessHours === 'string'
              ? updated.businessHours
              : JSON.stringify(updated.businessHours || [], null, 2),
          instagram: updated.socialLinks?.instagram || updated.instagram || '',
          facebook: updated.socialLinks?.facebook || updated.facebook || '',
          houzz: updated.socialLinks?.houzz || updated.houzz || '',
        })
        addToast('Contact info saved successfully', 'success')
      } else {
        addToast('Failed to save contact info', 'error')
      }
    } catch {
      addToast('An error occurred while saving', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917]">Contact Info</h1>
        <p className="text-sm text-[#78716c] mt-1">
          Manage your contact information, business hours, and social links
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-6">
          {/* Contact Details */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Contact Details
            </legend>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Address
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('address')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Phone
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('phone')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('email')}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Notification Email
              </label>
              <input
                type="email"
                placeholder="Where form submissions are sent"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('notificationEmail')}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Google Maps Embed URL
              </label>
              <input
                type="text"
                placeholder="https://www.google.com/maps/embed?..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('mapEmbedUrl')}
              />
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Business Hours */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Business Hours
            </legend>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Hours (JSON)
              </label>
              <textarea
                rows={8}
                placeholder={'[\n  {"day": "Monday - Friday", "hours": "8:00 AM - 5:00 PM"},\n  {"day": "Saturday", "hours": "9:00 AM - 2:00 PM"},\n  {"day": "Sunday", "hours": "Closed"}\n]'}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
                {...register('businessHours')}
              />
              <p className="mt-1 text-xs text-[#78716c]">
                JSON array of objects with &quot;day&quot; and &quot;hours&quot; fields
              </p>
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Social Links */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Social Links
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Instagram URL
                </label>
                <input
                  type="url"
                  placeholder="https://instagram.com/..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('instagram')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Facebook URL
                </label>
                <input
                  type="url"
                  placeholder="https://facebook.com/..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('facebook')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Houzz URL
                </label>
                <input
                  type="url"
                  placeholder="https://houzz.com/..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('houzz')}
                />
              </div>
            </div>
          </fieldset>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50 rounded-b-xl">
          <button
            type="submit"
            disabled={saving || !isDirty}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
