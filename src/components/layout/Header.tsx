import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Wordmark } from '@/components/brand/Wordmark';
import { buttonClasses } from '@/components/ui/Button';
import { getNavData } from '@/lib/nav';
import { MegaMenu } from './MegaMenu';
import { MobileNav } from './MobileNav';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export async function Header({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'common' });
  const nav = await getNavData(locale);
  const navLabel = (await getTranslations({ locale, namespace: 'nav' }))('primary');
  const themeLabels = { theme: t('theme'), toLight: t('switchToLight'), toDark: t('switchToDark') };
  const desktopLinks = nav.links.filter((l) => l.href !== '/careers' && l.href !== '/contact');

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" className="-ms-1 flex items-center rounded-md p-1 text-fg no-underline hover:text-fg">
          <Wordmark className="h-7 w-auto" title={`ioclay, ${t('home')}`} />
        </Link>

        <nav aria-label={navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <MegaMenu data={nav} />
            {desktopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center rounded-full px-3 text-sm text-muted no-underline transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden sm:block">
            <LanguageSwitcher label={t('language')} />
          </div>
          <ThemeToggle labels={themeLabels} className="hidden lg:grid" />
          <Link href={nav.cta.href} className={buttonClasses('primary', 'md', 'ms-2 hidden lg:inline-flex')}>
            {nav.cta.label}
          </Link>
          <MobileNav
            data={nav}
            labels={{ open: t('menu'), close: t('closeMenu'), language: t('language'), theme: themeLabels }}
          />
        </div>
      </div>
    </header>
  );
}
