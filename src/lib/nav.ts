import { getTranslations } from 'next-intl/server';
import { pillars, services, startupTracks } from '@/content/catalog';
import type { NavData } from '@/components/layout/nav-types';

export const routes = {
  home: '/',
  services: '/services',
  pillar: (slug: string) => `/services/${slug}`,
  service: (pillar: string, slug: string) => `/services/${pillar}/${slug}`,
  startups: '/startups',
  track: (slug: string) => `/startups/${slug}`,
  industries: '/industries',
  industry: (slug: string) => `/industries/${slug}`,
  work: '/work',
  caseStudy: (slug: string) => `/work/${slug}`,
  insights: '/insights',
  article: (slug: string) => `/insights/${slug}`,
  category: (slug: string) => `/insights/category/${slug}`,
  author: (slug: string) => `/insights/author/${slug}`,
  about: '/about',
  careers: '/careers',
  role: (slug: string) => `/careers/${slug}`,
  contact: '/contact',
  search: '/search',
  legal: (doc: string) => `/legal/${doc}`,
} as const;

export async function getNavData(locale: string): Promise<NavData> {
  const t = await getTranslations({ locale });
  const columns = pillars.map((p) => ({
    title: t(`nav.${p.key}`),
    href: routes.pillar(p.slug),
    description: t(`nav.${p.key}Short`),
    items: services
      .filter((s) => s.pillar === p.slug)
      .map((s) => ({
        label: t(`services.items.${s.key}.name`),
        href: routes.service(p.slug, s.slug),
        summary: t(`services.items.${s.key}.summary`),
      })),
  }));
  columns.push({
    title: t('nav.startups'),
    href: routes.startups,
    description: t('nav.startupsShort'),
    items: startupTracks.map((tr) => ({
      label: t(`startups.tracks.${tr.key}.name`),
      href: routes.track(tr.slug),
      summary: t(`startups.tracks.${tr.key}.summary`),
    })),
  });

  return {
    servicesLabel: t('nav.services'),
    servicesOverview: { label: t('nav.servicesOverview'), href: routes.services, summary: t('services.index.lede') },
    columns: columns.slice(0, 2),
    links: [
      { label: t('nav.startups'), href: routes.startups },
      { label: t('nav.industries'), href: routes.industries },
      { label: t('nav.work'), href: routes.work },
      { label: t('nav.insights'), href: routes.insights },
      { label: t('nav.about'), href: routes.about },
      { label: t('nav.careers'), href: routes.careers },
      { label: t('nav.contact'), href: routes.contact },
    ],
    cta: { label: t('common.startProject'), href: routes.contact },
  };
}
