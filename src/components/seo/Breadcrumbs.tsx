import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';
import { breadcrumbList } from '@/lib/jsonld';
import { localeUrl } from '@/lib/seo';
import { JsonLd } from './JsonLd';

export type Crumb = { label: string; href: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. The last item is the current page. */
export async function Breadcrumbs({ locale, items }: { locale: string; items: Crumb[] }) {
  const t = await getTranslations({ locale, namespace: 'common' });
  const all = [{ label: t('home'), href: '/' }, ...items];
  return (
    <>
      <nav aria-label={t('breadcrumb')}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-fg">
                    {item.label}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className="text-muted no-underline hover:text-fg">
                      {item.label}
                    </Link>
                    <Icon name="chevronRight" size={14} className="opacity-60" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbList(all.map((c) => ({ name: c.label, url: localeUrl(locale, c.href) })))} />
    </>
  );
}
