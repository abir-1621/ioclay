import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Wordmark } from '@/components/brand/Wordmark';
import { Placeholder } from '@/components/ui/primitives';
import { CookieSettingsButton } from '@/components/consent/CookieConsent';
import { LocalTime } from '@/components/ui/LocalTime';
import { legalDocs, pillars, startupTracks } from '@/content/catalog';
import { site, socialLinks } from '@/config/site';
import { routes } from '@/lib/nav';
import { LanguageSwitcher } from './LanguageSwitcher';
import { NewsletterForm } from './NewsletterForm';

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const year = new Date().getFullYear();
  const socials = socialLinks();

  const columns = [
    {
      title: t('footer.services'),
      links: [
        ...pillars.map((p) => ({ label: t(`nav.${p.key}`), href: routes.pillar(p.slug) })),
        { label: t('nav.industries'), href: routes.industries },
        { label: t('nav.servicesOverview'), href: routes.services },
      ],
    },
    {
      title: t('footer.startups'),
      links: [
        { label: t('nav.startups'), href: routes.startups },
        ...startupTracks.map((tr) => ({ label: t(`startups.tracks.${tr.key}.name`), href: routes.track(tr.slug) })),
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('nav.about'), href: routes.about },
        { label: t('nav.work'), href: routes.work },
        { label: t('nav.insights'), href: routes.insights },
        { label: t('nav.careers'), href: routes.careers },
        { label: t('nav.contact'), href: routes.contact },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block text-fg no-underline hover:text-fg">
              <Wordmark className="h-8 w-auto" title={`ioclay, ${t('common.home')}`} />
            </Link>
            <p className="mt-4 font-display text-lg text-fg">{t('footer.tagline')}</p>
            <p className="mt-2 max-w-sm text-sm text-muted">{t('footer.summary')}</p>

            <div className="mt-8 max-w-sm">
              <h2 className="text-base">{t('footer.newsletter.title')}</h2>
              <p className="mt-1 text-sm text-muted">{t('footer.newsletter.description')}</p>
              <NewsletterForm
                labels={{
                  emailLabel: t('footer.newsletter.emailLabel'),
                  submit: t('footer.newsletter.submit'),
                  success: t('footer.newsletter.success'),
                  error: t('footer.newsletter.error'),
                  invalid: t('footer.newsletter.invalid'),
                  privacy: t('footer.newsletter.privacy'),
                  honeypot: t('contact.form.honeypot'),
                }}
              />
            </div>
          </div>

          <nav aria-label={t('nav.primary')} className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-fg">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-muted no-underline hover:text-fg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="space-y-8 lg:col-span-3">
            <div>
              <h2 className="text-sm font-semibold text-fg">{t('footer.offices')}</h2>
              <ul className="mt-4 space-y-4">
                {site.offices.map((office) => (
                  <li key={office.id} className="text-sm">
                    <p className="text-fg">
                      {t(`offices.${office.id}`)}
                      {office.hq && <span className="ms-2 text-xs text-muted">{t('offices.hq')}</span>}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-muted">
                      <span>{t('contact.offices.localTime', { city: t(`offices.${office.id}City`) })}</span>
                      <LocalTime timeZone={office.timeZone} locale={locale} />
                    </p>
                    {!office.address.street && <Placeholder label="office address" className="mt-2" />}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-fg">{t('footer.follow')}</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {socials.length ? (
                  socials.map((s) => (
                    <li key={s.network}>
                      <a href={s.href} rel="me noopener noreferrer" target="_blank" className="text-sm text-muted hover:text-fg">
                        {s.network}
                      </a>
                    </li>
                  ))
                ) : (
                  <li>
                    <Placeholder label="social profiles" />
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h2 className="sr-only">{t('common.language')}</h2>
              <LanguageSwitcher label={t('common.language')} align="start" placement="up" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>{t('footer.rights', { year })}</p>
          <nav aria-label={t('footer.legal')}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalDocs.map((doc) => (
                <li key={doc}>
                  <Link href={routes.legal(doc)} className="text-muted no-underline hover:text-fg">
                    {t(`legal.${doc}.title`)}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton label={t('footer.cookieSettings')} />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
