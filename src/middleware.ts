import { NextRequest, NextResponse } from 'next/server';
import { verifyTokenEdge } from './lib/auth-edge';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // السماح بـ API routes بدون حماية أو تحقق
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Public routes that don't need protection
  const publicRoutes = ['/', '/activate'];

  // Check if route is public
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // Get token from cookie or header
  let token = request.cookies.get('token')?.value;
  if (!token) {
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }

  // Verify token
  const payload = verifyTokenEdge(token || '');
  if (!token || !payload) {
    return NextResponse.redirect(new URL('/activate', request.url));
  }

  // Check section access for video routes
  if (pathname.startsWith('/revision/')) {
    const parts = pathname.split('/');
    const section = parts[2];

    if (section && !payload.sections.includes(section)) {
      return NextResponse.redirect(new URL('/activate', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/revision/:path*',
    '/lab/:path*',
    '/profile/:path*'
  ]
};
