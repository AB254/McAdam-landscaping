'use client'

import { useEffect, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Modal, ConfirmDialog } from '@/components/ui/modal'
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  Loader2,
  Eye,
  EyeOff,
  Star,
  ChevronUp,
  ChevronDown,
  Quote,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface Testimonial {
  id: string
  quote: string
  clientName: string
  clientTitle: string | null
  location: string | null
  rating: number
  source: string | null
  isVisible: boolean
  sortOrder: number
}

interface TestimonialFormData {
  quote: string
  clientName: string
  clientTitle: string
  location: string
  rating: number
  source: string
  isVisible: boolean
}

/* ------------------------------------------------------------------
   Testimonials Admin Page
   ------------------------------------------------------------------ */

export default function AdminTestimonialsPage() {
  const { addToast } = useToast()
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TestimonialFormData>()

  const fetchTestimonials = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/testimonials')
      if (res.ok) {
        const data = await res.json()
        setTestimonials(data)
      }
    } catch {
      setTestimonials([
        {
          id: '1',
          quote: 'McAdam transformed our backyard into a stunning retreat. Their attention to detail is unmatched and the team was professional throughout.',
          clientName: 'Robert & Lisa Chen',
          clientTitle: 'Homeowner',
          location: 'Oak Park, IL',
          rating: 5,
          source: 'Google',
          isVisible: true,
          sortOrder: 0,
        },
        {
          id: '2',
          quote: 'We have used McAdam for our commercial property maintenance for over a decade. Reliable, professional, and always go above and beyond.',
          clientName: 'Mark Thompson',
          clientTitle: 'Property Manager',
          location: 'Forest Park, IL',
          rating: 5,
          source: 'Houzz',
          isVisible: true,
          sortOrder: 1,
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTestimonials()
  }, [fetchTestimonials])

  const openAddModal = () => {
    setEditingId(null)
    reset({
      quote: '',
      clientName: '',
      clientTitle: '',
      location: '',
      rating: 5,
      source: '',
      isVisible: true,
    })
    setModalOpen(true)
  }

  const openEditModal = (t: Testimonial) => {
    setEditingId(t.id)
    reset({
      quote: t.quote,
      clientName: t.clientName,
      clientTitle: t.clientTitle || '',
      location: t.location || '',
      rating: t.rating,
      source: t.source || '',
      isVisible: t.isVisible,
    })
    setModalOpen(true)
  }

  const onSubmit = async (data: TestimonialFormData) => {
    setSaving(true)
    try {
      const url = editingId
        ? `/api/admin/testimonials/${editingId}`
        : '/api/admin/testimonials'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        addToast(
          editingId ? 'Testimonial updated' : 'Testimonial added',
          'success'
        )
        setModalOpen(false)
        fetchTestimonials()
      } else {
        addToast('Failed to save testimonial', 'error')
      }
    } catch {
      addToast('An error occurred while saving', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/testimonials/${deleteId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        addToast('Testimonial deleted', 'success')
        setDeleteId(null)
        fetchTestimonials()
      } else {
        addToast('Failed to delete', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const idx = testimonials.findIndex((t) => t.id === id)
    if (
      (direction === 'up' && idx === 0) ||
      (direction === 'down' && idx === testimonials.length - 1)
    )
      return

    const updated = [...testimonials]
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    ;[updated[idx], updated[swapIdx]] = [updated[swapIdx], updated[idx]]
    const reordered = updated.map((t, i) => ({ ...t, sortOrder: i }))
    setTestimonials(reordered)

    try {
      await fetch('/api/admin/testimonials/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: reordered.map((t) => ({ id: t.id, sortOrder: t.sortOrder })),
        }),
      })
    } catch {
      // optimistic update already applied
    }
  }

  const toggleVisibility = async (t: Testimonial) => {
    const toggled = { ...t, isVisible: !t.isVisible }
    setTestimonials((prev) => prev.map((x) => (x.id === t.id ? toggled : x)))
    try {
      await fetch(`/api/admin/testimonials/${t.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: !t.isVisible }),
      })
    } catch {
      setTestimonials((prev) => prev.map((x) => (x.id === t.id ? t : x)))
    }
  }

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${
            n <= rating ? 'text-[#c5a55a] fill-[#c5a55a]' : 'text-gray-200'
          }`}
        />
      ))}
    </div>
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-28 bg-white rounded-xl border border-gray-200 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917]">Testimonials</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage client testimonials ({testimonials.length} total)
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {testimonials.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <p className="text-sm text-[#78716c]">No testimonials yet.</p>
          </div>
        ) : (
          testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white px-4 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Reorder */}
              <div className="flex flex-col items-center gap-0.5 pt-1">
                <button
                  onClick={() => handleReorder(t.id, 'up')}
                  disabled={idx === 0}
                  className="p-0.5 text-gray-300 hover:text-[#1a3c0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleReorder(t.id, 'down')}
                  disabled={idx === testimonials.length - 1}
                  className="p-0.5 text-gray-300 hover:text-[#1a3c0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Quote icon */}
              <div className="shrink-0 rounded-lg bg-[#c5a55a]/10 p-2.5 text-[#c5a55a]">
                <Quote className="h-5 w-5" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#44403c] line-clamp-2 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-sm font-semibold text-[#1c1917]">
                    {t.clientName}
                  </span>
                  {t.location && (
                    <span className="text-xs text-[#78716c]">{t.location}</span>
                  )}
                  {renderStars(t.rating)}
                  {t.source && (
                    <span className="text-xs bg-gray-100 rounded px-2 py-0.5 text-[#78716c]">
                      {t.source}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleVisibility(t)}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    t.isVisible
                      ? 'text-[#1a3c0a] bg-[#1a3c0a]/5'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {t.isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => openEditModal(t)}
                  className="p-2 rounded-lg text-gray-400 hover:text-[#1a3c0a] hover:bg-[#1a3c0a]/5 transition-colors cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setDeleteId(t.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Testimonial' : 'Add Testimonial'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Quote *
            </label>
            <textarea
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
              {...register('quote', { required: 'Quote is required' })}
            />
            {errors.quote && (
              <p className="mt-1 text-sm text-red-600">{errors.quote.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Client Name *
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('clientName', { required: 'Client name is required' })}
              />
              {errors.clientName && (
                <p className="mt-1 text-sm text-red-600">{errors.clientName.message}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Client Title
              </label>
              <input
                type="text"
                placeholder="e.g. Homeowner, Property Manager"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('clientTitle')}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Oak Park, IL"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('location')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Rating
              </label>
              <select
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('rating', { valueAsNumber: true })}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Star{n !== 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Source
              </label>
              <input
                type="text"
                placeholder="e.g. Google, Houzz, Yelp"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('source')}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-[#1a3c0a] focus:ring-[#1a3c0a]"
              {...register('isVisible')}
            />
            <span className="text-sm font-medium text-[#44403c]">Visible on site</span>
          </label>

          <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saving ? 'Saving...' : editingId ? 'Update' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Testimonial"
        description="This will permanently remove this testimonial."
        confirmLabel="Delete"
        loading={deleting}
      />
    </div>
  )
}
