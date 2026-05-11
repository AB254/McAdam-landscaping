import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isOnAdminLogin = pathname === '/admin/login'
  const isOnAdmin = pathname.startsWith('/admin')

  const sessionToken =
    request.cookies.get('authjs.session-token')?.value ||
    request.cookies.get('__Secure-authjs.session-token')?.value

  if (isOnAdmin && !isOnAdminLogin && !sessionToken) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  if (isOnAdminLogin && sessionToken) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
