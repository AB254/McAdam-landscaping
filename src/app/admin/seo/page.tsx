'use client'

import { useEffect, useState } from 'react'
import { useToast } from '@/components/ui/toast'
import { Save, Loader2, Search, Plus, Globe } from 'lucide-react'

interface SeoEntry {
  id: string
  page: string
  metaTitle: string | null
  metaDesc: string | null
  ogImageUrl: string | null
}

const PAGES = ['home', 'about', 'services', 'portfolio', 'garden-center', 'contact']

export default function AdminSeoPage() {
  const { addToast } = useToast()
  const [entries, setEntries] = useState<SeoEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [editData, setEditData] = useState<Record<string, { metaTitle: string; metaDesc: string; ogImageUrl: string }>>({})

  useEffect(() => {
    fetch('/api/admin/seo')
      .then((r) => r.json())
      .then((data) => {
        setEntries(data)
        const edit: typeof editData = {}
        for (const page of PAGES) {
          const existing = data.find((e: SeoEntry) => e.page === page)
          edit[page] = {
            metaTitle: existing?.metaTitle || '',
            metaDesc: existing?.metaDesc || '',
            ogImageUrl: existing?.ogImageUrl || '',
          }
        }
        setEditData(edit)
      })
      .catch(() => addToast('Failed to load SEO settings', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async (page: string) => {
    setSaving(page)
    try {
      const res = await fetch('/api/admin/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, ...editData[page] }),
      })
      if (res.ok) {
        const updated = await res.json()
        setEntries((prev) => {
          const idx = prev.findIndex((e) => e.page === page)
          if (idx >= 0) {
            const copy = [...prev]
            copy[idx] = updated
            return copy
          }
          return [...prev, updated]
        })
        addToast(`SEO for "${page}" saved`, 'success')
      } else {
        addToast('Failed to save', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setSaving(null)
    }
  }

  const updateField = (page: string, field: string, value: string) => {
    setEditData((prev) => ({ ...prev, [page]: { ...prev[page], [field]: value } }))
  }

  if (loading) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-48 bg-white rounded-xl border border-gray-200 animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917] flex items-center gap-2">
          <Search className="h-6 w-6" /> SEO Settings
        </h1>
        <p className="text-sm text-[#78716c] mt-1">
          Manage meta titles, descriptions, and Open Graph images for each page
        </p>
      </div>

      {PAGES.map((page) => (
        <div key={page} className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
            <Globe className="h-4 w-4 text-[#1a3c0a]" />
            <h2 className="font-semibold text-[#1c1917] capitalize">{page.replace('-', ' ')}</h2>
            <span className="text-xs text-[#78716c] bg-gray-100 rounded px-2 py-0.5">/{page === 'home' ? '' : page}</span>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Meta Title</label>
              <input
                type="text"
                value={editData[page]?.metaTitle || ''}
                onChange={(e) => updateField(page, 'metaTitle', e.target.value)}
                placeholder="Page title for search engines"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
              />
              <p className="mt-1 text-xs text-[#78716c]">{(editData[page]?.metaTitle || '').length}/60 characters</p>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Meta Description</label>
              <textarea
                rows={2}
                value={editData[page]?.metaDesc || ''}
                onChange={(e) => updateField(page, 'metaDesc', e.target.value)}
                placeholder="Brief description for search results"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
              />
              <p className="mt-1 text-xs text-[#78716c]">{(editData[page]?.metaDesc || '').length}/160 characters</p>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">OG Image URL</label>
              <input
                type="text"
                value={editData[page]?.ogImageUrl || ''}
                onChange={(e) => updateField(page, 'ogImageUrl', e.target.value)}
                placeholder="/uploads/og-image.jpg"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
              />
            </div>
          </div>
          <div className="flex justify-end px-6 py-3 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
            <button
              onClick={() => handleSave(page)}
              disabled={saving === page}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
            >
              {saving === page ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
