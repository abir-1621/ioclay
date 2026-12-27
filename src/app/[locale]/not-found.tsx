import { getLocale, getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/Button';
import { routes } from '@/lib/nav';

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'errors.notFound' });
  const tn = await getTranslations({ locale, namespace: 'nav' });
  const links = [
    { href: routes.services, label: tn('services') },
    { href: routes.startups, label: tn('startups') },
    { href: routes.work, label: tn('work') },
    { href: routes.insights, label: tn('insights') },
  ];
  return (
    <section className="bg-dots border-b border-line">
      <div className="container-page py-24 sm:py-32">
        <p className="font-mono text-sm text-accent-text" aria-hidden="true">
          {'0110 0100 → '}
          {t('code')}
        </p>
        <h1 className="mt-6 max-w-3xl text-5xl">{t('title')}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{t('body')}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" icon="arrowRight">
            {t('home')}
          </ButtonLink>
          <ButtonLink href={routes.contact} variant="secondary">
            {t('contact')}
          </ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <ButtonLink href={l.href} variant="ghost" size="md">
                {l.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
