'use client'

import { useEffect, useState, useRef } from 'react'
import { useToast } from '@/components/ui/toast'
import { Upload, Trash2, Loader2, ImageIcon, Copy, Check, Search } from 'lucide-react'
import Image from 'next/image'

interface MediaFile {
  id: string
  fileName: string
  fileUrl: string
  fileType: string
  fileSize: number | null
  altText: string | null
  category: string | null
  createdAt: string
}

const CATEGORIES = ['all', 'hero', 'services', 'portfolio', 'about', 'general']

function formatSize(bytes: number | null) {
  if (!bytes) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function AdminMediaPage() {
  const { addToast } = useToast()
  const [files, setFiles] = useState<MediaFile[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [altText, setAltText] = useState('')
  const [category, setCategory] = useState('general')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/admin/media')
      .then((r) => r.json())
      .then(setFiles)
      .catch(() => addToast('Failed to load media', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('altText', altText)
    formData.append('category', category)

    try {
      const res = await fetch('/api/admin/media', { method: 'POST', body: formData })
      if (res.ok) {
        const newFile = await res.json()
        setFiles((prev) => [newFile, ...prev])
        setAltText('')
        addToast('File uploaded successfully', 'success')
      } else {
        addToast('Upload failed', 'error')
      }
    } catch {
      addToast('Upload error', 'error')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this file?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/media/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setFiles((prev) => prev.filter((f) => f.id !== id))
        addToast('File deleted', 'success')
      } else {
        addToast('Delete failed', 'error')
      }
    } catch {
      addToast('Delete error', 'error')
    } finally {
      setDeleting(null)
    }
  }

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url)
    setCopied(id)
    addToast('URL copied to clipboard', 'success')
    setTimeout(() => setCopied(null), 2000)
  }

  const filtered = files.filter((f) => {
    if (filter !== 'all' && f.category !== filter) return false
    if (search && !f.fileName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917] flex items-center gap-2">
          <ImageIcon className="h-6 w-6" /> Media Library
        </h1>
        <p className="text-sm text-[#78716c] mt-1">
          Upload and manage images for your website. Use the copied URL in any image field.
        </p>
      </div>

      {/* Upload section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="font-semibold text-[#1c1917] mb-4">Upload New Image</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Alt Text</label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe the image"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
            >
              {CATEGORIES.filter((c) => c !== 'all').map((c) => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-[#44403c]">File</label>
            <div className="flex gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                disabled={uploading}
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#1a3c0a] file:px-3 file:py-1 file:text-sm file:font-semibold file:text-white hover:file:bg-[#0f2605] file:cursor-pointer"
              />
              {uploading && <Loader2 className="h-5 w-5 animate-spin text-[#1a3c0a] self-center" />}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="w-full rounded-lg border border-gray-300 pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                filter === c
                  ? 'bg-[#1a3c0a] text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">No media files found</p>
          <p className="text-sm text-gray-400 mt-1">Upload your first image above</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((file) => (
            <div key={file.id} className="group relative bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="relative aspect-square bg-gray-100">
                {file.fileType.startsWith('image/') ? (
                  <Image
                    src={file.fileUrl}
                    alt={file.altText || file.fileName}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <ImageIcon className="h-12 w-12 text-gray-300" />
                  </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => copyUrl(file.fileUrl, file.id)}
                    className="rounded-lg bg-white/90 p-2 text-gray-700 hover:bg-white transition-colors cursor-pointer"
                    title="Copy URL"
                  >
                    {copied === file.id ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(file.id)}
                    disabled={deleting === file.id}
                    className="rounded-lg bg-red-500/90 p-2 text-white hover:bg-red-600 transition-colors cursor-pointer disabled:opacity-50"
                    title="Delete"
                  >
                    {deleting === file.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-[#1c1917] truncate">{file.fileName}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-[#78716c]">{formatSize(file.fileSize)}</span>
                  {file.category && (
                    <span className="text-xs bg-gray-100 text-gray-600 rounded px-1.5 py-0.5">{file.category}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
