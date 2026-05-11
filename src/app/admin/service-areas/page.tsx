'use client'

import { useEffect, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { ConfirmDialog } from '@/components/ui/modal'
import {
  Plus,
  Trash2,
  Save,
  Loader2,
  MapPin,
  X,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface ServiceArea {
  id: string
  name: string
}

interface ServiceAreasData {
  heading: string
  subheading: string
  areas: ServiceArea[]
}

/* ------------------------------------------------------------------
   Service Areas Admin Page
   ------------------------------------------------------------------ */

export default function AdminServiceAreasPage() {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [areas, setAreas] = useState<ServiceArea[]>([])
  const [newAreaName, setNewAreaName] = useState('')
  const [addingArea, setAddingArea] = useState(false)
  const [deleteAreaId, setDeleteAreaId] = useState<string | null>(null)
  const [deletingArea, setDeletingArea] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<{ heading: string; subheading: string }>()

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/service-areas')
      if (res.ok) {
        const data: ServiceAreasData = await res.json()
        reset({
          heading: data.heading || '',
          subheading: data.subheading || '',
        })
        setAreas(data.areas || [])
      }
    } catch {
      reset({ heading: '', subheading: '' })
      setAreas([])
    } finally {
      setLoading(false)
    }
  }, [reset])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const onSubmitHeading = async (data: { heading: string; subheading: string }) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/service-areas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const updated = await res.json()
        reset({
          heading: updated.heading || '',
          subheading: updated.subheading || '',
        })
        addToast('Section heading saved', 'success')
      } else {
        addToast('Failed to save', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleAddArea = async () => {
    if (!newAreaName.trim()) return
    setAddingArea(true)
    try {
      const res = await fetch('/api/admin/service-areas/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newAreaName.trim() }),
      })
      if (res.ok) {
        addToast('Area added', 'success')
        setNewAreaName('')
        fetchData()
      } else {
        addToast('Failed to add area', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setAddingArea(false)
    }
  }

  const handleDeleteArea = async () => {
    if (!deleteAreaId) return
    setDeletingArea(true)
    try {
      const res = await fetch(`/api/admin/service-areas/items/${deleteAreaId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        addToast('Area removed', 'success')
        setDeleteAreaId(null)
        fetchData()
      } else {
        addToast('Failed to delete area', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setDeletingArea(false)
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
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917]">Service Areas</h1>
        <p className="text-sm text-[#78716c] mt-1">
          Manage the service areas section
        </p>
      </div>

      {/* Section Heading */}
      <form
        onSubmit={handleSubmit(onSubmitHeading)}
        className="bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="p-6 space-y-4">
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
              Section Heading
            </legend>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Heading
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('heading')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Subheading
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('subheading')}
              />
            </div>
          </fieldset>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50 rounded-b-xl">
          <button
            type="submit"
            disabled={saving || !isDirty}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : 'Save Heading'}
          </button>
        </div>
      </form>

      {/* Area Names List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-[#1c1917] uppercase tracking-wider">
            Areas ({areas.length})
          </h2>
        </div>

        {/* Add Area */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <input
            type="text"
            placeholder="Enter area name..."
            value={newAreaName}
            onChange={(e) => setNewAreaName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddArea()
              }
            }}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
          />
          <button
            onClick={handleAddArea}
            disabled={addingArea || !newAreaName.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
          >
            {addingArea ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Add
          </button>
        </div>

        {/* Areas List */}
        <div className="divide-y divide-gray-100">
          {areas.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <MapPin className="h-8 w-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-[#78716c]">No service areas yet. Add your first area above.</p>
            </div>
          ) : (
            areas.map((area) => (
              <div
                key={area.id}
                className="flex items-center justify-between px-6 py-3 hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#1a3c0a]" />
                  <span className="text-sm font-medium text-[#1c1917]">{area.name}</span>
                </div>
                <button
                  onClick={() => setDeleteAreaId(area.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Delete"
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
        open={!!deleteAreaId}
        onClose={() => setDeleteAreaId(null)}
        onConfirm={handleDeleteArea}
        title="Remove Service Area"
        description="This will remove this area from the list."
        confirmLabel="Remove Area"
        loading={deletingArea}
      />
    </div>
  )
}
