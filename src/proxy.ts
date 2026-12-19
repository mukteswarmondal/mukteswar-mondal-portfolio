import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

const ADMIN_PUBLIC_PATHS = new Set([
  '/admin/login',
  '/admin/forgot-password',
  '/admin/reset-password',
]);

function applySecurityHeaders(response: NextResponse, isAdminRoute: boolean) {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  response.headers.set('X-XSS-Protection', '1; mode=block');

  const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin
    : '';

  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    `img-src 'self' data: blob: https: ${supabaseHost}`.trim(),
    `connect-src 'self' ${supabaseHost} https://www.google-analytics.com https://www.googletagmanager.com https://www.clarity.ms`.trim(),
    "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ];

  response.headers.set('Content-Security-Policy', cspDirectives.join('; '));

  if (isAdminRoute) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith('/admin');
  const isAdminApi = pathname.startsWith('/api/admin');

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if ((isAdminRoute && !ADMIN_PUBLIC_PATHS.has(pathname)) || isAdminApi) {
      if (!user) {
        if (isAdminApi) {
          return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const loginUrl = new URL('/admin/login', request.url);
        loginUrl.searchParams.set('next', pathname);
        const redirectResponse = NextResponse.redirect(loginUrl);
        applySecurityHeaders(redirectResponse, true);
        return redirectResponse;
      }
    }

    if (pathname === '/admin/login' && user) {
      const dashUrl = new URL('/admin/dashboard', request.url);
      const redirectResponse = NextResponse.redirect(dashUrl);
      applySecurityHeaders(redirectResponse, true);
      return redirectResponse;
    }
  } else if ((isAdminRoute && !ADMIN_PUBLIC_PATHS.has(pathname)) || isAdminApi) {
    // When Supabase credentials are not configured, never bypass admin authentication
    if (isAdminApi) {
      return NextResponse.json({ error: 'Authentication service not configured' }, { status: 503 });
    }
    const loginUrl = new URL('/admin/login', request.url);
    const redirectResponse = NextResponse.redirect(loginUrl);
    applySecurityHeaders(redirectResponse, true);
    return redirectResponse;
  }

  applySecurityHeaders(response, isAdminRoute);
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2)$).*)',
  ],
};
