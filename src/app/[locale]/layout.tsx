import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { localeMeta, type Locale } from '@/i18n/locales';
import { inter, spaceGrotesk } from '@/lib/fonts';
import { site } from '@/config/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { themeInitScript } from '@/components/layout/ThemeToggle';
import { CookieConsent } from '@/components/consent/CookieConsent';
import { JsonLd } from '@/components/seo/JsonLd';
import { localBusiness, organization, website } from '@/lib/jsonld';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(site.url),
    title: { template: `%s | ${site.name}`, default: site.name },
    description: t('siteDescription'),
    applicationName: site.name,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0a' },
    { media: '(prefers-color-scheme: light)', color: '#f6f5f3' },
  ],
  colorScheme: 'dark light',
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
  const messages = await getMessages();
  // Ship only the namespaces client components need.
  const clientMessages = { common: messages.common, contact: messages.contact };

  return (
    <html
      lang={meta.hreflang}
      dir={meta.dir}
      data-theme="dark"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {meta.scriptFont && <link rel="stylesheet" href={meta.scriptFont} precedence="default" />}
      </head>
      <body>
        <a
          href="#main"
          className="sr-only-focusable fixed start-4 top-3 z-[60] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink no-underline"
        >
          {t('common.skipToContent')}
        </a>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <Header locale={locale} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <CookieConsent
            labels={{
              title: t('consent.title'),
              body: t('consent.body'),
              accept: t('consent.accept'),
              reject: t('consent.reject'),
              policy: t('consent.policy'),
            }}
          />
        </NextIntlClientProvider>
        <JsonLd
          data={[
            organization(t('meta.siteDescription')),
            website(locale),
            ...site.offices.map((o) => localBusiness(o, t(`offices.${o.id}`))),
          ]}
        />
      </body>
    </html>
  );
}
