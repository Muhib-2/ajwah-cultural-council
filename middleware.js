import createMiddleware from 'next-intl/middleware';
import { routing } from './src/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match:
  //   1. All locale-prefixed paths  (/en/..., /ar/...)
  //   2. The root path (/) so next-intl can redirect to /en
  //   3. Everything else EXCEPT /admin, _next internals, api routes, and static files
  matcher: [
    '/(ar|en)/:path*',
    '/((?!admin|_next|_vercel|api|.*\\..*).*)'
  ]
};
