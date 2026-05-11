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
  MapPin,
  FolderOpen,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface Project {
  id: string
  title: string
  slug: string
  category: string
  location: string | null
  description: string | null
  beforeImage: string | null
  afterImage: string | null
  isFeatured: boolean
  isVisible: boolean
  sortOrder: number
}

interface ProjectFormData {
  title: string
  slug: string
  category: string
  location: string
  description: string
  beforeImage: string
  afterImage: string
  isFeatured: boolean
  isVisible: boolean
}

const categories = [
  'Residential',
  'Commercial',
  'Municipal',
  'Hardscaping',
  'Softscaping',
  'Outdoor Living',
  'Water Features',
  'Seasonal',
]

/* ------------------------------------------------------------------
   Portfolio Admin Page
   ------------------------------------------------------------------ */

export default function AdminPortfolioPage() {
  const { addToast } = useToast()
  const [projects, setProjects] = useState<Project[]>([])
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
  } = useForm<ProjectFormData>()

  const titleValue = watch('title')

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/portfolio')
      if (res.ok) {
        const data = await res.json()
        setProjects(data)
      }
    } catch {
      setProjects([
        {
          id: '1',
          title: 'Modern Patio Retreat',
          slug: 'modern-patio-retreat',
          category: 'Outdoor Living',
          location: 'Oak Park, IL',
          description: 'A complete backyard transformation featuring a custom paver patio with integrated fire pit.',
          beforeImage: null,
          afterImage: null,
          isFeatured: true,
          isVisible: true,
          sortOrder: 0,
        },
        {
          id: '2',
          title: 'Commercial Campus Landscaping',
          slug: 'commercial-campus-landscaping',
          category: 'Commercial',
          location: 'Riverside, IL',
          description: 'Full landscape redesign for a corporate office campus.',
          beforeImage: null,
          afterImage: null,
          isFeatured: false,
          isVisible: true,
          sortOrder: 1,
        },
        {
          id: '3',
          title: 'Heritage Garden Restoration',
          slug: 'heritage-garden-restoration',
          category: 'Residential',
          location: 'Forest Park, IL',
          description: 'Restoring a historic garden with period-appropriate plantings and stone pathways.',
          beforeImage: null,
          afterImage: null,
          isFeatured: true,
          isVisible: true,
          sortOrder: 2,
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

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
      category: 'Residential',
      location: '',
      description: '',
      beforeImage: '',
      afterImage: '',
      isFeatured: false,
      isVisible: true,
    })
    setModalOpen(true)
  }

  const openEditModal = (p: Project) => {
    setEditingId(p.id)
    reset({
      title: p.title,
      slug: p.slug,
      category: p.category,
      location: p.location || '',
      description: p.description || '',
      beforeImage: p.beforeImage || '',
      afterImage: p.afterImage || '',
      isFeatured: p.isFeatured,
      isVisible: p.isVisible,
    })
    setModalOpen(true)
  }

  const onSubmit = async (data: ProjectFormData) => {
    setSaving(true)
    try {
      const url = editingId
        ? `/api/admin/portfolio/${editingId}`
        : '/api/admin/portfolio'
      const method = editingId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        addToast(
          editingId ? 'Project updated' : 'Project created',
          'success'
        )
        setModalOpen(false)
        fetchProjects()
      } else {
        addToast('Failed to save project', 'error')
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
      const res = await fetch(`/api/admin/portfolio/${deleteId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        addToast('Project deleted', 'success')
        setDeleteId(null)
        fetchProjects()
      } else {
        addToast('Failed to delete project', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const toggleFeatured = async (p: Project) => {
    const updated = { ...p, isFeatured: !p.isFeatured }
    setProjects((prev) => prev.map((x) => (x.id === p.id ? updated : x)))
    try {
      await fetch(`/api/admin/portfolio/${p.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: !p.isFeatured }),
      })
    } catch {
      setProjects((prev) => prev.map((x) => (x.id === p.id ? p : x)))
    }
  }

  const toggleVisibility = async (p: Project) => {
    const updated = { ...p, isVisible: !p.isVisible }
    setProjects((prev) => prev.map((x) => (x.id === p.id ? updated : x)))
    try {
      await fetch(`/api/admin/portfolio/${p.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: !p.isVisible }),
      })
    } catch {
      setProjects((prev) => prev.map((x) => (x.id === p.id ? p : x)))
    }
  }

  const categoryBadgeColor = (cat: string) => {
    const colors: Record<string, string> = {
      Residential: 'bg-green-100 text-green-700',
      Commercial: 'bg-blue-100 text-blue-700',
      Municipal: 'bg-purple-100 text-purple-700',
      Hardscaping: 'bg-amber-100 text-amber-700',
      Softscaping: 'bg-emerald-100 text-emerald-700',
      'Outdoor Living': 'bg-orange-100 text-orange-700',
      'Water Features': 'bg-cyan-100 text-cyan-700',
      Seasonal: 'bg-rose-100 text-rose-700',
    }
    return colors[cat] || 'bg-gray-100 text-gray-700'
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-white rounded-xl border border-gray-200 animate-pulse" />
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
          <h1 className="text-2xl font-bold text-[#1c1917]">Portfolio</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Manage your project showcase ({projects.length} projects)
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0f2605] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {/* Project Grid */}
      {projects.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
          <FolderOpen className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-[#78716c]">No projects yet. Add your first project.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="h-36 bg-gradient-to-br from-[#1a3c0a]/10 to-[#c5a55a]/10 flex items-center justify-center relative">
                {p.afterImage ? (
                  <img
                    src={p.afterImage}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FolderOpen className="h-10 w-10 text-[#1a3c0a]/20" />
                )}
                {/* Top badges */}
                <div className="absolute top-2 left-2 flex gap-1.5">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryBadgeColor(
                      p.category
                    )}`}
                  >
                    {p.category}
                  </span>
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={() => toggleFeatured(p)}
                    className={`p-1.5 rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
                      p.isFeatured
                        ? 'bg-[#c5a55a]/20 text-[#c5a55a]'
                        : 'bg-black/20 text-white/60 hover:text-[#c5a55a]'
                    }`}
                  >
                    <Star
                      className="h-4 w-4"
                      fill={p.isFeatured ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button
                    onClick={() => toggleVisibility(p)}
                    className={`p-1.5 rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
                      p.isVisible
                        ? 'bg-[#1a3c0a]/20 text-white'
                        : 'bg-black/20 text-white/40'
                    }`}
                  >
                    {p.isVisible ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-[#1c1917] truncate">
                  {p.title}
                </h3>
                {p.location && (
                  <p className="flex items-center gap-1 text-xs text-[#78716c] mt-1">
                    <MapPin className="h-3 w-3" />
                    {p.location}
                  </p>
                )}
                {p.description && (
                  <p className="text-xs text-[#78716c] mt-2 line-clamp-2">
                    {p.description}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => openEditModal(p)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#1a3c0a] bg-[#1a3c0a]/5 hover:bg-[#1a3c0a]/10 transition-colors cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteId(p.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Project' : 'Add Project'}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Category *
              </label>
              <select
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('category', { required: 'Category is required' })}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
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
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a] resize-y"
              {...register('description')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                Before Image URL
              </label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('beforeImage')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">
                After Image URL
              </label>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                {...register('afterImage')}
              />
            </div>
          </div>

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
              {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Project"
        description="This will permanently remove this project from your portfolio."
        confirmLabel="Delete Project"
        loading={deleting}
      />
    </div>
  )
}
