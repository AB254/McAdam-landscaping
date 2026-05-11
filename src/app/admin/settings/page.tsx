'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Save, Loader2, Palette } from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface SettingsFormData {
  siteName: string
  siteTagline: string
  logoUrl: string
  faviconUrl: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
}

/* ------------------------------------------------------------------
   Settings Admin Page
   ------------------------------------------------------------------ */

export default function AdminSettingsPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<SettingsFormData>()

  const primaryColor = watch('primaryColor')
  const secondaryColor = watch('secondaryColor')
  const accentColor = watch('accentColor')

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch('/api/admin/settings')
        if (res.ok) {
          const data = await res.json()
          reset(data)
        }
      } catch {
        // Set defaults matching the GeneralSettings model
        reset({
          siteName: 'McAdam Landscape Professionals',
          siteTagline: "Transforming Chicago's Outdoor Spaces Since 1979",
          logoUrl: '',
          faviconUrl: '',
          primaryColor: '#1a3c0a',
          secondaryColor: '#5c4a2a',
          accentColor: '#c5a55a',
        })
      } finally {
        setLoading(false)
      }
    }
    fetchSettings()
  }, [reset])

  const onSubmit = async (data: SettingsFormData) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const updated = await res.json()
        reset(updated)
        addToast('Settings saved successfully', 'success')
      } else {
        addToast('Failed to save settings', 'error')
      }
    } catch {
      addToast('An error occurred while saving', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6 max-w-3xl">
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
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917]">Settings</h1>
        <p className="text-sm text-[#78716c] mt-1">
          General site configuration and branding
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-6">
          {/* Site Identity */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Site Identity
            </legend>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Site Name *
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('siteName', { required: 'Site name is required' })}
              />
              {errors.siteName && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.siteName.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Tagline
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('siteTagline')}
              />
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Assets */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Assets
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Logo URL
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('logoUrl')}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Favicon URL
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  {...register('faviconUrl')}
                />
              </div>
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Colors */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Brand Colors
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Primary Color */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Primary Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer p-1"
                    {...register('primaryColor')}
                  />
                  <input
                    type="text"
                    value={primaryColor || '#1a3c0a'}
                    readOnly
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm bg-gray-50 font-mono"
                  />
                </div>
                <p className="mt-1 text-xs text-[#78716c]">
                  Used for buttons, links, and accents
                </p>
              </div>

              {/* Secondary Color */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Secondary Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer p-1"
                    {...register('secondaryColor')}
                  />
                  <input
                    type="text"
                    value={secondaryColor || '#5c4a2a'}
                    readOnly
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm bg-gray-50 font-mono"
                  />
                </div>
                <p className="mt-1 text-xs text-[#78716c]">
                  Used for secondary elements
                </p>
              </div>

              {/* Accent Color */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                  Accent Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer p-1"
                    {...register('accentColor')}
                  />
                  <input
                    type="text"
                    value={accentColor || '#c5a55a'}
                    readOnly
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm bg-gray-50 font-mono"
                  />
                </div>
                <p className="mt-1 text-xs text-[#78716c]">
                  Used for highlights and gold accents
                </p>
              </div>
            </div>

            {/* Color Preview */}
            <div className="mt-4 rounded-lg border border-gray-200 p-4 bg-gray-50">
              <p className="text-xs font-semibold text-[#78716c] uppercase tracking-wider mb-3">
                Preview
              </p>
              <div className="flex gap-3 flex-wrap">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="h-12 w-12 rounded-lg shadow-sm border border-white"
                    style={{ backgroundColor: primaryColor || '#1a3c0a' }}
                  />
                  <span className="text-xs text-[#78716c]">Primary</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="h-12 w-12 rounded-lg shadow-sm border border-white"
                    style={{ backgroundColor: secondaryColor || '#5c4a2a' }}
                  />
                  <span className="text-xs text-[#78716c]">Secondary</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className="h-12 w-12 rounded-lg shadow-sm border border-white"
                    style={{ backgroundColor: accentColor || '#c5a55a' }}
                  />
                  <span className="text-xs text-[#78716c]">Accent</span>
                </div>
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
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  )
}
