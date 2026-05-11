'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Save, Loader2, Eye, EyeOff, Image as ImageIcon } from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface HeroFormData {
  backgroundUrl: string
  backgroundType: 'image' | 'video'
  label: string
  heading: string
  subheading: string
  ctaPrimaryText: string
  ctaPrimaryLink: string
  ctaSecondaryText: string
  ctaSecondaryLink: string
  showBadge: boolean
  badgeText: string
  isVisible: boolean
}

/* ------------------------------------------------------------------
   Hero Section Admin Page
   ------------------------------------------------------------------ */

export default function AdminHeroPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<HeroFormData>()

  const backgroundType = watch('backgroundType')
  const showBadge = watch('showBadge')
  const isVisible = watch('isVisible')

  useEffect(() => {
    async function fetchHero() {
      try {
        const res = await fetch('/api/admin/hero')
        if (res.ok) {
          const data = await res.json()
          reset(data)
        }
      } catch {
        // Set defaults if API not available
        reset({
          backgroundUrl: '',
          backgroundType: 'image',
          label: 'EST. 1979 • FOREST PARK, ILLINOIS',
          heading: 'Landscapes That Stand The Test of Time',
          subheading:
            "For 47 years, the McAdam family has transformed Chicago's outdoor spaces with designs that endure.",
          ctaPrimaryText: 'Schedule a Consultation',
          ctaPrimaryLink: '#contact',
          ctaSecondaryText: 'View Our Work',
          ctaSecondaryLink: '#portfolio',
          showBadge: true,
          badgeText: '5/5 on Houzz',
          isVisible: true,
        })
      } finally {
        setLoading(false)
      }
    }
    fetchHero()
  }, [reset])

  const onSubmit = async (data: HeroFormData) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const updated = await res.json()
        reset(updated)
        addToast('Hero section saved successfully', 'success')
      } else {
        addToast('Failed to save hero section', 'error')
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917]">Hero Section</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage the main hero banner on your homepage
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setValue('isVisible', !isVisible, { shouldDirty: true })}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium border transition-colors cursor-pointer ${
              isVisible
                ? 'border-[#1a3c0a] bg-[#1a3c0a]/5 text-[#1a3c0a]'
                : 'border-gray-300 bg-gray-50 text-gray-500'
            }`}
          >
            {isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {isVisible ? 'Visible' : 'Hidden'}
          </button>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-6">
          {/* Background */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Background
            </legend>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-[#44403c]">Type:</label>
              <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setValue('backgroundType', 'image', { shouldDirty: true })}
                  className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    backgroundType === 'image'
                      ? 'bg-[#1a3c0a] text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <ImageIcon className="h-4 w-4" />
                    Image
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setValue('backgroundType', 'video', { shouldDirty: true })}
                  className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    backgroundType === 'video'
                      ? 'bg-[#1a3c0a] text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Video
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Background URL
              </label>
              <input
                type="text"
                placeholder="https://example.com/hero-bg.jpg"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('backgroundUrl')}
              />
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Text Content */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Text Content
            </legend>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Label
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('label', { required: 'Label is required' })}
              />
              {errors.label && (
                <p className="mt-1 text-sm text-red-600">{errors.label.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Heading
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('heading', { required: 'Heading is required' })}
              />
              {errors.heading && (
                <p className="mt-1 text-sm text-red-600">{errors.heading.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Subheading
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
                {...register('subheading', { required: 'Subheading is required' })}
              />
              {errors.subheading && (
                <p className="mt-1 text-sm text-red-600">{errors.subheading.message}</p>
              )}
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* CTAs */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Call to Action Buttons
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Primary CTA Text
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('ctaPrimaryText')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Primary CTA Link
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('ctaPrimaryLink')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Secondary CTA Text
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('ctaSecondaryText')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Secondary CTA Link
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('ctaSecondaryLink')}
                />
              </div>
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Badge */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Badge
            </legend>

            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  {...register('showBadge')}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#1a3c0a]/40 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1a3c0a]" />
              </label>
              <span className="text-sm font-medium text-[#44403c]">
                Show Badge
              </span>
            </div>

            {showBadge && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Badge Text
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('badgeText')}
                />
              </div>
            )}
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
