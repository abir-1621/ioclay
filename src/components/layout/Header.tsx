import { getTranslations } from 'next-intl/server';
import { Wordmark } from '@/components/brand/Wordmark';
import { Icon } from '@/components/ui/Icon';
import { MobileNav } from './MobileNav';

export async function Header({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const links = [
    { href: '/' + locale + '#services', label: t('nav.services') },
    { href: '/' + locale + '#approach', label: t('landing.approach') },
    { href: '/' + locale + '#about', label: t('nav.about') },
  ];
  return (
    <header className="masthead">
      <div className="measure header-inner">
        <a href={'/' + locale + '#top'} className="brand">
          <Wordmark title={'ioclay, ' + t('common.home')} />
        </a>
        <nav className="desktop-nav" aria-label={t('nav.primary')}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href={'/' + locale + '#contact'} className="action outlined">
            {t('landing.contact')}
            <Icon name="upRight" size={19} />
          </a>
          <MobileNav
            links={links}
            labels={{
              open: t('common.openMenu'),
              close: t('common.closeMenu'),
              language: t('common.language'),
            }}
          />
        </div>
      </div>
    </header>
  );
}
