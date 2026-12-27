import { getTranslations } from 'next-intl/server';
import { Wordmark } from '@/components/brand/Wordmark';
import { LocalTime } from '@/components/ui/LocalTime';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/config/site';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { CookieSettingsButton } from '@/components/consent/CookieConsent';

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  return (
    <footer className="measure footer">
      <div className="footer-main">
        <a href={'/' + locale + '#top'} className="brand">
          <Wordmark title={'ioclay, ' + t('common.home')} />
        </a>
        <div className="location">
          <Icon name="clock" size={18} />
          {t('offices.dhaka')}
          <span aria-hidden>·</span>
          <LocalTime locale={locale} timeZone={site.offices[0]?.timeZone ?? 'Asia/Dhaka'} />
        </div>
        <div className="footer-settings">
          <LanguageSwitcher label={t('common.language')} placement="up" align="start" />
          <ThemeToggle
            labels={{
              theme: t('common.theme'),
              toLight: t('common.switchToLight'),
              toDark: t('common.switchToDark'),
            }}
          />
        </div>
      </div>
      <div className="footer-end">
        <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <CookieSettingsButton label={t('footer.cookieSettings')} />
        )}
        <a href="#top">
          {t('landing.top')}
          <Icon name="arrowUp" size={17} />
        </a>
      </div>
    </footer>
  );
}
