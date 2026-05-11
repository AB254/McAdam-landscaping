'use client'

import { useEffect, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { ConfirmDialog } from '@/components/ui/modal'
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  Loader2,
  Eye,
  EyeOff,
  BarChart3,
  X,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface StatItem {
  id: string
  number: string
  label: string
  iconName: string
  sortOrder: number
}

interface SocialProofData {
  description: string
  isVisible: boolean
  stats: StatItem[]
}

interface SectionFormData {
  description: string
  isVisible: boolean
}

interface StatFormData {
  number: string
  label: string
  iconName: string
  sortOrder: number
}

/* ------------------------------------------------------------------
   Social Proof Admin Page
   ------------------------------------------------------------------ */

export default function AdminSocialProofPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savingStat, setSavingStat] = useState(false)
  const [stats, setStats] = useState<StatItem[]>([])
  const [editingStatId, setEditingStatId] = useState<string | null>(null)
  const [addingStat, setAddingStat] = useState(false)
  const [deleteStatId, setDeleteStatId] = useState<string | null>(null)
  const [deletingStat, setDeletingStat] = useState(false)

  const {
    register: registerSection,
    handleSubmit: handleSubmitSection,
    reset: resetSection,
    watch: watchSection,
    setValue: setValueSection,
    formState: { isDirty: isSectionDirty },
  } = useForm<SectionFormData>()

  const {
    register: registerStat,
    handleSubmit: handleSubmitStat,
    reset: resetStat,
    formState: { errors: statErrors },
  } = useForm<StatFormData>()

  const isVisible = watchSection('isVisible')

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/social-proof')
      if (res.ok) {
        const data: SocialProofData = await res.json()
        resetSection({
          description: data.description || '',
          isVisible: data.isVisible ?? true,
        })
        setStats(data.stats || [])
      }
    } catch {
      resetSection({ description: '', isVisible: true })
      setStats([])
    } finally {
      setLoading(false)
    }
  }, [resetSection])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const onSubmitSection = async (data: SectionFormData) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/social-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const updated = await res.json()
        resetSection({
          description: updated.description || '',
          isVisible: updated.isVisible ?? true,
        })
        addToast('Social proof section saved', 'success')
      } else {
        addToast('Failed to save', 'error')
      }
    } catch {
      addToast('An error occurred while saving', 'error')
    } finally {
      setSaving(false)
    }
  }

  const openAddStat = () => {
    setEditingStatId(null)
    setAddingStat(true)
    resetStat({
      number: '',
      label: '',
      iconName: '',
      sortOrder: stats.length,
    })
  }

  const openEditStat = (stat: StatItem) => {
    setAddingStat(true)
    setEditingStatId(stat.id)
    resetStat({
      number: stat.number,
      label: stat.label,
      iconName: stat.iconName,
      sortOrder: stat.sortOrder,
    })
  }

  const onSubmitStat = async (data: StatFormData) => {
    setSavingStat(true)
    try {
      const url = editingStatId
        ? `/api/admin/social-proof/stats/${editingStatId}`
        : '/api/admin/social-proof/stats'
      const method = editingStatId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        addToast(editingStatId ? 'Stat updated' : 'Stat added', 'success')
        setAddingStat(false)
        setEditingStatId(null)
        fetchData()
      } else {
        addToast('Failed to save stat', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setSavingStat(false)
    }
  }

  const handleDeleteStat = async () => {
    if (!deleteStatId) return
    setDeletingStat(true)
    try {
      const res = await fetch(`/api/admin/social-proof/stats/${deleteStatId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        addToast('Stat deleted', 'success')
        setDeleteStatId(null)
        fetchData()
      } else {
        addToast('Failed to delete stat', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setDeletingStat(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          {[1, 2, 3].map((i) => (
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
          <h1 className="text-2xl font-bold text-[#1c1917]">Social Proof Bar</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage the social proof statistics bar
          </p>
        </div>
        <button
          type="button"
          onClick={() => setValueSection('isVisible', !isVisible, { shouldDirty: true })}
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

      {/* Section Settings */}
      <form
        onSubmit={handleSubmitSection(onSubmitSection)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-4">
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Section Settings
            </legend>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Description Text
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...registerSection('description')}
              />
            </div>
          </fieldset>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50 rounded-b-xl">
          <button
            type="submit"
            disabled={saving || !isSectionDirty}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : 'Save Section'}
          </button>
        </div>
      </form>

      {/* Stat Items */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
            Stat Items ({stats.length})
          </h2>
          <button
            onClick={openAddStat}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Stat
          </button>
        </div>

        {/* Add/Edit Stat Form */}
        {addingStat && (
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <form onSubmit={handleSubmitStat(onSubmitStat)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                    Number *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 47+"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                    {...registerStat('number', { required: 'Required' })}
                  />
                  {statErrors.number && (
                    <p className="mt-1 text-sm text-red-600">{statErrors.number.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                    Label *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Years Experience"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                    {...registerStat('label', { required: 'Required' })}
                  />
                  {statErrors.label && (
                    <p className="mt-1 text-sm text-red-600">{statErrors.label.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                    Icon Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Award"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                    {...registerStat('iconName')}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                    {...registerStat('sortOrder', { valueAsNumber: true })}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={savingStat}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
                >
                  {savingStat ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {savingStat ? 'Saving...' : editingStatId ? 'Update Stat' : 'Add Stat'}
                </button>
                <button
                  type="button"
                  onClick={() => { setAddingStat(false); setEditingStatId(null) }}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Stats List */}
        <div className="divide-y divide-gray-100">
          {stats.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <BarChart3 className="h-8 w-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-[#78716c]">No stats yet. Add your first stat item.</p>
            </div>
          ) : (
            stats.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-[#1a3c0a]">{stat.number}</span>
                    <span className="text-sm text-[#44403c]">{stat.label}</span>
                    {stat.iconName && (
                      <span className="text-xs text-[#78716c] bg-gray-100 rounded px-2 py-0.5">
                        {stat.iconName}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-[#78716c]">#{stat.sortOrder}</span>
                <button
                  onClick={() => openEditStat(stat)}
                  className="p-2 rounded-lg text-gray-400 hover:text-[#1a3c0a] hover:bg-[#1a3c0a]/5 transition-colors cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setDeleteStatId(stat.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteStatId}
        onClose={() => setDeleteStatId(null)}
        onConfirm={handleDeleteStat}
        title="Delete Stat"
        description="This will permanently remove this stat item."
        confirmLabel="Delete Stat"
        loading={deletingStat}
      />
    </div>
  )
}
