import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from './locales';

/**
 * Locale-prefixed routes for every language (/en, /de, /ar, ...).
 * "/" is redirected by the proxy using, in order: the NEXT_LOCALE cookie (a manual choice),
 * then the Accept-Language header, then the default locale.
 *
 * URL slugs stay in English for launch. Once native reviewers sign off, localized
 * pathnames can be added here via `pathnames` without touching page code.
 */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: true,
  localeCookie: {
    name: 'NEXT_LOCALE',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  },
});
