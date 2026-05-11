'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { SessionProvider } from 'next-auth/react'
import { ToastProvider } from '@/components/ui/toast'
import {
  LayoutDashboard,
  Image,
  BarChart3,
  Wrench,
  BookOpen,
  FolderOpen,
  MessageSquare,
  Flower2,
  MapPin,
  Megaphone,
  Phone,
  PanelBottom,
  Inbox,
  FileText,
  ImageIcon,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  Trees,
  ChevronRight,
  Briefcase,
  Newspaper,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/* ------------------------------------------------------------------
   Nav items config
   ------------------------------------------------------------------ */

interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  roles?: string[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Hero Section', href: '/admin/hero', icon: Image, roles: ['admin'] },
  { label: 'Social Proof', href: '/admin/social-proof', icon: BarChart3, roles: ['admin'] },
  { label: 'Services', href: '/admin/services', icon: Wrench, roles: ['admin'] },
  { label: 'About', href: '/admin/about', icon: BookOpen, roles: ['admin'] },
  { label: 'Portfolio', href: '/admin/portfolio', icon: FolderOpen, roles: ['admin'] },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  { label: 'Garden Center', href: '/admin/garden-center', icon: Flower2, roles: ['admin'] },
  { label: 'Service Areas', href: '/admin/service-areas', icon: MapPin, roles: ['admin'] },
  { label: 'CTA Banner', href: '/admin/cta-banner', icon: Megaphone, roles: ['admin'] },
  { label: 'Contact Info', href: '/admin/contact-info', icon: Phone },
  { label: 'Footer', href: '/admin/footer', icon: PanelBottom, roles: ['admin'] },
  { label: 'Submissions', href: '/admin/submissions', icon: Inbox },
  { label: 'Careers', href: '/admin/careers', icon: Briefcase },
  { label: 'News', href: '/admin/news', icon: Newspaper },
  { label: 'Blog', href: '/admin/blog', icon: FileText, roles: ['admin'] },
  { label: 'Media', href: '/admin/media', icon: ImageIcon, roles: ['admin'] },
  { label: 'SEO', href: '/admin/seo', icon: Search, roles: ['admin'] },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
]

/* ------------------------------------------------------------------
   Sidebar + Layout (inner, needs session)
   ------------------------------------------------------------------ */

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Don't show layout on login page
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  const userRole = (session?.user as any)?.role || 'staff'
  const adminOnlyPrefixes = navItems
    .filter((item) => item.roles && !item.roles.includes(userRole))
    .map((item) => item.href)

  const isRestrictedRoute = adminOnlyPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + '/')
  )

  if (isRestrictedRoute) {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-50">
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>
            <p className="text-gray-500 mb-4">You don&apos;t have permission to view this page.</p>
            <Link href="/admin" className="text-[#1a3c0a] hover:underline font-medium">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[#1a3c0a] text-white
          transform transition-transform duration-200 ease-in-out
          lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo area */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#c5a55a]/20">
              <Trees className="h-5 w-5 text-[#c5a55a]" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">McAdam Admin</span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-white/70 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5 scrollbar-thin">
          {navItems
            .filter((item) => {
              if (!item.roles) return true
              const userRole = (session?.user as any)?.role || 'staff'
              return item.roles.includes(userRole)
            })
            .map((item) => {
            const active = isActive(item.href)
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium
                  transition-all duration-150
                  ${
                    active
                      ? 'bg-white/15 text-white shadow-sm'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
                {active && (
                  <ChevronRight className="ml-auto h-4 w-4 text-white/50" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* User info */}
        <div className="border-t border-white/10 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#c5a55a]/30 text-sm font-bold text-[#c5a55a] uppercase">
              {session?.user?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {session?.user?.name || 'Admin'}
              </p>
              <p className="text-xs text-white/50 truncate">
                {session?.user?.email || ''}
              </p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="rounded-lg p-2 text-white/50 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="flex items-center gap-4 border-b border-gray-200 bg-white px-4 py-3 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <Link
            href="/"
            target="_blank"
            className="text-sm text-[#1a3c0a] hover:underline font-medium"
          >
            View Site
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------
   Outer wrapper with SessionProvider + ToastProvider
   ------------------------------------------------------------------ */

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <ToastProvider>
        <AdminLayoutInner>{children}</AdminLayoutInner>
      </ToastProvider>
    </SessionProvider>
  )
}
