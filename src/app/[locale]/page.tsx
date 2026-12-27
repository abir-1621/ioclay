import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeHero } from '@/components/hero/HomeHero';
import { Card, LogoGrid, Placeholder, Reveal, Section, StatBlock } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import {
  ArticleCard,
  BookCallBand,
  CaseStudyCard,
  CaseStudySlot,
  ProcessSteps,
  TestimonialsSection,
} from '@/components/sections/shared';
import { certifications, clientLogos } from '@/content/testimonials';
import { site } from '@/config/site';
import { getArticles, getCaseStudies } from '@/lib/content';
import { routes } from '@/lib/nav';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/i18n/locales';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.meta' });
  return pageMetadata({
    locale,
    path: '/',
    title: `ioclay | ${t('title')}`,
    description: t('description'),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const format = await getFormatter({ locale });
  const [studies, articles] = await Promise.all([
    getCaseStudies(locale as Locale),
    getArticles(locale as Locale),
  ]);
  const featured = studies.filter((s) => s.featured).slice(0, 3);
  const pillars = [
    { key: 'ai', href: routes.pillar('ai-for-business'), bits: '01' },
    { key: 'automation', href: routes.pillar('automation'), bits: '10' },
    { key: 'startups', href: routes.startups, bits: '11' },
  ] as const;
  const why = ['engineering', 'timezones', 'pricing', 'security'] as const;
  const stats = [
    { value: site.stats.projectsDelivered, label: t('home.numbers.projects') },
    { value: site.stats.countriesServed, label: t('home.numbers.countries') },
    { value: site.stats.teamSize, label: t('home.numbers.team') },
    {
      value: site.stats.avgEngagementMonths,
      label: t('home.numbers.engagement'),
      render: (n: number) => t('home.numbers.months', { count: n }),
    },
  ];

  return (
    <>
      <HomeHero locale={locale} />

      {/* 2. Trust bar */}
      <section aria-labelledby="trust-title" className="border-b border-line py-12">
        <div className="container-page">
          <h2 id="trust-title" className="mb-6 text-center text-sm font-medium text-muted">
            {t('home.trust.title')}
          </h2>
          <LogoGrid logos={clientLogos} count={6} />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-muted">{t('home.trust.certifications')}</span>
            {certifications.length ? (
              certifications.map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.src} src={c.src} alt={c.alt} className="h-10 w-auto" loading="lazy" />
              ))
            ) : (
              <>
                <Placeholder label="certification" />
                <Placeholder label="partner badge" />
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3. Three pillars */}
      <Section id="pillars" eyebrow={t('home.pillars.eyebrow')} title={t('home.pillars.title')} lede={t('home.pillars.lede')}>
        <Reveal className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <Card
              key={p.key}
              href={p.href}
              eyebrow={<span className="font-mono">{p.bits}</span>}
              title={t(`home.pillars.${p.key}.title`)}
              body={t(`home.pillars.${p.key}.outcome`)}
              footer={t(`home.pillars.${p.key}.cta`)}
            />
          ))}
        </Reveal>
      </Section>

      {/* 4. How we work */}
      <Section
        id="process"
        eyebrow={t('home.process.eyebrow')}
        title={t('home.process.title')}
        lede={t('home.process.lede')}
        className="border-y border-line bg-surface"
      >
        <Reveal>
          <ProcessSteps locale={locale} />
        </Reveal>
      </Section>

      {/* 5. Selected work */}
      <Section
        id="work"
        eyebrow={t('home.work.eyebrow')}
        title={t('home.work.title')}
        lede={t('home.work.lede')}
        actions={
          <ButtonLink href={routes.work} variant="secondary" size="md" icon="arrowRight">
            {t('home.work.cta')}
          </ButtonLink>
        }
      >
        <Reveal className="grid gap-6 md:grid-cols-3">
          {featured.length
            ? featured.map((s) => <CaseStudyCard key={s.slug} study={s} locale={locale} />)
            : [0, 1, 2].map((i) => <CaseStudySlot key={i} locale={locale} />)}
        </Reveal>
      </Section>

      {/* 6. Numbers */}
      <Section id="numbers" eyebrow={t('home.numbers.eyebrow')} title={t('home.numbers.title')} className="border-y border-line bg-surface">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatBlock
              key={s.label}
              label={s.label}
              value={s.value === null ? null : s.render ? s.render(s.value) : format.number(s.value)}
            />
          ))}
        </dl>
      </Section>

      {/* 7. Why ioclay */}
      <Section id="why" eyebrow={t('home.why.eyebrow')} title={t('home.why.title')}>
        <Reveal className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {why.map((k, i) => (
            <div key={k} className="flex gap-5">
              <span aria-hidden="true" className="font-mono text-sm text-accent-text">
                {i.toString(2).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl">{t(`home.why.${k}.title`)}</h3>
                <p className="mt-2 text-muted">{t(`home.why.${k}.body`)}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* 8. Startup band */}
      <section aria-labelledby="startup-band-title" className="py-6">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-accent px-6 py-14 text-accent-ink sm:px-12 sm:py-16">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em]">{t('home.startupBand.eyebrow')}</p>
                <h2 id="startup-band-title" className="text-4xl">
                  {t('home.startupBand.title')}
                </h2>
                <p className="mt-4 max-w-2xl text-lg opacity-90">{t('home.startupBand.body')}</p>
              </div>
              <div className="lg:col-span-4 lg:text-end">
                <Link
                  href={routes.startups}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-ink px-6 font-semibold text-accent no-underline transition-transform hover:-translate-y-px hover:text-accent focus-visible:outline-accent-ink"
                >
                  {t('home.startupBand.cta')}
                  <Icon name="arrowRight" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <TestimonialsSection locale={locale} />

      {/* 10. Latest insights */}
      <Section
        id="insights"
        eyebrow={t('home.insights.eyebrow')}
        title={t('home.insights.title')}
        actions={
          articles.length ? (
            <ButtonLink href={routes.insights} variant="secondary" size="md" icon="arrowRight">
              {t('home.insights.cta')}
            </ButtonLink>
          ) : undefined
        }
        className="border-t border-line"
      >
        {articles.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="max-w-2xl text-muted">{t('home.insights.empty')}</p>
        )}
      </Section>

      {/* 11. Final CTA */}
      <BookCallBand locale={locale} />
    </>
  );
}
