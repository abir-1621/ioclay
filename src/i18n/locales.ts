export const locales = ['en', 'bn', 'ar', 'de', 'fr', 'es', 'pt', 'ja', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

type LocaleMeta = {
  /** Native name for the language switcher */
  nativeName: string;
  /** BCP 47 tag used for <html lang> and hreflang */
  hreflang: string;
  /** OpenGraph locale */
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  /** Stylesheet with a self-hosted script font, loaded only for this locale */
  scriptFont?: string;
  /** Satori (OG images) can shape this script without extra fonts */
  ogLatin: boolean;
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { nativeName: 'English', hreflang: 'en', ogLocale: 'en_US', dir: 'ltr', ogLatin: true },
  bn: { nativeName: 'বাংলা', hreflang: 'bn', ogLocale: 'bn_BD', dir: 'ltr', scriptFont: '/fonts/bn.css', ogLatin: false },
  ar: { nativeName: 'العربية', hreflang: 'ar', ogLocale: 'ar_AR', dir: 'rtl', scriptFont: '/fonts/ar.css', ogLatin: false },
  de: { nativeName: 'Deutsch', hreflang: 'de', ogLocale: 'de_DE', dir: 'ltr', ogLatin: true },
  fr: { nativeName: 'Français', hreflang: 'fr', ogLocale: 'fr_FR', dir: 'ltr', ogLatin: true },
  es: { nativeName: 'Español', hreflang: 'es', ogLocale: 'es_ES', dir: 'ltr', ogLatin: true },
  pt: { nativeName: 'Português', hreflang: 'pt', ogLocale: 'pt_BR', dir: 'ltr', ogLatin: true },
  ja: { nativeName: '日本語', hreflang: 'ja', ogLocale: 'ja_JP', dir: 'ltr', scriptFont: '/fonts/ja.css', ogLatin: false },
  zh: { nativeName: '中文', hreflang: 'zh-Hans', ogLocale: 'zh_CN', dir: 'ltr', scriptFont: '/fonts/zh.css', ogLatin: false },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
