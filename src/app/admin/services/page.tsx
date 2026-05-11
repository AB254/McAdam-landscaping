'use client'

import { useEffect, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/toast'
import { Modal, ConfirmDialog } from '@/components/ui/modal'
import { slugify } from '@/lib/utils'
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
  GripVertical,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface Service {
  id: string
  title: string
  slug: string
  shortDesc: string
  fullDesc: string | null
  iconName: string | null
  imageUrl: string | null
  sortOrder: number
  isVisible: boolean
  isFeatured: boolean
}

interface ServiceFormData {
  title: string
  slug: string
  shortDesc: string
  fullDesc: string
  iconName: string
  imageUrl: string
  isVisible: boolean
  isFeatured: boolean
}

/* ------------------------------------------------------------------
   Services Admin Page
   ------------------------------------------------------------------ */

export default function AdminServicesPage() {
  const { addToast } = useToast()
  const [services, setServices] = useState<Service[]>([])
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
    watch,
    setValue,
    formState: { errors },
  } = useForm<ServiceFormData>()

  const titleValue = watch('title')

  const fetchServices = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/services')
      if (res.ok) {
        const data = await res.json()
        setServices(data)
      }
    } catch {
      // Placeholder data
      setServices([
        {
          id: '1',
          title: 'Landscape Design',
          slug: 'landscape-design',
          shortDesc: 'Custom landscape architecture and design services.',
          fullDesc: null,
          iconName: 'Paintbrush',
          imageUrl: null,
          sortOrder: 0,
          isVisible: true,
          isFeatured: true,
        },
        {
          id: '2',
          title: 'Hardscaping',
          slug: 'hardscaping',
          shortDesc: 'Patios, retaining walls, walkways, and more.',
          fullDesc: null,
          iconName: 'Hammer',
          imageUrl: null,
          sortOrder: 1,
          isVisible: true,
          isFeatured: true,
        },
        {
          id: '3',
          title: 'Lawn Maintenance',
          slug: 'lawn-maintenance',
          shortDesc: 'Regular lawn care and seasonal maintenance programs.',
          fullDesc: null,
          iconName: 'Leaf',
          imageUrl: null,
          sortOrder: 2,
          isVisible: true,
          isFeatured: false,
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchServices()
  }, [fetchServices])

  // Auto-generate slug from title when adding new
  useEffect(() => {
    if (!editingId && titleValue) {
      setValue('slug', slugify(titleValue))
    }
  }, [titleValue, editingId, setValue])

  const openAddModal = () => {
    setEditingId(null)
    reset({
      title: '',
      slug: '',
      shortDesc: '',
      fullDesc: '',
      iconName: '',
      imageUrl: '',
      isVisible: true,
      isFeatured: false,
    })
    setModalOpen(true)
  }

  const openEditModal = (service: Service) => {
    setEditingId(service.id)
    reset({
      title: service.title,
      slug: service.slug,
      shortDesc: service.shortDesc,
      fullDesc: service.fullDesc || '',
      iconName: service.iconName || '',
      imageUrl: service.imageUrl || '',
      isVisible: service.isVisible,
      isFeatured: service.isFeatured,
    })
    setModalOpen(true)
  }

  const onSubmit = async (data: ServiceFormData) => {
    setSaving(true)
    try {
      const url = editingId
        ? `/api/admin/services/${editingId}`
        : '/api/admin/services'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        addToast(
          editingId ? 'Service updated successfully' : 'Service created successfully',
          'success'
        )
        setModalOpen(false)
        fetchServices()
      } else {
        addToast('Failed to save service', 'error')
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
      const res = await fetch(`/api/admin/services/${deleteId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        addToast('Service deleted', 'success')
        setDeleteId(null)
        fetchServices()
      } else {
        addToast('Failed to delete service', 'error')
      }
    } catch {
      addToast('An error occurred while deleting', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const idx = services.findIndex((s) => s.id === id)
    if (
      (direction === 'up' && idx === 0) ||
      (direction === 'down' && idx === services.length - 1)
    )
      return

    const newServices = [...services]
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    ;[newServices[idx], newServices[swapIdx]] = [newServices[swapIdx], newServices[idx]]

    // Update sortOrder locally
    const reordered = newServices.map((s, i) => ({ ...s, sortOrder: i }))
    setServices(reordered)

    try {
      await fetch('/api/admin/services/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: reordered.map((s) => ({ id: s.id, sortOrder: s.sortOrder })),
        }),
      })
    } catch {
      // Silently handle — optimistic update already applied
    }
  }

  const toggleVisibility = async (service: Service) => {
    const updated = { ...service, isVisible: !service.isVisible }
    setServices((prev) =>
      prev.map((s) => (s.id === service.id ? updated : s))
    )
    try {
      await fetch(`/api/admin/services/${service.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: !service.isVisible }),
      })
    } catch {
      // Revert on error
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? service : s))
      )
    }
  }

  const toggleFeatured = async (service: Service) => {
    const updated = { ...service, isFeatured: !service.isFeatured }
    setServices((prev) =>
      prev.map((s) => (s.id === service.id ? updated : s))
    )
    try {
      await fetch(`/api/admin/services/${service.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: !service.isFeatured }),
      })
    } catch {
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? service : s))
      )
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-white rounded-xl border border-gray-200 animate-pulse" />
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
          <h1 className="text-2xl font-bold text-[#1c1917]">Services</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage your service offerings ({services.length} total)
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {/* Services List */}
      <div className="space-y-2">
        {services.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <p className="text-sm text-[#78716c]">No services yet. Add your first service.</p>
          </div>
        ) : (
          services.map((service, idx) => (
            <div
              key={service.id}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-4 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Drag handle + reorder */}
              <div className="flex flex-col items-center gap-0.5 text-gray-300">
                <GripVertical className="h-4 w-4" />
                <div className="flex flex-col">
                  <button
                    onClick={() => handleReorder(service.id, 'up')}
                    disabled={idx === 0}
                    className="p-0.5 hover:text-[#1a3c0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleReorder(service.id, 'down')}
                    disabled={idx === services.length - 1}
                    className="p-0.5 hover:text-[#1a3c0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-[#1c1917] truncate">
                    {service.title}
                  </h3>
                  <span className="text-xs text-[#78716c] bg-gray-100 rounded px-2 py-0.5">
                    /{service.slug}
                  </span>
                </div>
                <p className="text-xs text-[#78716c] mt-0.5 truncate max-w-md">
                  {service.shortDesc}
                </p>
              </div>

              {/* Toggles */}
              <button
                onClick={() => toggleFeatured(service)}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  service.isFeatured
                    ? 'text-[#c5a55a] bg-[#c5a55a]/10'
                    : 'text-gray-300 hover:text-[#c5a55a] hover:bg-[#c5a55a]/5'
                }`}
                title={service.isFeatured ? 'Featured' : 'Not featured'}
              >
                <Star className="h-4 w-4" fill={service.isFeatured ? 'currentColor' : 'none'} />
              </button>

              <button
                onClick={() => toggleVisibility(service)}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  service.isVisible
                    ? 'text-[#1a3c0a] bg-[#1a3c0a]/5'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                title={service.isVisible ? 'Visible' : 'Hidden'}
              >
                {service.isVisible ? (
                  <Eye className="h-4 w-4" />
                ) : (
                  <EyeOff className="h-4 w-4" />
                )}
              </button>

              {/* Actions */}
              <button
                onClick={() => openEditModal(service)}
                className="p-2 rounded-lg text-gray-400 hover:text-[#1a3c0a] hover:bg-[#1a3c0a]/5 transition-colors cursor-pointer"
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => setDeleteId(service.id)}
                className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Service' : 'Add Service'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Title *
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('title', { required: 'Title is required' })}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Slug
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('slug', { required: 'Slug is required' })}
              />
              {errors.slug && (
                <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Short Description *
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
              {...register('shortDesc', { required: 'Short description is required' })}
            />
            {errors.shortDesc && (
              <p className="mt-1 text-sm text-red-600">{errors.shortDesc.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Full Description
            </label>
            <textarea
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
              {...register('fullDesc')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Icon Name
              </label>
              <input
                type="text"
                placeholder="e.g. Paintbrush, Hammer, Leaf"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('iconName')}
              />
              <p className="mt-1 text-xs text-[#78716c]">Lucide icon name</p>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Image URL
              </label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('imageUrl')}
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-[#1a3c0a] focus:ring-[#1a3c0a]"
                {...register('isVisible')}
              />
              <span className="text-sm font-medium text-[#44403c]">Visible</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-[#c5a55a] focus:ring-[#c5a55a]"
                {...register('isFeatured')}
              />
              <span className="text-sm font-medium text-[#44403c]">Featured</span>
            </label>
          </div>

          {/* Actions */}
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
              {saving ? 'Saving...' : editingId ? 'Update Service' : 'Create Service'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Service"
        description="This will permanently remove this service. This action cannot be undone."
        confirmLabel="Delete Service"
        loading={deleting}
      />
    </div>
  )
}
