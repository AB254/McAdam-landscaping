'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import {
  Save,
  Loader2,
  Plus,
  Trash2,
  Pencil,
  X,
  Link as LinkIcon,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface QuickLink {
  label: string
  url: string
}

interface FooterFormData {
  tagline: string
  logoUrl: string
  copyrightText: string
  showNewsletter: boolean
}

/* ------------------------------------------------------------------
   Footer Admin Page
   ------------------------------------------------------------------ */

export default function AdminFooterPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [quickLinks, setQuickLinks] = useState<QuickLink[]>([])
  const [editingLinkIdx, setEditingLinkIdx] = useState<number | null>(null)
  const [addingLink, setAddingLink] = useState(false)
  const [newLinkLabel, setNewLinkLabel] = useState('')
  const [newLinkUrl, setNewLinkUrl] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<FooterFormData>()

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/footer')
        if (res.ok) {
          const data = await res.json()
          reset({
            tagline: data.tagline || '',
            logoUrl: data.logoUrl || '',
            copyrightText: data.copyrightText || '',
            showNewsletter: data.showNewsletter ?? false,
          })
          setQuickLinks(data.quickLinks || [])
        }
      } catch {
        reset({
          tagline: '',
          logoUrl: '',
          copyrightText: '',
          showNewsletter: false,
        })
        setQuickLinks([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [reset])

  const onSubmit = async (data: FooterFormData) => {
    setSaving(true)
    try {
      const payload = {
        ...data,
        quickLinks,
      }

      const res = await fetch('/api/admin/footer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        const updated = await res.json()
        reset({
          tagline: updated.tagline || '',
          logoUrl: updated.logoUrl || '',
          copyrightText: updated.copyrightText || '',
          showNewsletter: updated.showNewsletter ?? false,
        })
        setQuickLinks(updated.quickLinks || [])
        addToast('Footer saved successfully', 'success')
      } else {
        addToast('Failed to save footer', 'error')
      }
    } catch {
      addToast('An error occurred while saving', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleAddLink = () => {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) return
    if (editingLinkIdx !== null) {
      const updated = [...quickLinks]
      updated[editingLinkIdx] = { label: newLinkLabel.trim(), url: newLinkUrl.trim() }
      setQuickLinks(updated)
      setEditingLinkIdx(null)
    } else {
      setQuickLinks([...quickLinks, { label: newLinkLabel.trim(), url: newLinkUrl.trim() }])
    }
    setNewLinkLabel('')
    setNewLinkUrl('')
    setAddingLink(false)
  }

  const handleEditLink = (idx: number) => {
    setEditingLinkIdx(idx)
    setNewLinkLabel(quickLinks[idx].label)
    setNewLinkUrl(quickLinks[idx].url)
    setAddingLink(true)
  }

  const handleDeleteLink = (idx: number) => {
    setQuickLinks(quickLinks.filter((_, i) => i !== idx))
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          {[1, 2, 3, 4].map((i) => (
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
        <h1 className="text-2xl font-bold text-[#1c1917]">Footer</h1>
        <p className="text-sm text-[#78716c] mt-1">
          Manage the site footer content and links
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-6">
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Footer Content
            </legend>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Tagline
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('tagline')}
              />
            </div>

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
                Copyright Text
              </label>
              <input
                type="text"
                placeholder="e.g. 2024 McAdam Landscape Professionals. All rights reserved."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('copyrightText')}
              />
            </div>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-[#1a3c0a] focus:ring-[#1a3c0a]"
                  {...register('showNewsletter')}
                />
                <span className="text-sm font-medium text-[#44403c]">Show Newsletter Signup</span>
              </label>
            </div>
          </fieldset>

          <hr className="border-gray-100" />

          {/* Quick Links */}
          <fieldset className="space-y-4">
            <div className="flex items-center justify-between">
              <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
                Quick Links ({quickLinks.length})
              </legend>
              <button
                type="button"
                onClick={() => {
                  setAddingLink(true)
                  setEditingLinkIdx(null)
                  setNewLinkLabel('')
                  setNewLinkUrl('')
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[#1a3c0a] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Link
              </button>
            </div>

            {/* Add/Edit Link Form */}
            {addingLink && (
              <div className="flex items-end gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-medium text-[#44403c]">
                    Label
                  </label>
                  <input
                    type="text"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    placeholder="e.g. Services"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-medium text-[#44403c]">
                    URL
                  </label>
                  <input
                    type="text"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder="e.g. /services or #services"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddLink}
                  disabled={!newLinkLabel.trim() || !newLinkUrl.trim()}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1a3c0a] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  {editingLinkIdx !== null ? 'Update' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAddingLink(false)
                    setEditingLinkIdx(null)
                    setNewLinkLabel('')
                    setNewLinkUrl('')
                  }}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Links List */}
            {quickLinks.length === 0 ? (
              <div className="text-center py-8">
                <LinkIcon className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-[#78716c]">No quick links yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden">
                {quickLinks.map((link, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-3 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <LinkIcon className="h-4 w-4 text-[#78716c]" />
                      <span className="text-sm font-medium text-[#1c1917]">{link.label}</span>
                      <span className="text-xs text-[#78716c] bg-gray-100 rounded px-2 py-0.5">
                        {link.url}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleEditLink(idx)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-[#1a3c0a] hover:bg-[#1a3c0a]/5 transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLink(idx)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </fieldset>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50 rounded-b-xl">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? 'Saving...' : 'Save Footer'}
          </button>
        </div>
      </form>
    </div>
  )
}
