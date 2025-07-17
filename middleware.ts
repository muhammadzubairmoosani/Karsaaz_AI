import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // Check if the path starts with /dashboard
  if (path.startsWith('/dashboard')) {
    // Get the auth token from cookies
    const authToken = request.cookies.get('auth_token')?.value;

    // If no auth token, redirect to home page
    if (!authToken) {
      console.log('🔒 Middleware: No auth token found, redirecting to home');
      return NextResponse.redirect(new URL('/', request.url));
    }

    // If auth token exists, allow the request to continue
    console.log('✅ Middleware: Auth token found, allowing access to dashboard');
    return NextResponse.next();
  }

  // For all other routes, allow access
  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}; 