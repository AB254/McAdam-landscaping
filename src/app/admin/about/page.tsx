'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Save, Loader2, Eye, EyeOff } from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface AboutFormData {
  label: string
  heading: string
  bodyText: string
  mainImageUrl: string
  overlayImageUrl: string
  bullets: string
  buttonText: string
  buttonLink: string
  isVisible: boolean
}

/* ------------------------------------------------------------------
   About Section Admin Page
   ------------------------------------------------------------------ */

export default function AdminAboutPage() {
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
  } = useForm<AboutFormData>()

  const isVisible = watch('isVisible')

  useEffect(() => {
    async function fetchAbout() {
      try {
        const res = await fetch('/api/admin/about')
        if (res.ok) {
          const data = await res.json()
          reset({
            ...data,
            bullets: typeof data.bullets === 'string' ? data.bullets : JSON.stringify(data.bullets || [], null, 2),
          })
        }
      } catch {
        reset({
          label: '',
          heading: '',
          bodyText: '',
          mainImageUrl: '',
          overlayImageUrl: '',
          bullets: '[]',
          buttonText: '',
          buttonLink: '',
          isVisible: true,
        })
      } finally {
        setLoading(false)
      }
    }
    fetchAbout()
  }, [reset])

  const onSubmit = async (data: AboutFormData) => {
    // Validate bullets JSON
    let parsedBullets
    try {
      parsedBullets = JSON.parse(data.bullets)
    } catch {
      addToast('Bullets must be valid JSON (e.g. ["item1", "item2"])', 'error')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/admin/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, bullets: parsedBullets }),
      })
      if (res.ok) {
        const updated = await res.json()
        reset({
          ...updated,
          bullets: typeof updated.bullets === 'string' ? updated.bullets : JSON.stringify(updated.bullets || [], null, 2),
        })
        addToast('About section saved successfully', 'success')
      } else {
        addToast('Failed to save about section', 'error')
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
          {[1, 2, 3, 4, 5].map((i) => (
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
          <h1 className="text-2xl font-bold text-[#1c1917]">About Section</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage the about section on your homepage
          </p>
        </div>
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

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Label
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('label')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Heading *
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
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Body Text *
            </label>
            <textarea
              rows={6}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
              {...register('bodyText', { required: 'Body text is required' })}
            />
            {errors.bodyText && (
              <p className="mt-1 text-sm text-red-600">{errors.bodyText.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Main Image URL
              </label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('mainImageUrl')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Overlay Image URL
              </label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('overlayImageUrl')}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Bullets (JSON Array)
            </label>
            <textarea
              rows={4}
              placeholder='["Point one", "Point two", "Point three"]'
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
              {...register('bullets')}
            />
            <p className="mt-1 text-xs text-[#78716c]">
              Enter a JSON array of strings, e.g. [&quot;Family-owned since 1979&quot;, &quot;Licensed &amp; insured&quot;]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Button Text
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('buttonText')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Button Link
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('buttonLink')}
              />
            </div>
          </div>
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
