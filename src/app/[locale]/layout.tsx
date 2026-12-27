import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { localeMeta, type Locale } from '@/i18n/locales';
import { inter, spaceGrotesk } from '@/lib/fonts';
import { site } from '@/config/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { themeInitScript } from '@/lib/theme';
import { CookieConsent } from '@/components/consent/CookieConsent';
import { JsonLd } from '@/components/seo/JsonLd';
import { localBusiness, organization, website } from '@/lib/jsonld';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'landing' });
  return {
    metadataBase: new URL(site.url),
    title: { template: `%s | ${site.name}`, default: site.name },
    description: t('intro'),
    applicationName: site.name,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#f7f5ef',
  colorScheme: 'light dark',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const meta = localeMeta[locale as Locale];
  const t = await getTranslations({ locale });

  return (
    <html
      lang={meta.hreflang}
      dir={meta.dir}
      data-theme="light"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {meta.scriptFont && <link rel="stylesheet" href={meta.scriptFont} precedence="default" />}
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only-focusable bg-accent text-accent-ink fixed start-4 top-3 z-[60] rounded-full px-4 py-2 text-sm font-semibold no-underline"
        >
          {t('common.skipToContent')}
        </a>
        <NextIntlClientProvider locale={locale} messages={null}>
          <Header locale={locale} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
            <CookieConsent
              labels={{
                title: t('consent.title'),
                body: t('consent.body'),
                accept: t('consent.accept'),
                reject: t('consent.reject'),
              }}
            />
          )}
        </NextIntlClientProvider>
        <JsonLd
          data={[
            organization(t('landing.intro')),
            website(locale),
            ...site.offices.map((o) => localBusiness(o, t(`offices.${o.id}`))),
          ]}
        />
      </body>
    </html>
  );
}
