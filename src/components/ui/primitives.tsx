import type { ComponentProps, ElementType, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Icon } from './Icon';

/* ── Placeholder ────────────────────────────────────────────────────────────
   Visible marker for content that must be supplied before launch.
   Every usage is listed in PLACEHOLDERS.md. Text stays in English on purpose:
   it is an internal marker, not site copy. */
export function Placeholder({
  label,
  className = '',
  as: Tag = 'span',
}: {
  label: string;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag
      data-placeholder={label}
      className={`inline-flex items-center justify-center rounded-md border border-dashed border-line-strong px-3 py-2 text-center font-mono text-xs text-muted ${className}`}
    >
      {`[PLACEHOLDER: ${label}]`}
    </Tag>
  );
}

/* ── Section ── */
export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  className = '',
  headingLevel = 2,
  align = 'start',
  actions,
  labelledBy,
}: {
  id?: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
  headingLevel?: 2 | 3;
  align?: 'start' | 'center';
  actions?: ReactNode;
  labelledBy?: string;
}) {
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const headingId = labelledBy ?? (id ? `${id}-title` : undefined);
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`py-16 sm:py-24 ${className}`}>
      <div className="container-page">
        {(eyebrow || title || lede) && (
          <header
            className={`mb-10 flex flex-col gap-4 sm:mb-14 ${align === 'center' ? 'items-center text-center' : ''} md:flex-row md:items-end md:justify-between`}
          >
            <div className={`max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}>
              {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
              {title && (
                <H id={headingId} className="text-3xl">
                  {title}
                </H>
              )}
              {lede && <p className="mt-4 max-w-2xl text-lg text-muted">{lede}</p>}
            </div>
            {actions && <div className="shrink-0">{actions}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/* ── Card ── */
export function Card({
  title,
  body,
  href,
  eyebrow,
  footer,
  headingLevel = 3,
  className = '',
  children,
}: {
  title: ReactNode;
  body?: ReactNode;
  href?: ComponentProps<typeof Link>['href'];
  eyebrow?: ReactNode;
  footer?: ReactNode;
  headingLevel?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
}) {
  const H = `h${headingLevel}` as 'h3';
  return (
    <article
      className={`group relative flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6 transition-colors duration-200 sm:p-8 ${href ? 'hover:border-line-strong focus-within:border-line-strong' : ''} ${className}`}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <H className="text-xl">
        {href ? (
          <Link
            href={href}
            className="text-fg no-underline after:absolute after:inset-0 after:rounded-[var(--radius-lg)] after:content-[''] hover:text-fg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </H>
      {body && <p className="mt-3 text-muted">{body}</p>}
      {children}
      {(footer || href) && (
        <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-accent-text">
          {footer}
          {href && (
            <Icon
              name="arrowRight"
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
            />
          )}
        </div>
      )}
    </article>
  );
}

/* ── Badge ── */
const badgeTones = {
  neutral: 'text-fg',
  accent: 'text-accent-text',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
  info: 'text-info',
} as const;

export function Badge({
  children,
  tone = 'neutral',
  dot = true,
}: {
  children: ReactNode;
  tone?: keyof typeof badgeTones;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-current/30 bg-current/10 px-2.5 py-1 text-xs font-medium ${badgeTones[tone]}`}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      <span className={tone === 'neutral' ? '' : ''}>{children}</span>
    </span>
  );
}

/* ── Chip (tech stack) ── */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-fg">
      {children}
    </span>
  );
}

/* ── StatBlock ── */
export function StatBlock({ value, label }: { value: ReactNode | null; label: string }) {
  return (
    <div className="flex flex-col border-t border-line pt-6">
      <dt className="order-2 mt-2 text-sm text-muted">{label}</dt>
      <dd className="order-1 font-display text-4xl font-semibold tracking-tight text-fg">
        {value ?? <Placeholder label="figure to be confirmed" className="text-[0.7rem]" />}
      </dd>
    </div>
  );
}

/* ── TestimonialCard ── */
export function TestimonialCard({
  quote,
  name,
  role,
  company,
  photo,
  label,
}: {
  quote: string | null;
  name: string | null;
  role: string | null;
  company: string | null;
  photo?: string | null;
  label: string;
}) {
  return (
    <figure className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6 sm:p-8">
      <span className="sr-only">{label}</span>
      <blockquote className="text-lg text-fg">
        {quote ? <p>{quote}</p> : <Placeholder label="client quote" className="w-full py-6" />}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-4 pt-8">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full border border-dashed border-line-strong font-mono text-[0.6rem] text-muted"
          >
            {'[ ]'}
          </span>
        )}
        <span className="flex flex-col text-sm">
          <span className="font-semibold text-fg">{name ?? <Placeholder label="name" className="px-1.5 py-0.5" />}</span>
          <span className="mt-1 text-muted">
            {role && company ? `${role}, ${company}` : <Placeholder label="role, company" className="px-1.5 py-0.5" />}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ── LogoGrid ── */
export function LogoGrid({ logos, count = 6 }: { logos?: { src: string; alt: string }[]; count?: number }) {
  const items = logos?.length ? logos : null;
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
      {items
        ? items.map((logo) => (
            <li key={logo.src} className="grid h-24 place-items-center bg-bg p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo.src} alt={logo.alt} className="max-h-8 w-auto opacity-80" loading="lazy" />
            </li>
          ))
        : Array.from({ length: count }, (_, i) => (
            <li key={i} className="grid h-24 place-items-center bg-bg p-4">
              <Placeholder label="client logo" className="border-none" />
            </li>
          ))}
    </ul>
  );
}

/* ── CtaBand ── */
export function CtaBand({
  title,
  body,
  actions,
  id = 'cta',
}: {
  title: ReactNode;
  body?: ReactNode;
  actions: ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="py-16 sm:py-24">
      <div className="container-page">
        <div className="bg-dots relative overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface px-6 py-14 sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-accent opacity-15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 id={`${id}-title`} className="text-4xl">
              {title}
            </h2>
            {body && <p className="mt-5 text-lg text-muted">{body}</p>}
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Accordion (native <details>: works without JavaScript) ── */
export function Accordion({ items, name }: { items: { q: string; a: string }[]; name?: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} name={name} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-start text-lg font-medium text-fg marker:hidden hover:text-accent-text [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <Icon
              name="plus"
              className="text-muted transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <div className="pb-6 pe-10 text-muted">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ── Reveal: CSS scroll-driven fade-in. Zero JavaScript; content is always visible
   where scroll-timelines are unsupported or reduced motion is requested. ── */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

/* ── PageHero for inner pages ── */
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
  breadcrumbs,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  breadcrumbs?: ReactNode;
}) {
  return (
    <section className="bg-dots relative border-b border-line">
      <div className="container-page pb-16 pt-10 sm:pb-24 sm:pt-14">
        {breadcrumbs}
        <div className="mt-10 max-w-4xl sm:mt-16">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-5xl">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{lede}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
