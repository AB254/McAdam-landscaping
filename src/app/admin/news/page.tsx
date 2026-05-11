'use client'

import { useEffect, useState, useRef } from 'react'
import { useToast } from '@/components/ui/toast'
import { Plus, Trash2, Loader2, Newspaper, Save, Eye, EyeOff, X, Upload, MessageSquare } from 'lucide-react'
import Image from 'next/image'

interface NewsPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  coverImage: string | null
  author: string
  isPublished: boolean
  publishedAt: string | null
  createdAt: string
  _count: { comments: number }
}

interface PostForm {
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  isPublished: boolean
  coverImageUrl: string
}

const EMPTY_FORM: PostForm = {
  title: '', slug: '', excerpt: '', content: '', author: 'McAdam Landscaping', isPublished: false, coverImageUrl: '',
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function AdminNewsPage() {
  const { addToast } = useToast()
  const [posts, setPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<PostForm>(EMPTY_FORM)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/admin/news')
      .then(r => r.json())
      .then(setPosts)
      .catch(() => addToast('Failed to load news', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const updateField = (field: keyof PostForm, value: string | boolean) => {
    setForm(prev => {
      const updated = { ...prev, [field]: value }
      if (field === 'title' && !editing) updated.slug = slugify(value as string)
      return updated
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCoverFile(file)
      setCoverPreview(URL.createObjectURL(file))
    }
  }

  const handleSave = async () => {
    if (!form.title || !form.slug || !form.content) {
      addToast('Title, slug, and content are required', 'error')
      return
    }
    setSaving(true)
    try {
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('slug', form.slug)
      formData.append('excerpt', form.excerpt)
      formData.append('content', form.content)
      formData.append('author', form.author)
      formData.append('isPublished', String(form.isPublished))
      formData.append('coverImageUrl', form.coverImageUrl)
      if (coverFile) formData.append('coverImage', coverFile)

      const url = editing ? `/api/admin/news/${editing}` : '/api/admin/news'
      const method = editing ? 'PUT' : 'POST'
      const res = await fetch(url, { method, body: formData })

      if (res.ok) {
        const saved = await res.json()
        if (editing) {
          setPosts(prev => prev.map(p => p.id === editing ? { ...saved, _count: p._count } : p))
        } else {
          setPosts(prev => [{ ...saved, _count: { comments: 0 } }, ...prev])
        }
        resetForm()
        addToast(editing ? 'Post updated' : 'Post created', 'success')
      } else {
        addToast('Failed to save', 'error')
      }
    } catch { addToast('An error occurred', 'error') }
    finally { setSaving(false) }
  }

  const resetForm = () => {
    setShowForm(false)
    setEditing(null)
    setForm(EMPTY_FORM)
    setCoverFile(null)
    setCoverPreview(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleEdit = (post: NewsPost) => {
    setForm({
      title: post.title, slug: post.slug, excerpt: post.excerpt || '', content: post.content,
      author: post.author, isPublished: post.isPublished, coverImageUrl: post.coverImage || '',
    })
    setCoverPreview(post.coverImage)
    setEditing(post.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this news post?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/news/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setPosts(prev => prev.filter(p => p.id !== id))
        addToast('Post deleted', 'success')
      }
    } catch { addToast('Delete error', 'error') }
    finally { setDeleting(null) }
  }

  const inputClass = 'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]'

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white rounded-xl border border-gray-200 animate-pulse" />)}
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917] flex items-center gap-2"><Newspaper className="h-6 w-6" /> News Posts</h1>
          <p className="text-sm text-[#78716c] mt-1">{posts.length} post{posts.length !== 1 ? 's' : ''}</p>
        </div>
        {!showForm && (
          <button onClick={() => { setForm(EMPTY_FORM); setEditing(null); setShowForm(true) }} className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0f2605] cursor-pointer">
            <Plus className="h-4 w-4" /> New Post
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-[#1c1917]">{editing ? 'Edit News Post' : 'New News Post'}</h2>
            <button onClick={resetForm} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 cursor-pointer"><X className="h-5 w-5" /></button>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Title *</label>
                <input type="text" value={form.title} onChange={e => updateField('title', e.target.value)} placeholder="News title" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Slug *</label>
                <input type="text" value={form.slug} onChange={e => updateField('slug', e.target.value)} placeholder="news-url-slug" className={inputClass} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Author</label>
                <input type="text" value={form.author} onChange={e => updateField('author', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Cover Image</label>
                <div className="flex gap-2">
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#1a3c0a] file:px-3 file:py-1 file:text-sm file:font-semibold file:text-white file:cursor-pointer" />
                </div>
                {coverPreview && (
                  <div className="mt-2 relative w-40 h-24 rounded-lg overflow-hidden border border-gray-200">
                    <Image src={coverPreview} alt="Preview" fill className="object-cover" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Excerpt</label>
              <textarea rows={2} value={form.excerpt} onChange={e => updateField('excerpt', e.target.value)} placeholder="Short summary..." className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Content *</label>
              <textarea rows={10} value={form.content} onChange={e => updateField('content', e.target.value)} placeholder="Write your news content..." className={inputClass} />
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => updateField('isPublished', !form.isPublished)} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer transition-colors ${form.isPublished ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-200'}`}>
                {form.isPublished ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {form.isPublished ? 'Published' : 'Draft'}
              </button>
            </div>
          </div>
          <div className="flex justify-end px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
            <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-[#1a3c0a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f2605] disabled:opacity-50 cursor-pointer">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving...' : editing ? 'Update Post' : 'Create Post'}
            </button>
          </div>
        </div>
      )}

      {posts.length === 0 && !showForm ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Newspaper className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">No news posts yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
              {post.coverImage && (
                <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                  <Image src={post.coverImage} alt="" fill className="object-cover" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[#1c1917] truncate">{post.title}</h3>
                  <span className={`shrink-0 text-xs rounded-full px-2 py-0.5 font-medium ${post.isPublished ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {post.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.author}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  {post._count.comments > 0 && (
                    <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" />{post._count.comments}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => handleEdit(post)} className="rounded-lg px-3 py-2 text-sm font-medium text-[#1a3c0a] bg-[#1a3c0a]/5 hover:bg-[#1a3c0a]/10 cursor-pointer">Edit</button>
                <button onClick={() => handleDelete(post.id)} disabled={deleting === post.id} className="rounded-lg p-2 text-red-500 hover:bg-red-50 cursor-pointer disabled:opacity-50">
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
