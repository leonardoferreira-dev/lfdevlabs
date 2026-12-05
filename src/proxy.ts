import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { routing } from '@/i18n/routing';
import { mainNav } from '@/utils/site';

const handleI18n = createMiddleware(routing);

const sectionPattern = new RegExp(
  `^/(?:(en|pt-BR)/)?(${mainNav.map((item) => item.id).join('|')})/?$`,
);

export default function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(sectionPattern);

  if (match) {
    const locale = match[1];
    const section = match[2];
    const destination = request.nextUrl.clone();
    destination.pathname = locale === 'pt-BR' ? '/pt-BR' : '/';
    destination.hash = section;
    return NextResponse.redirect(destination, 308);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};
