import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeHero } from '@/components/hero/HomeHero';
import { ServiceMark } from '@/components/sections/ServiceMark';
import { CopyEmail } from '@/components/sections/CopyEmail';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/config/site';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'landing' });
  return pageMetadata({
    locale,
    path: '/',
    title: 'ioclay | ' + t('meta'),
    description: t('intro'),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'landing' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <HomeHero locale={locale} />
      <section id="services" className="services panel" aria-labelledby="services-title">
        <div className="measure">
          <h2 className="section-label" id="services-title">
            {nav('services')}
          </h2>
          <div className="offer-grid">
            {(['software', 'automation', 'support'] as const).map((kind) => {
              const title = t(kind + '.title');
              return (
                <article className="offer" key={kind}>
                  <ServiceMark kind={kind} />
                  <h3>{title}</h3>
                  <p>{t(kind + '.body')}</p>
                  <a
                    className="inline-action"
                    href={'mailto:' + site.email + '?subject=' + encodeURIComponent('ioclay — ' + title)}
                  >
                    {t(kind + '.cta')}
                    <Icon name="upRight" size={18} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="panel measure process" id="approach" aria-labelledby="process-title">
        <div>
          <p className="section-label">{t('approach')}</p>
          <h2 className="display" id="process-title">
            {t('processTitle')}
          </h2>
        </div>
        <div className="steps">
          {(['listen', 'prototype', 'launch', 'care'] as const).map((step, i) => (
            <details key={step} open={i === 0} name="approach-steps">
              <summary>
                <span className="step-number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {t(step + '.title')}
                <Icon name="plus" size={25} />
              </summary>
              <p>{t(step + '.body')}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="about" className="measure panel about" aria-labelledby="about-title">
        <Image
          className="still-life"
          src="/brand/layers.webp"
          width={1402}
          height={1122}
          alt=""
          unoptimized
        />
        <div>
          <p className="section-label">{nav('about')}</p>
          <h2 className="display" id="about-title">
            {t('aboutTitle')}
          </h2>
          <p className="essay">{t('name')}</p>
          <p className="essay">{t('belief')}</p>
        </div>
      </section>
      <section id="contact" className="contact panel" aria-labelledby="contact-title">
        <div className="measure">
          <p className="section-label">{t('contact')}</p>
          <h2 className="display" id="contact-title">
            {t('question')}
          </h2>
          <p className="invitation">{t('prompt')}</p>
          <div className="contact-actions">
            <a href={'mailto:' + site.email} className="email">
              <bdi>{site.email}</bdi>
              <Icon name="upRight" size={29} />
            </a>
            <CopyEmail email={site.email} copy={t('copy')} copied={t('copied')} manual={t('manual')} />
          </div>
        </div>
      </section>
    </>
  );
}
