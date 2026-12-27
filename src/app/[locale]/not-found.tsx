import { getLocale, getTranslations } from 'next-intl/server';
import { Icon } from '@/components/ui/Icon';
export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'errors.notFound' });
  return (
    <section className="measure panel missing">
      <p className="section-label">{'404'}</p>
      <h1 className="display">{t('title')}</h1>
      <a className="action filled" href={'/' + locale}>
        {t('home')}
        <Icon name="arrowRight" />
      </a>
    </section>
  );
}
