import { site, socialLinks, type Office } from '@/config/site';
import { localeMeta, type Locale } from '@/i18n/locales';
import { localeUrl } from './seo';

/**
 * Schema.org builders. Fields that are still placeholders (null in config/site.ts) are omitted,
 * never filled with dummy values.
 */
type Json = Record<string, unknown>;

const compact = <T extends Json>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  ) as T;

export const orgId = `${site.url}/#organization`;

function postalAddress(office: Office) {
  const a = office.address;
  if (!a.street && !a.city) return undefined;
  return compact({
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.city,
    postalCode: a.postalCode,
    addressRegion: a.region,
    addressCountry: office.countryCode,
  });
}

export function organization(description: string): Json {
  const hq = site.offices.find((o) => o.hq);
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/brand/ioclay-logo.png`,
    description,
    foundingDate: site.foundingYear ? String(site.foundingYear) : null,
    email: site.email,
    telephone: site.phone,
    address: hq ? postalAddress(hq) : null,
    sameAs: socialLinks().map((s) => s.href),
    areaServed: 'Worldwide',
  });
}

export function website(locale: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: localeMeta[locale as Locale]?.hreflang ?? locale,
    publisher: { '@id': orgId },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${localeUrl(locale, '/search')}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function localBusiness(office: Office, name: string): Json | null {
  const address = postalAddress(office);
  if (!address) return null;
  return compact({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#office-${office.id}`,
    name: `${site.name}, ${name}`,
    parentOrganization: { '@id': orgId },
    url: site.url,
    image: `${site.url}/brand/ioclay-logo.png`,
    address,
    telephone: office.phone,
    email: office.email,
  });
}

export function breadcrumbList(items: { name: string; url: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function service(params: { name: string; description: string; url: string; category: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: params.url,
    serviceType: params.category,
    provider: { '@id': orgId },
    areaServed: 'Worldwide',
  };
}

export function faqPage(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function article(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  locale: string;
  image: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: params.url,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author: { '@type': 'Person', name: params.author },
    publisher: { '@id': orgId },
    inLanguage: localeMeta[params.locale as Locale]?.hreflang ?? params.locale,
    image: params.image,
  };
}

export function jobPosting(params: {
  title: string;
  description: string;
  datePosted: string;
  validThrough?: string;
  employmentType: string;
  remote: boolean;
  url: string;
}): Json {
  const hq = site.offices.find((o) => o.hq);
  return compact({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: params.title,
    description: params.description,
    datePosted: params.datePosted,
    validThrough: params.validThrough,
    employmentType: params.employmentType,
    hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: site.url, logo: `${site.url}/brand/ioclay-logo.png` },
    jobLocation: hq ? { '@type': 'Place', address: postalAddress(hq) ?? { '@type': 'PostalAddress', addressCountry: hq.countryCode } } : null,
    jobLocationType: params.remote ? 'TELECOMMUTE' : null,
    url: params.url,
    directApply: true,
  });
}
