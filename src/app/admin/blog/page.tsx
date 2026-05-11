'use client'

import { useEffect, useState } from 'react'
import { useToast } from '@/components/ui/toast'
import { Plus, Trash2, Loader2, FileText, Save, Eye, EyeOff, X } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  coverImage: string | null
  category: string | null
  isPublished: boolean
  publishedAt: string | null
  createdAt: string
}

interface PostForm {
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  category: string
  isPublished: boolean
}

const EMPTY_FORM: PostForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  category: '',
  isPublished: false,
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function AdminBlogPage() {
  const { addToast } = useToast()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<PostForm>(EMPTY_FORM)

  useEffect(() => {
    fetch('/api/admin/blog')
      .then((r) => r.json())
      .then(setPosts)
      .catch(() => addToast('Failed to load posts', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const updateField = (field: keyof PostForm, value: string | boolean) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value }
      if (field === 'title' && !editing) {
        updated.slug = slugify(value as string)
      }
      return updated
    })
  }

  const handleSave = async () => {
    if (!form.title || !form.slug || !form.content) {
      addToast('Title, slug, and content are required', 'error')
      return
    }
    setSaving(true)
    try {
      const url = editing ? `/api/admin/blog/${editing}` : '/api/admin/blog'
      const method = editing ? 'PUT' : 'POST'
      const body = {
        ...form,
        publishedAt: form.isPublished ? new Date().toISOString() : null,
      }
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        const saved = await res.json()
        if (editing) {
          setPosts((prev) => prev.map((p) => (p.id === editing ? saved : p)))
        } else {
          setPosts((prev) => [saved, ...prev])
        }
        setShowForm(false)
        setEditing(null)
        setForm(EMPTY_FORM)
        addToast(editing ? 'Post updated' : 'Post created', 'success')
      } else {
        addToast('Failed to save', 'error')
      }
    } catch {
      addToast('An error occurred', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (post: BlogPost) => {
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || '',
      content: post.content,
      coverImage: post.coverImage || '',
      category: post.category || '',
      isPublished: post.isPublished,
    })
    setEditing(post.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== id))
        addToast('Post deleted', 'success')
      } else {
        addToast('Delete failed', 'error')
      }
    } catch {
      addToast('Delete error', 'error')
    } finally {
      setDeleting(null)
    }
  }

  const inputClass = 'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]'

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-white rounded-xl border border-gray-200 animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917] flex items-center gap-2">
            <FileText className="h-6 w-6" /> Blog Posts
          </h1>
          <p className="text-sm text-[#78716c] mt-1">{posts.length} post{posts.length !== 1 ? 's' : ''}</p>
        </div>
        {!showForm && (
          <button
            onClick={() => { setForm(EMPTY_FORM); setEditing(null); setShowForm(true) }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f2605] cursor-pointer"
          >
            <Plus className="h-4 w-4" /> New Post
          </button>
        )}
      </div>

      {/* Editor */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-[#1c1917]">{editing ? 'Edit Post' : 'New Post'}</h2>
            <button
              onClick={() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM) }}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Title *</label>
                <input type="text" value={form.title} onChange={(e) => updateField('title', e.target.value)} placeholder="Post title" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Slug *</label>
                <input type="text" value={form.slug} onChange={(e) => updateField('slug', e.target.value)} placeholder="post-url-slug" className={inputClass} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Category</label>
                <input type="text" value={form.category} onChange={(e) => updateField('category', e.target.value)} placeholder="e.g. Tips, News" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Cover Image URL</label>
                <input type="text" value={form.coverImage} onChange={(e) => updateField('coverImage', e.target.value)} placeholder="/uploads/cover.jpg" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Excerpt</label>
              <textarea rows={2} value={form.excerpt} onChange={(e) => updateField('excerpt', e.target.value)} placeholder="Short summary..." className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Content *</label>
              <textarea rows={10} value={form.content} onChange={(e) => updateField('content', e.target.value)} placeholder="Write your blog post content here..." className={inputClass} />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateField('isPublished', !form.isPublished)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer transition-colors ${
                  form.isPublished ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-200'
                }`}
              >
                {form.isPublished ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {form.isPublished ? 'Published' : 'Draft'}
              </button>
            </div>
          </div>
          <div className="flex justify-end px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving...' : editing ? 'Update Post' : 'Create Post'}
            </button>
          </div>
        </div>
      )}

      {/* Posts list */}
      {posts.length === 0 && !showForm ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <FileText className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">No blog posts yet</p>
          <p className="text-sm text-gray-400 mt-1">Create your first post to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[#1c1917] truncate">{post.title}</h3>
                  <span className={`shrink-0 text-xs rounded-full px-2 py-0.5 font-medium ${
                    post.isPublished ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {post.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-sm text-[#78716c] truncate">{post.excerpt || post.content.substring(0, 100)}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  {post.category && <span className="text-xs bg-gray-100 rounded px-2 py-0.5 text-gray-600">{post.category}</span>}
                  <span className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(post)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#1a3c0a] bg-[#1a3c0a]/5 hover:bg-[#1a3c0a]/10 cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  disabled={deleting === post.id}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50 cursor-pointer disabled:opacity-50"
                >
                  {deleting === post.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
