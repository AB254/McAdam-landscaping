'use client'

import { useEffect, useState } from 'react'
import { useToast } from '@/components/ui/toast'
import { Briefcase, Trash2, Loader2, Eye, ChevronDown, ChevronUp } from 'lucide-react'

interface CareerApp {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string | null
  city: string | null
  state: string | null
  zipCode: string | null
  departments: string[]
  hasDriversLicense: boolean
  hasCDL: boolean
  liftCapacity: string | null
  languages: string | null
  previousExperience: string | null
  otherSkills: string | null
  availability: string | null
  status: string
  notes: string | null
  createdAt: string
}

const STATUS_OPTIONS = ['new', 'reviewed', 'contacted', 'hired', 'rejected']
const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-50 text-blue-700',
  reviewed: 'bg-yellow-50 text-yellow-700',
  contacted: 'bg-purple-50 text-purple-700',
  hired: 'bg-green-50 text-green-700',
  rejected: 'bg-red-50 text-red-700',
}

export default function AdminCareersPage() {
  const { addToast } = useToast()
  const [apps, setApps] = useState<CareerApp[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/careers')
      .then(r => r.json())
      .then(setApps)
      .catch(() => addToast('Failed to load applications', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleStatus = async (id: string, status: string) => {
    setUpdating(id)
    try {
      const res = await fetch(`/api/admin/careers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        setApps(prev => prev.map(a => a.id === id ? { ...a, status } : a))
        addToast('Status updated', 'success')
      }
    } catch { addToast('Update failed', 'error') }
    finally { setUpdating(null) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this application?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/careers/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setApps(prev => prev.filter(a => a.id !== id))
        addToast('Application deleted', 'success')
      }
    } catch { addToast('Delete failed', 'error') }
    finally { setDeleting(null) }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white rounded-xl border border-gray-200 animate-pulse" />)}
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917] flex items-center gap-2">
          <Briefcase className="h-6 w-6" /> Career Applications
        </h1>
        <p className="text-sm text-[#78716c] mt-1">{apps.length} application{apps.length !== 1 ? 's' : ''}</p>
      </div>

      {apps.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Briefcase className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">No career applications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map(app => (
            <div key={app.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-5 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#1c1917]">{app.firstName} {app.lastName}</h3>
                    <span className={`text-xs rounded-full px-2 py-0.5 font-medium capitalize ${STATUS_COLORS[app.status] || 'bg-gray-100 text-gray-500'}`}>
                      {app.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#78716c]">{app.email} &middot; {app.phone}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(app.departments as string[]).map(d => (
                      <span key={d} className="text-xs bg-[#1a3c0a]/5 text-[#1a3c0a] rounded px-2 py-0.5">{d}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={app.status}
                    onChange={e => handleStatus(app.id, e.target.value)}
                    disabled={updating === app.id}
                    className="text-xs rounded-lg border border-gray-300 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40"
                  >
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => setExpanded(expanded === app.id ? null : app.id)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 cursor-pointer">
                    {expanded === app.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <button onClick={() => handleDelete(app.id)} disabled={deleting === app.id} className="rounded-lg p-2 text-red-500 hover:bg-red-50 cursor-pointer disabled:opacity-50">
                    {deleting === app.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {expanded === app.id && (
                <div className="border-t border-gray-100 p-5 bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {app.address && <div><span className="font-medium text-[#44403c]">Address:</span> <span className="text-[#78716c]">{app.address}, {app.city}, {app.state} {app.zipCode}</span></div>}
                  <div><span className="font-medium text-[#44403c]">Driver&apos;s License:</span> <span className="text-[#78716c]">{app.hasDriversLicense ? 'Yes' : 'No'}</span></div>
                  <div><span className="font-medium text-[#44403c]">CDL:</span> <span className="text-[#78716c]">{app.hasCDL ? 'Yes' : 'No'}</span></div>
                  {app.liftCapacity && <div><span className="font-medium text-[#44403c]">Lift Capacity:</span> <span className="text-[#78716c]">{app.liftCapacity}</span></div>}
                  {app.languages && <div><span className="font-medium text-[#44403c]">Languages:</span> <span className="text-[#78716c]">{app.languages}</span></div>}
                  {app.availability && <div><span className="font-medium text-[#44403c]">Availability:</span> <span className="text-[#78716c]">{app.availability}</span></div>}
                  {app.previousExperience && <div className="md:col-span-2"><span className="font-medium text-[#44403c]">Previous Experience:</span><p className="text-[#78716c] mt-1 whitespace-pre-wrap">{app.previousExperience}</p></div>}
                  {app.otherSkills && <div className="md:col-span-2"><span className="font-medium text-[#44403c]">Other Skills:</span><p className="text-[#78716c] mt-1 whitespace-pre-wrap">{app.otherSkills}</p></div>}
                  <div className="md:col-span-2 text-xs text-gray-400">Applied {new Date(app.createdAt).toLocaleDateString()}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
