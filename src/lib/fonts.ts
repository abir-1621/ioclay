import localFont from 'next/font/local';

/**
 * Latin display + body faces, self-hosted and preloaded by next/font.
 * next/font generates size-adjusted fallbacks, so swapping in the web font causes no layout shift.
 * Script fonts for bn/ar/ja/zh are loaded per locale from public/fonts/<locale>.css.
 */
export const inter = localFont({
  src: [
    { path: '../fonts/inter-latin-wght.woff2', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Arial'],
  adjustFontFallback: 'Arial',
});

export const spaceGrotesk = localFont({
  src: [{ path: '../fonts/space-grotesk-latin-wght.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-space',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial'],
  adjustFontFallback: 'Arial',
});
