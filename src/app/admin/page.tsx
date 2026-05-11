'use client'

import { useEffect, useState } from 'react'
import {
  Wrench,
  FolderOpen,
  Inbox,
  MessageSquare,
  TrendingUp,
  Clock,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

/* ------------------------------------------------------------------
   Types
   ------------------------------------------------------------------ */

interface StatCard {
  label: string
  value: number
  icon: React.ReactNode
  href: string
  color: string
  bgColor: string
}

interface RecentSubmission {
  id: string
  name: string
  email: string
  serviceInterest: string
  status: string
  createdAt: string
}

/* ------------------------------------------------------------------
   Dashboard page
   ------------------------------------------------------------------ */

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalServices: 0,
    totalProjects: 0,
    newSubmissions: 0,
    totalTestimonials: 0,
  })
  const [recentSubmissions, setRecentSubmissions] = useState<RecentSubmission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch('/api/admin/dashboard')
        if (res.ok) {
          const data = await res.json()
          setStats(data.stats)
          setRecentSubmissions(data.recentSubmissions || [])
        }
      } catch {
        // Use placeholder data if API not ready
        setStats({
          totalServices: 8,
          totalProjects: 24,
          newSubmissions: 3,
          totalTestimonials: 12,
        })
        setRecentSubmissions([
          {
            id: '1',
            name: 'John Smith',
            email: 'john@example.com',
            serviceInterest: 'Landscape Design',
            status: 'new',
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            name: 'Sarah Johnson',
            email: 'sarah@example.com',
            serviceInterest: 'Hardscaping',
            status: 'read',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: '3',
            name: 'Mike Williams',
            email: 'mike@example.com',
            serviceInterest: 'Lawn Maintenance',
            status: 'replied',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
          },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchDashboard()
  }, [])

  const statCards: StatCard[] = [
    {
      label: 'Total Services',
      value: stats.totalServices,
      icon: <Wrench className="h-6 w-6" />,
      href: '/admin/services',
      color: 'text-[#1a3c0a]',
      bgColor: 'bg-[#1a3c0a]/10',
    },
    {
      label: 'Total Projects',
      value: stats.totalProjects,
      icon: <FolderOpen className="h-6 w-6" />,
      href: '/admin/portfolio',
      color: 'text-[#c5a55a]',
      bgColor: 'bg-[#c5a55a]/10',
    },
    {
      label: 'New Submissions',
      value: stats.newSubmissions,
      icon: <Inbox className="h-6 w-6" />,
      href: '/admin/submissions',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Total Testimonials',
      value: stats.totalTestimonials,
      icon: <MessageSquare className="h-6 w-6" />,
      href: '/admin/testimonials',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ]

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      new: 'bg-blue-100 text-blue-700',
      read: 'bg-yellow-100 text-yellow-700',
      replied: 'bg-green-100 text-green-700',
      archived: 'bg-gray-100 text-gray-600',
    }
    return styles[status] || styles.new
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-white rounded-xl border border-gray-200 animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-white rounded-xl border border-gray-200 animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1c1917]">Dashboard</h1>
        <p className="text-sm text-[#78716c] mt-1">
          Welcome back. Here is an overview of your site.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <div className={`rounded-lg p-3 ${card.bgColor} ${card.color}`}>
              {card.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#78716c]">{card.label}</p>
              <p className="text-2xl font-bold text-[#1c1917] mt-0.5 flex items-center gap-2">
                {card.value}
                <TrendingUp className="h-4 w-4 text-[#4a7c28] opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Submissions */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#78716c]" />
            <h2 className="text-lg font-semibold text-[#1c1917]">
              Recent Submissions
            </h2>
          </div>
          <Link
            href="/admin/submissions"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#1a3c0a] hover:underline"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentSubmissions.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-[#78716c]">
            No submissions yet.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentSubmissions.map((sub) => (
              <div
                key={sub.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1c1917] truncate">
                    {sub.name}
                  </p>
                  <p className="text-xs text-[#78716c] truncate">{sub.email}</p>
                </div>
                <div className="hidden sm:block text-sm text-[#78716c] truncate max-w-[200px]">
                  {sub.serviceInterest || 'General inquiry'}
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusBadge(sub.status)}`}
                >
                  {sub.status}
                </span>
                <span className="text-xs text-[#78716c] whitespace-nowrap">
                  {new Date(sub.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
