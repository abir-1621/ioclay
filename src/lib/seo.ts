import type { Metadata } from 'next';
import { site } from '@/config/site';
import { localeMeta, locales, type Locale } from '@/i18n/locales';

/** Absolute URL for a locale-less path ('/', '/services', ...) in a given locale */
export function localeUrl(locale: string, path = '/') {
  const clean = path === '/' ? '' : path;
  return `${site.url}/${locale}${clean}`;
}

/** hreflang map for every locale plus x-default (the un-prefixed URL, which negotiates language) */
export function languageAlternates(path = '/', available: readonly Locale[] = locales) {
  const languages: Record<string, string> = {};
  for (const l of available) languages[localeMeta[l].hreflang] = localeUrl(l, path);
  languages['x-default'] = `${site.url}${path === '/' ? '' : path}` || site.url;
  if (path === '/') languages['x-default'] = `${site.url}/`;
  return languages;
}

export function ogImageUrl(params: { title: string; eyebrow?: string; locale: string }) {
  const q = new URLSearchParams({ title: params.title, locale: params.locale });
  if (params.eyebrow) q.set('eyebrow', params.eyebrow);
  return `${site.url}/api/og?${q.toString()}`;
}

/**
 * Metadata for a page: unique localized title/description, self-referencing canonical,
 * hreflang alternates, Open Graph and Twitter cards with a generated image.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  eyebrow,
  absoluteTitle = false,
  noindex = false,
  type = 'website',
  publishedTime,
  authors,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  eyebrow?: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
}): Metadata {
  const meta = localeMeta[locale as Locale] ?? localeMeta.en;
  const url = localeUrl(locale, path);
  const image = ogImageUrl({ title, eyebrow, locale });
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: meta.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      ...(type === 'article' && publishedTime ? { publishedTime, authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
