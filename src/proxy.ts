import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// فقط بررسی خوش‌بینانه وجود کوکی؛ اعتبارسنجی واقعی نشست در API ها و اکشن‌های سرور انجام می‌شود
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    if (!request.cookies.has('hoonarban_admin')) {
      return NextResponse.redirect(new URL('/admin-login', request.url));
    }
  }

  // پنل هنرمند: بدون ورود به صفحه ورود هنرمند هدایت می‌شود (صفحه ورود باز است)
  if ((pathname === '/artist' || pathname.startsWith('/artist/')) && pathname !== '/artist/login') {
    if (!request.cookies.has('hoonarban_user')) {
      return NextResponse.redirect(new URL('/artist/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/artist', '/artist/:path*'],
};
