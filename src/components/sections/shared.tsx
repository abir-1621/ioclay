import { getFormatter, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Placeholder, Section, TestimonialCard } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/ui/primitives';
import { testimonials } from '@/content/testimonials';
import { site } from '@/config/site';
import { getAuthor } from '@/content/authors';
import { routes } from '@/lib/nav';
import type { ArticleMeta, CaseStudyMeta } from '@/lib/content';

const steps = ['discover', 'design', 'build', 'scale'] as const;

export async function ProcessSteps({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'process' });
  return (
    <ol className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step} className="relative flex flex-col bg-bg p-6 sm:p-8">
          <span className="font-mono text-xs text-muted">
            {t('step', { number: i + 1 })}
            <span aria-hidden="true" className="ms-2 text-accent-text">
              {(i + 1).toString(2).padStart(3, '0')}
            </span>
          </span>
          <h3 className="mt-6 text-2xl">{t(`${step}.title`)}</h3>
          <p className="mt-3 text-muted">{t(`${step}.body`)}</p>
          <p className="mt-auto pt-6 text-sm font-medium text-fg">
            <Icon name="clock" size={16} className="me-2 inline-block align-[-3px] text-muted" />
            {t(`${step}.duration`)}
          </p>
        </li>
      ))}
    </ol>
  );
}

export async function CaseStudyCard({ study, locale }: { study: CaseStudyMeta; locale: string }) {
  const t = await getTranslations({ locale, namespace: 'work.labels' });
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8">
      <p className="eyebrow mb-4">{study.sector}</p>
      <h3 className="text-xl">
        <Link
          href={routes.caseStudy(study.slug)}
          className="text-fg no-underline after:absolute after:inset-0 after:content-[''] hover:text-fg"
        >
          {study.title}
        </Link>
      </h3>
      <dl className="mt-6 space-y-4 text-sm">
        {(['problem', 'approach', 'result'] as const).map((k) => (
          <div key={k}>
            <dt className="font-medium text-fg">{t(k)}</dt>
            <dd className="mt-1 text-muted">{study[k]}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-accent-text">
        {t('readCase')}
        <Icon name="arrowRight" size={18} />
      </span>
    </article>
  );
}

/** Placeholder card used until approved case studies exist */
export async function CaseStudySlot({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'work.labels' });
  return (
    <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-dashed border-line-strong p-6 sm:p-8">
      <Placeholder label="case study: client or anonymised sector" className="self-start" />
      <dl className="mt-6 space-y-4 text-sm">
        {(['problem', 'approach', 'result'] as const).map((k) => (
          <div key={k}>
            <dt className="font-medium text-fg">{t(k)}</dt>
            <dd className="mt-1">
              <Placeholder label={k === 'result' ? 'measurable result' : k} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export async function ArticleCard({ article, locale }: { article: ArticleMeta; locale: string }) {
  const t = await getTranslations({ locale, namespace: 'insights' });
  const format = await getFormatter({ locale });
  const author = getAuthor(article.author);
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8">
      <p className="eyebrow mb-4">{t(`categories.${article.category}`)}</p>
      <h3 className="text-xl">
        <Link
          href={routes.article(article.slug)}
          className="text-fg no-underline after:absolute after:inset-0 after:content-[''] hover:text-fg"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 text-muted">{article.description}</p>
      <p className="mt-auto pt-6 text-sm text-muted">
        <time dateTime={article.date}>{format.dateTime(new Date(article.date), 'article')}</time>
        <span aria-hidden="true">{' · '}</span>
        {t('labels.readingTime', { minutes: article.readingMinutes })}
        {author && <span className="sr-only">{`, ${t('labels.by', { author: author.name })}`}</span>}
        {article.draft && <span className="ms-2 text-warning">{t('labels.draft')}</span>}
      </p>
    </article>
  );
}

export async function TestimonialsSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const items = testimonials.length
    ? testimonials
    : Array.from({ length: 3 }, () => ({ quote: null, name: null, role: null, company: null, photo: null }));
  return (
    <Section id="testimonials" eyebrow={t('home.testimonials.eyebrow')} title={t('home.testimonials.title')}>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <TestimonialCard key={i} {...item} label={t('testimonial.quoteLabel')} />
        ))}
      </div>
    </Section>
  );
}

/** Final call to action: book a call if a booking link is configured, otherwise the contact page */
export async function BookCallBand({
  locale,
  title,
  body,
  id = 'final-cta',
}: {
  locale: string;
  title?: string;
  body?: string;
  id?: string;
}) {
  const t = await getTranslations({ locale });
  return (
    <CtaBand
      id={id}
      title={title ?? t('home.finalCta.title')}
      body={body ?? t('home.finalCta.body')}
      actions={
        <>
          {site.bookingUrl ? (
            <ButtonAnchor href={site.bookingUrl} newTabLabel={t('common.opensInNewTab')}>
              {t('home.finalCta.primary')}
            </ButtonAnchor>
          ) : (
            <ButtonLink href={routes.contact} icon="arrowRight">
              {t('home.finalCta.primary')}
            </ButtonLink>
          )}
          <ButtonLink href={routes.contact} variant="secondary">
            {t('home.finalCta.secondary')}
          </ButtonLink>
        </>
      }
    />
  );
}
