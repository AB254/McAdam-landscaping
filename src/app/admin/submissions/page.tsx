'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import { useToast } from '@/components/ui/toast'
import {
  Loader2,
  Inbox,
  Search,
  Download,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
} from 'lucide-react'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface Submission {
  id: string
  name: string
  email: string
  phone: string | null
  serviceInterest: string | null
  propertyType: string | null
  message: string
  preferredContact: string | null
  status: string
  notes: string | null
  createdAt: string
}

const STATUS_OPTIONS = ['new', 'read', 'replied', 'archived'] as const

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  read: 'bg-yellow-100 text-yellow-700',
  replied: 'bg-green-100 text-green-700',
  archived: 'bg-gray-100 text-gray-600',
}

/* ------------------------------------------------------------------
   Submissions Admin Page
   ------------------------------------------------------------------ */

export default function AdminSubmissionsPage() {
  const { addToast } = useToast()
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)

  const fetchSubmissions = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/submissions')
      if (res.ok) {
        const data = await res.json()
        setSubmissions(data)
      }
    } catch {
      // Placeholder data when API is not yet available
      setSubmissions([
        {
          id: '1',
          name: 'John Smith',
          email: 'john.smith@example.com',
          phone: '(708) 555-1234',
          serviceInterest: 'Landscape Design',
          propertyType: 'Residential',
          message:
            'We recently purchased a home in Oak Park and are looking to completely redesign the front and back yards. We want a low-maintenance design with native plants.',
          preferredContact: 'email',
          status: 'new',
          notes: null,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Sarah Johnson',
          email: 'sarah.j@example.com',
          phone: '(312) 555-5678',
          serviceInterest: 'Hardscaping',
          propertyType: 'Residential',
          message:
            'Interested in getting a quote for a new paver patio with a built-in fire pit area.',
          preferredContact: 'phone',
          status: 'read',
          notes: null,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: '3',
          name: 'Mike Williams',
          email: 'mike.w@example.com',
          phone: null,
          serviceInterest: 'Lawn Maintenance',
          propertyType: 'Commercial',
          message:
            'Looking for a reliable lawn maintenance service for our office building. Need weekly mowing and seasonal clean-ups.',
          preferredContact: 'email',
          status: 'replied',
          notes: 'Sent estimate for commercial maintenance package.',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
        },
        {
          id: '4',
          name: 'Emily Davis',
          email: 'emily.d@example.com',
          phone: '(630) 555-9012',
          serviceInterest: 'Garden Center',
          propertyType: 'Residential',
          message:
            'Do you carry Japanese maples? Looking for specific varieties for a zen garden project.',
          preferredContact: 'email',
          status: 'archived',
          notes: 'Referred to garden center team.',
          createdAt: new Date(Date.now() - 604800000).toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSubmissions()
  }, [fetchSubmissions])

  const filteredSubmissions = useMemo(() => {
    if (!searchQuery.trim()) return submissions
    const q = searchQuery.toLowerCase()
    return submissions.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        (s.serviceInterest && s.serviceInterest.toLowerCase().includes(q)) ||
        s.message.toLowerCase().includes(q)
    )
  }, [submissions, searchQuery])

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingStatus(id)
    const prev = submissions.find((s) => s.id === id)
    setSubmissions((list) =>
      list.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    )
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (res.ok) {
        addToast(`Status updated to "${newStatus}"`, 'success')
      } else {
        addToast('Failed to update status', 'error')
        if (prev) setSubmissions((list) => list.map((s) => (s.id === id ? prev : s)))
      }
    } catch {
      addToast('An error occurred', 'error')
      if (prev) setSubmissions((list) => list.map((s) => (s.id === id ? prev : s)))
    } finally {
      setUpdatingStatus(null)
    }
  }

  const exportCSV = () => {
    const headers = [
      'Date',
      'Name',
      'Email',
      'Phone',
      'Service Interest',
      'Property Type',
      'Message',
      'Status',
    ]
    const rows = filteredSubmissions.map((s) => [
      formatDate(s.createdAt),
      s.name,
      s.email,
      s.phone || '',
      s.serviceInterest || '',
      s.propertyType || '',
      `"${s.message.replace(/"/g, '""')}"`,
      s.status,
    ])

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `submissions-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
    addToast('CSV exported successfully', 'success')
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-16 bg-white rounded-xl border border-gray-200 animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917]">Submissions</h1>
          <p className="text-sm text-[#78716c] mt-1">
            Contact form submissions ({submissions.length} total)
          </p>
        </div>
        <button
          onClick={exportCSV}
          disabled={filteredSubmissions.length === 0}
          className="inline-flex items-center gap-2 rounded-lg border border-[#c5a55a] bg-[#c5a55a]/5 px-4 py-2.5 text-sm font-semibold text-[#c5a55a] shadow-sm transition-all hover:bg-[#c5a55a]/10 disabled:opacity-50 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name, email, service, or message..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
        />
      </div>

      {/* Submissions Table */}
      {filteredSubmissions.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
          <Inbox className="h-10 w-10 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-[#78716c]">
            {searchQuery
              ? 'No submissions match your search.'
              : 'No submissions yet.'}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[120px_1fr_1fr_160px_100px_80px] gap-4 px-5 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-[#78716c] uppercase tracking-wider">
            <span>Date</span>
            <span>Name</span>
            <span>Email</span>
            <span>Service Interest</span>
            <span>Status</span>
            <span></span>
          </div>

          {/* Table Rows */}
          {filteredSubmissions.map((submission) => {
            const isExpanded = expandedId === submission.id
            return (
              <div
                key={submission.id}
                className="border-b border-gray-100 last:border-b-0"
              >
                {/* Row */}
                <div
                  className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr_160px_100px_80px] gap-2 md:gap-4 px-5 py-4 items-center hover:bg-gray-50/50 transition-colors cursor-pointer"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : submission.id)
                  }
                >
                  <span className="text-xs text-[#78716c] flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 md:hidden" />
                    {formatDate(submission.createdAt)}
                  </span>
                  <span className="text-sm font-medium text-[#1c1917] truncate">
                    {submission.name}
                  </span>
                  <span className="text-sm text-[#44403c] truncate">
                    {submission.email}
                  </span>
                  <span className="text-sm text-[#78716c] truncate">
                    {submission.serviceInterest || '--'}
                  </span>
                  <span>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        STATUS_COLORS[submission.status] || STATUS_COLORS.new
                      }`}
                    >
                      {submission.status}
                    </span>
                  </span>
                  <span className="flex items-center justify-end">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    )}
                  </span>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 pb-5 bg-gray-50/50">
                    <div className="rounded-lg border border-gray-200 bg-white p-4 space-y-4">
                      {/* Contact info row */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-2 text-sm text-[#44403c]">
                          <Mail className="h-4 w-4 text-[#78716c]" />
                          <a
                            href={`mailto:${submission.email}`}
                            className="hover:text-[#1a3c0a] hover:underline"
                          >
                            {submission.email}
                          </a>
                        </div>
                        {submission.phone && (
                          <div className="flex items-center gap-2 text-sm text-[#44403c]">
                            <Phone className="h-4 w-4 text-[#78716c]" />
                            <a
                              href={`tel:${submission.phone}`}
                              className="hover:text-[#1a3c0a] hover:underline"
                            >
                              {submission.phone}
                            </a>
                          </div>
                        )}
                        {submission.propertyType && (
                          <div className="text-sm text-[#44403c]">
                            <span className="text-[#78716c]">Property: </span>
                            {submission.propertyType}
                          </div>
                        )}
                      </div>

                      {submission.preferredContact && (
                        <p className="text-sm text-[#44403c]">
                          <span className="text-[#78716c]">
                            Preferred contact:{' '}
                          </span>
                          <span className="capitalize">
                            {submission.preferredContact}
                          </span>
                        </p>
                      )}

                      {/* Message */}
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-semibold text-[#78716c] uppercase tracking-wider mb-1.5">
                          <MessageSquare className="h-3.5 w-3.5" />
                          Message
                        </label>
                        <p className="text-sm text-[#44403c] whitespace-pre-wrap bg-gray-50 p-3 rounded-lg border border-gray-100">
                          {submission.message}
                        </p>
                      </div>

                      {submission.notes && (
                        <p className="text-sm text-[#78716c]">
                          <span className="font-semibold">Notes: </span>
                          {submission.notes}
                        </p>
                      )}

                      {/* Status Update */}
                      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                        <label className="text-sm font-medium text-[#44403c]">
                          Update Status:
                        </label>
                        <select
                          value={submission.status}
                          onChange={(e) =>
                            handleStatusChange(submission.id, e.target.value)
                          }
                          disabled={updatingStatus === submission.id}
                          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm capitalize focus:outline-none focus:ring-2 focus:ring-[#1a3c0a]/40 focus:border-[#1a3c0a]"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        {updatingStatus === submission.id && (
                          <Loader2 className="h-4 w-4 animate-spin text-[#1a3c0a]" />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
